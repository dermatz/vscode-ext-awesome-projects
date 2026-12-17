import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import { Project } from '../extension';
import { getProjectId } from '../template/project/utils/project-id';

export interface ScannedProject {
    path: string;
    /** Relative path from the scan root to the project's parent folder.
     * Empty string means the project is directly inside the scan root. */
    group: string;
}

interface DirectoryEntry {
    file: string;
    filePath: string;
    isValid: boolean;
}

async function readDirectoryEntries(dir: string, files: string[]): Promise<DirectoryEntry[]> {
    const statPromises = files.map(async (file) => {
        const filePath = path.join(dir, file);
        try {
            const stat = await fs.promises.stat(filePath);
            return { file, filePath, isValid: stat.isDirectory() && !file.startsWith('.') };
        } catch (err) {
            console.log(`Error accessing ${filePath}:`, err);
            return { file, filePath, isValid: false };
        }
    });
    return Promise.all(statPromises);
}

async function scanDirectory(
    dir: string,
    depth: number,
    startPath: string,
    maxDepth: number,
    excludePatterns: string[],
    gitProjects: ScannedProject[]
): Promise<void> {
    if (depth > maxDepth) {
        return;
    }

    let files: string[];
    try {
        files = await fs.promises.readdir(dir);
    } catch (err) {
        // The folder the user picked must be readable; unreadable subfolders are simply skipped
        if (depth === 0) {
            throw err;
        }
        console.log(`Skipping unreadable folder ${dir}:`, err);
        return;
    }

    if (files.includes('.git')) {
        const parentRelative = path.relative(startPath, path.dirname(dir));
        const group = parentRelative.split(path.sep).join('/');
        gitProjects.push({ path: dir, group });
        return;
    }

    const entries = await readDirectoryEntries(dir, files);
    const normalizedExcludePatterns = excludePatterns.map(p => p.toLowerCase());
    const validDirectories = entries.filter(entry => entry.isValid && !normalizedExcludePatterns.includes(entry.file.toLowerCase()));
    const batchSize = 10;

    for (let i = 0; i < validDirectories.length; i += batchSize) {
        const batch = validDirectories.slice(i, i + batchSize);
        await Promise.all(batch.map(entry => scanDirectory(entry.filePath, depth + 1, startPath, maxDepth, excludePatterns, gitProjects)));
    }
}

export async function scanForGitProjects(startPath: string, maxDepth: number = 5, excludePatterns: string[] = []): Promise<ScannedProject[]> {
    const gitProjects: ScannedProject[] = [];
    await scanDirectory(startPath, 0, startPath, maxDepth, excludePatterns, gitProjects);
    return gitProjects;
}

export async function addScannedProjects(scannedProjects: ScannedProject[]): Promise<void> {
    const existingProjects: Project[] = vscode.workspace.getConfiguration('awesomeProjects').get('projects') || [];

    // Filter out already existing projects (by exact path or by same name in same group)
    const newProjects = scannedProjects.filter(sp => {
        if (existingProjects.some(p => p.path === sp.path)) {
            return false; // exact path duplicate
        }
        const spName = (sp.path.split('/').pop() || sp.path).toLowerCase();
        const spGroup = sp.group || '';
        if (existingProjects.some(p => p.name.toLowerCase() === spName && (p.group || '') === spGroup)) {
            return false; // same name in same group
        }
        return true;
    });

    if (newProjects.length === 0) {
        vscode.window.showInformationMessage('No new projects found');
        return;
    }

    // Mark entries whose name already exists in a different location/group
    const quickPickItems = newProjects.map(sp => {
        const label = sp.path.split('/').pop() || sp.path;
        const spName = label.toLowerCase();
        const nameExistsElsewhere = existingProjects.some(
            p => p.name.toLowerCase() === spName
        );
        return {
            label: nameExistsElsewhere ? `$(warning) ${label}` : label,
            description: sp.group ? `${sp.group}  ·  ${sp.path}` : sp.path,
            detail: nameExistsElsewhere ? 'A project with this name already exists at a different path' : undefined,
            scanned: sp
        };
    });

    // Let user select which projects to add
    const selectedPaths = await vscode.window.showQuickPick(
        quickPickItems,
        {
            canPickMany: true,
            placeHolder: 'Select projects to add'
        }
    );

    if (!selectedPaths || selectedPaths.length === 0) { return; }

    // Create new project entries (strip any warning icon prefix from the label)
    const projectsToAdd: Project[] = selectedPaths.map(selection => {
        const cleanName = selection.label.replace(/^\$\(warning\) /, '');
        return {
            id: getProjectId({ path: selection.scanned.path, name: cleanName, color: null } as Project),
            name: cleanName,
            path: selection.scanned.path,
            color: null,
            group: selection.scanned.group || undefined
        };
    });

    // Re-read the projects: they may have changed while the selection dialog was open (e.g. tracked time)
    const configuration = vscode.workspace.getConfiguration('awesomeProjects');
    const latestProjects: Project[] = configuration.get('projects') || [];
    const freshProjectsToAdd = projectsToAdd.filter(np => !latestProjects.some(p => p.path === np.path));

    await configuration.update(
        'projects',
        [...latestProjects, ...freshProjectsToAdd],
        vscode.ConfigurationTarget.Global
    );

    vscode.window.showInformationMessage(`Added ${freshProjectsToAdd.length} new projects`);
}
