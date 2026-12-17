import * as assert from 'assert';
import * as vscode from 'vscode';
import { TimeTrackingService, TIME_TRACKING_STATE_KEY } from '../timeTrackingService';
import { TimeTrackingState } from '../types/timeTracking';

suite('TimeTrackingService Tests', () => {
    let context: vscode.ExtensionContext;
    let service: TimeTrackingService;

    const configTarget = vscode.ConfigurationTarget.Global;
    let originalProjects: unknown;

    setup(async () => {
        // addSession only accepts projects that exist in the settings
        const config = vscode.workspace.getConfiguration('awesomeProjects');
        originalProjects = config.inspect('projects')?.globalValue;
        await config.update('projects', [{ id: 'proj-1', name: 'Project 1', path: '/workspace/a' }], configTarget);

        const globalState = new Map<string, unknown>();
        context = {
            globalState: {
                get: <T>(key: string): T | undefined => globalState.get(key) as T | undefined,
                update: async (key: string, value: unknown) => {
                    globalState.set(key, value);
                }
            },
            subscriptions: []
        } as unknown as vscode.ExtensionContext;
        service = new TimeTrackingService(context);
        service.addTimeToProject = async () => {};
    });

    teardown(async () => {
        service.dispose();
        await vscode.workspace.getConfiguration('awesomeProjects').update('projects', originalProjects, configTarget);
    });

    test('startSession creates a session with branch log', async () => {
        const session = await service.startSession('proj-1', '/workspace/a', 'My Task');
        assert.strictEqual(session.projectId, 'proj-1');
        assert.strictEqual(session.title, 'My Task');
        assert.ok(session.branchLog.length >= 1);
    });

    test('stopSession calculates duration and clears active session', async () => {
        await service.startSession('proj-1', '/workspace/a');
        await new Promise(r => setTimeout(r, 50));
        const stopped = await service.stopSession('proj-1');
        assert.ok(stopped);
        assert.ok(stopped!.durationSeconds >= 0);
        assert.ok(stopped!.endTime);
        assert.strictEqual(service.getActiveSession(), undefined);
    });

    test('updateSession mutates title and description', async () => {
        const session = await service.startSession('proj-1', '/workspace/a');
        await service.stopSession('proj-1');

        const updated = await service.updateSession(session.id, {
            title: 'Updated',
            description: 'Desc'
        });
        assert.strictEqual(updated?.title, 'Updated');
        assert.strictEqual(updated?.description, 'Desc');
    });

    test('deleteSession removes session and adjusts aggregated time', async () => {
        await service.startSession('proj-1', '/workspace/a');
        const session = await service.stopSession('proj-1');
        assert.ok(session);

        const deleted = await service.deleteSession(session.id);
        assert.strictEqual(deleted?.id, session.id);
        const remaining = service.getSessionsByProject('proj-1');
        assert.strictEqual(remaining.length, 0);
    });

    test('recoverActiveSession discard removes orphan session', async () => {
        await service.startSession('proj-1', '/workspace/a');
        await service.recoverActiveSession('discard');
        assert.strictEqual(service.getActiveSession(), undefined);
        assert.strictEqual(service.getSessionsByProject('proj-1').length, 0);
    });

    test('clearAllSessions stops the running timer of that project instead of hanging', async () => {
        await service.startSession('proj-1', '/workspace/a');
        const cleared = await service.clearAllSessions('proj-1');
        assert.strictEqual(cleared, 1);
        assert.strictEqual(service.getActiveSession(), undefined);
        assert.strictEqual(service.getSessionsByProject('proj-1').length, 0);

        // The queue must still be usable afterwards
        const next = await service.startSession('proj-1', '/workspace/a');
        assert.strictEqual(service.getActiveSession()?.sessionId, next.id);
    });

    test('recoverActiveSession stop ends the orphaned timer and keeps the session', async () => {
        const session = await service.startSession('proj-1', '/workspace/a');
        await service.recoverActiveSession('stop');
        assert.strictEqual(service.getActiveSession(), undefined);
        const kept = service.getSessionsByProject('proj-1');
        assert.strictEqual(kept.length, 1);
        assert.strictEqual(kept[0].id, session.id);
        assert.ok(kept[0].endTime);
    });

    test('cleanupOldSessions removes old sessions', async () => {
        const state: TimeTrackingState = {
            sessionsByProject: {
                'proj-1': [
                    {
                        id: 'old-1',
                        projectId: 'proj-1',
                        title: 'Old',
                        startTime: new Date(Date.now() - 100 * 24 * 60 * 60 * 1000).toISOString(),
                        endTime: new Date(Date.now() - 99 * 24 * 60 * 60 * 1000).toISOString(),
                        durationSeconds: 120,
                        branchLog: [],
                        createdAt: new Date(Date.now() - 100 * 24 * 60 * 60 * 1000).toISOString(),
                        updatedAt: new Date(Date.now() - 99 * 24 * 60 * 60 * 1000).toISOString()
                    }
                ]
            }
        };
        await context.globalState.update(TIME_TRACKING_STATE_KEY, state);
        await service.cleanupOldSessions(30);
        assert.strictEqual(service.getSessionsByProject('proj-1').length, 0);
    });

    test('startSession serializes concurrent calls so only one active session exists', async () => {
        const [, second] = await Promise.all([
            service.startSession('proj-1', '/workspace/a'),
            service.startSession('proj-2', '/workspace/b')
        ]);
        assert.strictEqual(service.getActiveSession()?.projectId, second.projectId);
        const allSessions = Object.values(service.getState().sessionsByProject).flat();
        const activeCount = allSessions.filter(s => !s.endTime).length;
        assert.strictEqual(activeCount, 1);
    });

    test('constructor resumes ticking for persisted active session', async () => {
        const session = await service.startSession('proj-1', '/workspace/a');
        await new Promise(r => setTimeout(r, 50));

        service.dispose();

        const resumedService = new TimeTrackingService(context);
        assert.strictEqual(resumedService.getActiveSession()?.sessionId, session.id);

        await new Promise(r => setTimeout(r, 100));
        const resumedSession = resumedService.getActiveSessionFull();
        assert.ok(resumedSession);
        assert.ok(resumedSession!.durationSeconds >= session.durationSeconds);
        resumedService.dispose();
    });

    test('resume does not add stale duration twice', async () => {
        await service.startSession('proj-1', '/workspace/a');
        await new Promise(r => setTimeout(r, 80));
        const stopped = await service.stopSession();
        assert.ok(stopped);
        const firstDuration = stopped!.durationSeconds;

        await context.globalState.update(TIME_TRACKING_STATE_KEY, {
            sessionsByProject: { 'proj-1': [stopped!] },
            activeSession: undefined
        });

        const resumedService = new TimeTrackingService(context);
        await new Promise(r => setTimeout(r, 80));
        assert.strictEqual(resumedService.getActiveSession(), undefined);
        const reloaded = resumedService.getSessionsByProject('proj-1')[0];
        assert.strictEqual(reloaded.durationSeconds, firstDuration);
        resumedService.dispose();
    });

    test('cleanupOldSessions does not add the removed time to the project total a second time', async () => {
        const oldStart = Date.now() - 100 * 24 * 60 * 60 * 1000;
        await service.addSession('proj-1', {
            title: 'Old',
            startTime: new Date(oldStart).toISOString(),
            endTime: new Date(oldStart + 3600 * 1000).toISOString(),
            durationSeconds: 3600
        });

        let addedSeconds = 0;
        service.addTimeToProject = async (_projectId: string, seconds: number) => {
            addedSeconds += seconds;
        };
        await service.cleanupOldSessions(30);

        assert.strictEqual(service.getSessionsByProject('proj-1').length, 0);
        assert.strictEqual(addedSeconds, 0);
    });

    test('cleanupOldSessions never deletes active session', async () => {
        const session = await service.startSession('proj-1', '/workspace/a');
        session.startTime = new Date(Date.now() - 100 * 24 * 60 * 60 * 1000).toISOString();
        await context.globalState.update(TIME_TRACKING_STATE_KEY, service.getState());

        await service.cleanupOldSessions(30);
        assert.strictEqual(service.getActiveSession()?.sessionId, session.id);
        assert.strictEqual(service.getSessionsByProject('proj-1').length, 1);
    });

    test('continueSession reactivates a completed session and preserves duration', async () => {
        const session = await service.startSession('proj-1', '/workspace/a', 'Task A');
        await new Promise(r => setTimeout(r, 1100));
        const stopped = await service.stopSession();
        assert.ok(stopped);
        const stoppedDuration = stopped!.durationSeconds;
        assert.ok(stoppedDuration > 0);

        let addedSeconds = 0;
        service.addTimeToProject = async (_projectId: string, seconds: number) => {
            addedSeconds += seconds;
        };

        const continued = await service.continueSession({ sessionId: session.id });
        assert.ok(continued);
        assert.strictEqual(continued!.id, session.id);
        assert.strictEqual(continued!.endTime, undefined);
        assert.strictEqual(continued!.durationSeconds, stoppedDuration);

        const active = service.getActiveSession();
        assert.ok(active);
        assert.strictEqual(active!.sessionId, session.id);
        assert.strictEqual(active!.accumulatedSeconds, stoppedDuration);
        assert.strictEqual(addedSeconds, -stoppedDuration);
    });

    test('continueSession uses workspace folder path from project configuration', async () => {
        const session = await service.startSession('proj-continue-path', '/workspace/continue', 'Task A');
        await service.stopSession();

        const expectedPath = vscode.workspace.getConfiguration('awesomeProjects')
            .get<{ id: string; path: string }[]>('projects')
            ?.find(p => p.id === 'proj-continue-path')?.path || '';

        const continued = await service.continueSession({ sessionId: session.id });
        assert.ok(continued);
        assert.strictEqual(service.getActiveSession()?.workspaceFolderPath, expectedPath);
        assert.strictEqual(service.getActiveSession()?.projectId, 'proj-continue-path');
    });

    test('continuing a session that started more than 24h ago is not stopped by the next tick', async () => {
        const longAgo = Date.now() - 48 * 60 * 60 * 1000;
        const session = await service.addSession('proj-1', {
            title: 'Old work',
            startTime: new Date(longAgo).toISOString(),
            endTime: new Date(longAgo + 60 * 60 * 1000).toISOString(),
            durationSeconds: 3600
        });

        await service.continueSession({ sessionId: session.id });
        (service as unknown as { _tick: () => void })._tick();
        await new Promise(r => setTimeout(r, 300));

        assert.strictEqual(service.getActiveSession()?.sessionId, session.id);
    });

    test('a timer that has been running for more than 24h is stopped automatically', async () => {
        const session = await service.startSession('proj-1', '/workspace/a');
        const state = service.getState();
        state.activeSession!.runStartedAt = Date.now() - 25 * 60 * 60 * 1000;
        await context.globalState.update(TIME_TRACKING_STATE_KEY, state);

        (service as unknown as { _tick: () => void })._tick();
        await new Promise(r => setTimeout(r, 300));

        assert.strictEqual(service.getActiveSession(), undefined);
        assert.ok(service.getSessionsByProject('proj-1').find(s => s.id === session.id)?.endTime);
    });

    test('time while the computer was asleep is not counted by the next tick', async () => {
        await service.startSession('proj-1', '/workspace/a');
        const state = service.getState();
        state.activeSession!.lastTickAt = Date.now() - 3 * 60 * 60 * 1000;
        await context.globalState.update(TIME_TRACKING_STATE_KEY, state);

        (service as unknown as { _tick: () => void })._tick();
        await new Promise(r => setTimeout(r, 300));

        assert.ok(service.getActiveSession()!.accumulatedSeconds < 5);
    });

    test('stopping a timer after the computer was asleep does not add the sleep time', async () => {
        await service.startSession('proj-1', '/workspace/a');
        const state = service.getState();
        state.activeSession!.lastTickAt = Date.now() - 3 * 60 * 60 * 1000;
        await context.globalState.update(TIME_TRACKING_STATE_KEY, state);

        const stopped = await service.stopSession();
        assert.ok(stopped!.durationSeconds < 5);
    });

    test('a timer that another window is still updating is not reported as orphaned at startup', async () => {
        await service.startSession('proj-1', '/workspace/a');
        service.dispose();

        const secondWindow = new TimeTrackingService(context);
        assert.strictEqual(secondWindow.wasActiveSessionOrphanedAtStartup(), false);
        secondWindow.dispose();
    });

    test('a timer that stopped updating long ago is reported as orphaned at startup', async () => {
        await service.startSession('proj-1', '/workspace/a');
        const state = service.getState();
        state.activeSession!.lastTickAt = Date.now() - 10 * 60 * 1000;
        await context.globalState.update(TIME_TRACKING_STATE_KEY, state);
        service.dispose();

        const restarted = new TimeTrackingService(context);
        assert.strictEqual(restarted.wasActiveSessionOrphanedAtStartup(), true);
        restarted.dispose();
    });

    test('addSession rejects invalid dates and durations instead of corrupting the totals', async () => {
        await assert.rejects(
            service.addSession('proj-1', { title: 'Bad date', startTime: 'not-a-date', durationSeconds: 60 }),
            /not a valid date/
        );
        await assert.rejects(
            service.addSession('proj-1', { title: 'Bad end', startTime: new Date().toISOString(), endTime: 'garbage' }),
            /not a valid date/
        );
        await assert.rejects(
            service.addSession('proj-1', { title: 'Bad duration', durationSeconds: NaN }),
            /Duration must be a number/
        );
        assert.strictEqual(service.getSessionsByProject('proj-1').length, 0);
    });

    test('updateSession rejects an invalid date and keeps the session unchanged', async () => {
        const session = await service.startSession('proj-1', '/workspace/a');
        await service.stopSession();

        const originalStart = service.getSessionsByProject('proj-1')[0].startTime;

        await assert.rejects(
            service.updateSession(session.id, { title: 'Renamed', startTime: 'nope' }),
            /not a valid date/
        );

        const unchanged = service.getSessionsByProject('proj-1')[0];
        assert.strictEqual(unchanged.startTime, originalStart);
        assert.notStrictEqual(unchanged.title, 'Renamed');
    });
});
