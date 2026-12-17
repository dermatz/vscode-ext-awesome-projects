# Changelog

All notable changes to the "magento-log-viewer" extension will be documented in this file.

## Next release

### Features

* mark `awesomeProjects.projects` as machine-scoped so the project list is no longer synced across devices
* add support for remote repositories via "Connect to Repository"

## [0.32.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.31.1...awesome-projects-v0.32.0) (2026-12-17)


### Features

* show a badge on the Awesome Projects icon while a timer is running ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))


### Bug Fixes

* adding a project from the sidebar no longer creates duplicates or unwanted entries ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* connect to a repository using its SSH address ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* continuing an older time tracking session no longer stops the timer after a few seconds ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* correct default project names on Windows ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* correct wording in the What's New page, the status bar tooltip and a setting description ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* deleting a time tracking session from the sidebar now actually deletes it ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* folder scan keeps going when it finds a folder it is not allowed to read ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* manually added or edited sessions with invalid dates or durations are rejected ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* opening a second VS Code window no longer asks about the timer of the first one ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* prevent the timer from freezing when clearing sessions or stopping a recovered timer ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* projects with brackets or special characters in their folder name can be opened again ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* release notes and project details are displayed safely ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* scanning for projects no longer reverts recent changes to your project list ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* show the correct Git repository link and never display saved access tokens ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* startup migrations and moving a project no longer fail silently ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* the "Show the active timer in the status bar" setting now works ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* the CSV export is safe to open in Excel and other spreadsheet apps ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* the sidebar stays reliable when it is closed, moved or reopened ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* the Time Tracking introduction on the What's New page is shown again ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* the time tracking report now respects the "Use Favicons" setting ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* time while your computer was asleep is no longer counted as working time ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* tracked project time is no longer counted twice, and old sessions are cleaned up automatically ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))


### Performance

* running timers use less CPU and memory in the sidebar ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* smaller extension download without development files ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))
* VS Code starts faster because Awesome Projects loads after startup ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))


### Documentation

* explain that project icons are loaded through Google's favicon service ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))


### Maintenance

* **deps-dev:** bump cross-spawn from 7.0.6 to 7.1.2 ([#99](https://github.com/dermatz/vscode-ext-awesome-projects/issues/99)) ([8d0786d](https://github.com/dermatz/vscode-ext-awesome-projects/commit/8d0786d409be868b5171a5dba088ae0b2490efee))
* **deps-dev:** bump fast-uri from 3.1.7 to 3.1.9 ([#98](https://github.com/dermatz/vscode-ext-awesome-projects/issues/98)) ([ecd7923](https://github.com/dermatz/vscode-ext-awesome-projects/commit/ecd7923a844025254533b7ddc73e1d8d036532c9))
* **deps-dev:** bump terser from 5.51.2 to 5.51.4 ([#100](https://github.com/dermatz/vscode-ext-awesome-projects/issues/100)) ([60476e2](https://github.com/dermatz/vscode-ext-awesome-projects/commit/60476e2a98d785f3defa201b6e0af80bafcaf63d))
* **deps:** bump serialize-javascript and @vscode/test-cli ([#102](https://github.com/dermatz/vscode-ext-awesome-projects/issues/102)) ([d022ca8](https://github.com/dermatz/vscode-ext-awesome-projects/commit/d022ca8bcbc36022f33feded00d010ac86fe2650))
* tidy up internal code without changing behavior ([59c392e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/59c392e325d09ee3ba3ac32336c0fb349f4bf84f))

## [0.31.1](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.31.0...awesome-projects-v0.31.1) (2026-10-20)


### Maintenance

* **deps-dev:** bump brace-expansion from 1.1.18 to 1.1.21 ([#96](https://github.com/dermatz/vscode-ext-awesome-projects/issues/96)) ([82a9a16](https://github.com/dermatz/vscode-ext-awesome-projects/commit/82a9a168a8c410b0821e0b186d0d6707a77b4001))
* **deps:** bump serialize-javascript from 7.1.1 to 7.1.2 ([#95](https://github.com/dermatz/vscode-ext-awesome-projects/issues/95)) ([e897302](https://github.com/dermatz/vscode-ext-awesome-projects/commit/e897302ffd836fa79a30450f032fbf504da6c2cd))

## [0.31.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.30.0...awesome-projects-v0.31.0) (2026-09-10)


### Features

* add icon Url support for projects (see Apperance) ([008f405](https://github.com/dermatz/vscode-ext-awesome-projects/commit/008f4054722b08c50d01eb6bf9b99272ddcdd1d2))
* add time tracking suite ([#94](https://github.com/dermatz/vscode-ext-awesome-projects/issues/94)) ([51ec773](https://github.com/dermatz/vscode-ext-awesome-projects/commit/51ec7731b731fd27723e1b730069f6c54ae27ead))
* update project description and enhance README with new features ([bbf0833](https://github.com/dermatz/vscode-ext-awesome-projects/commit/bbf0833032696819c334b69533abfebb6136fdda))

## [0.30.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.29.0...awesome-projects-v0.30.0) (2026-09-07)


### Features

* add a migration to new settings groups ([268bcc7](https://github.com/dermatz/vscode-ext-awesome-projects/commit/268bcc790645f232ccbde9700e4636f1925ac1f0))
* add customizable status bar format setting ([6894da4](https://github.com/dermatz/vscode-ext-awesome-projects/commit/6894da402c1089a6a7911b9c1f4486155598a950))
* add exclude patterns setting for Git project scanning ([1b5675b](https://github.com/dermatz/vscode-ext-awesome-projects/commit/1b5675bfd0c233fb843499c9e605c4b043a9caa0))
* add grouping options in Appearance for projects ([293911c](https://github.com/dermatz/vscode-ext-awesome-projects/commit/293911cef143af4e2a0bf94af9c00b725f609198))
* add max recursion depth setting for Git project scanning ([bd1a489](https://github.com/dermatz/vscode-ext-awesome-projects/commit/bd1a489b51c9741bb499d2a212cc2e83ec5a9b4c))
* add show and hide missing projects setting and quick action icon ([e2d99a1](https://github.com/dermatz/vscode-ext-awesome-projects/commit/e2d99a1d078227b7c89a77c37b00844dbbc31eaf))


### Maintenance

* update dependencies ([1ed24cd](https://github.com/dermatz/vscode-ext-awesome-projects/commit/1ed24cda09c87e494310bf630e0cb110ddfdb73d))

## [0.29.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.28.0...awesome-projects-v0.29.0) (2026-09-03)


### Features

* add current project badge to indicate active workspace ([6545434](https://github.com/dermatz/vscode-ext-awesome-projects/commit/6545434263c52a0fb416a7e5d607c9776bfdd87f))
* add project name truncation and overflow handling ([48f56a2](https://github.com/dermatz/vscode-ext-awesome-projects/commit/48f56a2e1f6a5252db98921bc70889b7441eec61))
* add quick action button display settings ([f8dd4ea](https://github.com/dermatz/vscode-ext-awesome-projects/commit/f8dd4ea92c385cc40e7e94107961076010b81f41))
* add quick action button to open project in new window ([988158e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/988158edf0dc705dd2ef8327a7e43686f12bdfe9))


### Bug Fixes

* update dependencies to fix security vulnerabilities ([cf97ad6](https://github.com/dermatz/vscode-ext-awesome-projects/commit/cf97ad6cc85f75403c635295dee71e24e0b8dc2d))

## [0.28.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.27.1...awesome-projects-v0.28.0) (2026-08-28)


### Features

* add 'Open in Terminal' functionality ([a6f450f](https://github.com/dermatz/vscode-ext-awesome-projects/commit/a6f450fecf5159af8ee77bca07af883b16b4ae77))
* add "Show What's New" command and site for extension updates ([e10ed0b](https://github.com/dermatz/vscode-ext-awesome-projects/commit/e10ed0bb2a8645b54ea07e0b82dee31b6075297e))
* add new quick action buttons on project item card ([82249ab](https://github.com/dermatz/vscode-ext-awesome-projects/commit/82249ab775f37cb264c16b2e56eccf05cfe606bb))
* enhance project group header styles and add separator ([3dc8f6e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/3dc8f6ed46d79f6c9777e3fa5b0350657c4d4593))
* enhanced new loading view ([4db18bd](https://github.com/dermatz/vscode-ext-awesome-projects/commit/4db18bddb48482c49fec69744968d2ce65611cbe))


### Bug Fixes

* adjust project-item z-indexes ([746116b](https://github.com/dermatz/vscode-ext-awesome-projects/commit/746116bd7e96b53a78b78d68ae88fdb2646833a0))
* adjust z-index for quick menu dropdown ([928a2f2](https://github.com/dermatz/vscode-ext-awesome-projects/commit/928a2f226f0a54e30057e19c05379ad090f25268))


### Refactoring

* remove old unused code ([574188a](https://github.com/dermatz/vscode-ext-awesome-projects/commit/574188a72279ae31762132756acb4cc7a77d9c38))
* rename css header classes ([9a5fad0](https://github.com/dermatz/vscode-ext-awesome-projects/commit/9a5fad0694f678241b0cb569bad0639fa3a82b6a))


### UX Improvements

* adjust search bar ([9f7ec1b](https://github.com/dermatz/vscode-ext-awesome-projects/commit/9f7ec1b5a60895d2268fc8f692546f205e03b6bc))

## [0.27.1](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.27.0...awesome-projects-v0.27.1) (2026-08-28)


### Refactoring

* optimize parseIconName function and update tests for filled variant handling ([b137e59](https://github.com/dermatz/vscode-ext-awesome-projects/commit/b137e59941cb6bb0ca5927c89a588a1c4ef45f62))

## [0.27.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.26.0...awesome-projects-v0.27.0) (2026-08-28)


### Features

* add hint for favcon input in settings dropdown ([9a4bae7](https://github.com/dermatz/vscode-ext-awesome-projects/commit/9a4bae79ba60bb47525d73845fb2c6322a06e969))
* add support for Tabler Icons in project settings and UI ([160e603](https://github.com/dermatz/vscode-ext-awesome-projects/commit/160e603541676f21d98d9bbfea42bd3c2ce8a5b6))
* adjust styling for project settings button ([c31f8e0](https://github.com/dermatz/vscode-ext-awesome-projects/commit/c31f8e081b69d9de3df8175b28e6a37183919031))
* enhance button and search input styles with gradient backgrounds ([1e8b7d9](https://github.com/dermatz/vscode-ext-awesome-projects/commit/1e8b7d91beefcf9acd94443cf8e298e57e6ed103))
* enhance project card appearance settings ([4b7ef34](https://github.com/dermatz/vscode-ext-awesome-projects/commit/4b7ef3439b1309ee81df875a3a096715b21195fe))
* restructure project settings dropdown for clarity ([70eb186](https://github.com/dermatz/vscode-ext-awesome-projects/commit/70eb186a92eefc861013ede44218ee53f3495c7c))
* simplify project info dropdown styling ([558c489](https://github.com/dermatz/vscode-ext-awesome-projects/commit/558c489da9089f77ad31e007e670a7dec93b76fc))
* update dropdown styles with gradient backgrounds for improved aesthetics ([de35616](https://github.com/dermatz/vscode-ext-awesome-projects/commit/de356162d9b8417f763da29893d6c4190c9b323b))

## [0.26.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.25.0...awesome-projects-v0.26.0) (2026-08-27)


### Features

* implement live project search functionality in project list ([fd44237](https://github.com/dermatz/vscode-ext-awesome-projects/commit/fd44237740e068a5b74e86e893d8028fb487d65a))


### UX Improvements

* refine button and action card styles for improved UI consistency ([7214ae4](https://github.com/dermatz/vscode-ext-awesome-projects/commit/7214ae4fb2c3a341161ad70dea09aedf9e7fddc9))

## [0.25.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.24.0...awesome-projects-v0.25.0) (2026-08-17)


### Features

* add isRemote property to Project interface ([00d4e1c](https://github.com/dermatz/vscode-ext-awesome-projects/commit/00d4e1ca726afe27f504081259205f7f6caf7966))
* enhance add project section with improved styling and button interactions ([9938f5f](https://github.com/dermatz/vscode-ext-awesome-projects/commit/9938f5f61fb01d1b7dd81f70dc031953e314e19e))


### Bug Fixes

* quick menu toggle logic ([dd6de88](https://github.com/dermatz/vscode-ext-awesome-projects/commit/dd6de88fbd14fab327bf712a779c0d8af09e0dc8))
* update brace-expansion package versions for improved compatibility ([c325c71](https://github.com/dermatz/vscode-ext-awesome-projects/commit/c325c7150a06f6edab9241351372c78c30c0e83a))

## [0.24.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.23.0...awesome-projects-v0.24.0) (2026-08-13)


### Features

* enhance sidebar header styling and improve UX in webview ([d3c76ef](https://github.com/dermatz/vscode-ext-awesome-projects/commit/d3c76efb66931e7191b0ba4d62c0abce7600c85e))


### Bug Fixes

* update badge links in README for better visibility and accuracy ([d164506](https://github.com/dermatz/vscode-ext-awesome-projects/commit/d16450648e9d3560f33baf4fcf6971a05e010dfc))


### Maintenance

* **deps-dev:** bump js-yaml from 4.3.0 to 4.3.1 ([#82](https://github.com/dermatz/vscode-ext-awesome-projects/issues/82)) ([9530a8c](https://github.com/dermatz/vscode-ext-awesome-projects/commit/9530a8c9b642a2d5cc012bf9aef143eb2228cf48))

## [0.23.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.22.1...awesome-projects-v0.23.0) (2026-08-05)


### Features

* add support for remote repositories ([4ff6ea8](https://github.com/dermatz/vscode-ext-awesome-projects/commit/4ff6ea83cb436c2641bd2c4698c438e3494902de))
* enhance project list HTML structure and group remote projects ([dd2095d](https://github.com/dermatz/vscode-ext-awesome-projects/commit/dd2095d743457f5a40c73e6b3caafce17b853363))
* store project list per machine so Mac and Windows stay separate ([4e4abd3](https://github.com/dermatz/vscode-ext-awesome-projects/commit/4e4abd360d4071c5e931a6b36bd8ab51d924529f))


### Maintenance

* **deps-dev:** bump brace-expansion from 1.1.14 to 1.1.16 ([#78](https://github.com/dermatz/vscode-ext-awesome-projects/issues/78)) ([a454a6f](https://github.com/dermatz/vscode-ext-awesome-projects/commit/a454a6f5ce6686235019658d9cd5720241db6fec))
* **deps-dev:** bump js-yaml from 4.1.1 to 4.3.0 ([#77](https://github.com/dermatz/vscode-ext-awesome-projects/issues/77)) ([7fa8b43](https://github.com/dermatz/vscode-ext-awesome-projects/commit/7fa8b43ff7972d51cb245b1ecad7b168b6067f33))

## [0.22.1](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.22.0...awesome-projects-v0.22.1) (2026-05-15)


### Bug Fixes

* backdrop functionality for quick menu interactions ([2b873d2](https://github.com/dermatz/vscode-ext-awesome-projects/commit/2b873d2d396495be4d3aebbbababb13b4af1e2de))


### Documentation

* sync README with current extension features and settings ([#75](https://github.com/dermatz/vscode-ext-awesome-projects/issues/75)) ([b812631](https://github.com/dermatz/vscode-ext-awesome-projects/commit/b8126317f8d764f7c6cf328240447e901a4986c3))
* update README to reflect current features and settings ([b812631](https://github.com/dermatz/vscode-ext-awesome-projects/commit/b8126317f8d764f7c6cf328240447e901a4986c3))

## [0.22.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.21.2...awesome-projects-v0.22.0) (2026-05-14)


### Features

* add "Reveal in Explorer" button to project dropdowns and update webview message handling ([75b2c31](https://github.com/dermatz/vscode-ext-awesome-projects/commit/75b2c31c22c38e3d0be946d871c1422dcd613a65))
* implement inline renaming for project items with doubleclick on title ([88f284d](https://github.com/dermatz/vscode-ext-awesome-projects/commit/88f284d1ffe5c43c803d15cedefa0b0cb346d2e0))


### Bug Fixes

* improve save functions scripts for more performance ([41beeef](https://github.com/dermatz/vscode-ext-awesome-projects/commit/41beeef61c58934b1b891d157b3c728ab779b79e))
* update hover and active styles for project items to improve visual consistency ([7cf8607](https://github.com/dermatz/vscode-ext-awesome-projects/commit/7cf8607903bbab22808aac680968a9d222e6fe12))


### Refactoring

* remove unused event listeners and global functions from webview ([f22333a](https://github.com/dermatz/vscode-ext-awesome-projects/commit/f22333a99e22d8fb0a2c5508ab19b90ffacdebc2))

## [0.21.2](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.21.1...awesome-projects-v0.21.2) (2026-05-12)


### Bug Fixes

* guard message handler calls against undefined fields ([2569915](https://github.com/dermatz/vscode-ext-awesome-projects/commit/25699151ab85ca929c692f2bec50eb1f78ff6148))
* use getProjectId for consistent project lookup in UPDATE_PROJECT command ([97eb945](https://github.com/dermatz/vscode-ext-awesome-projects/commit/97eb9458c74db02c7edff6edfdb136f864be462d))
* use projectPath field for open commands, remove misleading Messages ([2468571](https://github.com/dermatz/vscode-ext-awesome-projects/commit/2468571cf67f8b5b61bda1adb463ade13a9e76c0))
* validate http/https protocol in openUrl to prevent arbitrary URL schemes ([585b95d](https://github.com/dermatz/vscode-ext-awesome-projects/commit/585b95dcd4c821aae840b9f42065a3fc6cb17b9e))


### Refactoring

* update findWorkspaceFile to use async file reading ([b6b2bd8](https://github.com/dermatz/vscode-ext-awesome-projects/commit/b6b2bd856787eeafe5486d73973a9bfece7fd0da))


### Maintenance

* update node depenencies ([fa9438b](https://github.com/dermatz/vscode-ext-awesome-projects/commit/fa9438b9399031dd87bc28deaa4141eb66027c66))

## [0.21.1](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.21.0...awesome-projects-v0.21.1) (2026-04-29)


### Refactoring

* Color Picker ([b5bc212](https://github.com/dermatz/vscode-ext-awesome-projects/commit/b5bc21259c0ca649fb44d6ae18d024231787a0c8))
* optimize dropdowns ([0f35cda](https://github.com/dermatz/vscode-ext-awesome-projects/commit/0f35cdaca501c3fa5cac139ec3db22a2cd669c79))
* project items ([b3e981a](https://github.com/dermatz/vscode-ext-awesome-projects/commit/b3e981a3212b17737d56af41ac2b3aab77477716))

## [0.21.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.20.0...awesome-projects-v0.21.0) (2026-04-23)


### Features

* add status bar item showing current project name and parent folder ([3f246c8](https://github.com/dermatz/vscode-ext-awesome-projects/commit/3f246c8970ceaca44e495cdb1673c17b892c76b8))
* implement nested groups for hierarchical project folder structure ([b9eabcc](https://github.com/dermatz/vscode-ext-awesome-projects/commit/b9eabcc266487d3d6eedcfbc8d726400f15b52d3))
* persist group collapsed state across VS Code sessions ([7b67f48](https://github.com/dermatz/vscode-ext-awesome-projects/commit/7b67f48d33daa31ef1b1de03067ee1e783454c2b))
* persist group collapsed state across VS Code sessions using globalState ([4c43dfe](https://github.com/dermatz/vscode-ext-awesome-projects/commit/4c43dfe7e88084a91ad4ddc7507762e7f9701ad0))
* Show current project in status bar ([ef61a86](https://github.com/dermatz/vscode-ext-awesome-projects/commit/ef61a86288c37cd8ea7b2c7d26b09f7b0612ff05))
* Support nested collapsible groups based on folder hierarchy ([5b1a300](https://github.com/dermatz/vscode-ext-awesome-projects/commit/5b1a3006316d781ccaf630b88026c260dfbf1f8b))


### Bug Fixes

* resolve Codacy security issues (XSS and CSS injection) ([4b79c45](https://github.com/dermatz/vscode-ext-awesome-projects/commit/4b79c45c2d8d13e6b562f47ea143ff70cadd4d34))
* use escAttr for data-group attribute to prevent XSS, improve CSS comments ([5fc27a2](https://github.com/dermatz/vscode-ext-awesome-projects/commit/5fc27a2ccb6ea1e28fb2dd71376850f31526fa07))


### Refactoring

* improve CSS comment for nested group header font-size ([3b18ad7](https://github.com/dermatz/vscode-ext-awesome-projects/commit/3b18ad72fd4c4ed31efea925cec3a812bdd4236d))
* update type assertions for globalState and webview in tests ([c577653](https://github.com/dermatz/vscode-ext-awesome-projects/commit/c577653b27a3198902b7e2249629895cc37c9ac9))
* update vscode API usage for message posting in webview ([f552178](https://github.com/dermatz/vscode-ext-awesome-projects/commit/f5521789f22bca113c4dba5073fb0c7fcceeda7d))

## [0.20.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.19.0...awesome-projects-v0.20.0) (2026-04-09)


### Features

* add redesigned quick menu for project actions and new window op… ([77154a5](https://github.com/dermatz/vscode-ext-awesome-projects/commit/77154a5e72abef26fb0bf138e0968dccf822470e))
* add redesigned quick menu for project actions and new window option ([fa60521](https://github.com/dermatz/vscode-ext-awesome-projects/commit/fa6052143eddc675c8a792998dbb86037ca5fc93))

## [0.19.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.18.0...awesome-projects-v0.19.0) (2026-03-27)


### Features

* add group sort order configuration for project groups ([2ebbf0d](https://github.com/dermatz/vscode-ext-awesome-projects/commit/2ebbf0d59b9768c9a48df33b3bb9493f26ccdfeb))
* add workspace support ([0f5950a](https://github.com/dermatz/vscode-ext-awesome-projects/commit/0f5950a428a4898939c748e4bf709d1186e58f9c))

## [0.18.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.17.0...awesome-projects-v0.18.0) (2026-03-27)


### Features

* add sorting functionality for projects by IDs ([fce35aa](https://github.com/dermatz/vscode-ext-awesome-projects/commit/fce35aa03349df47e92f8cfb596bd60e535f9113))


### Maintenance

* update GitHub Actions workflow for Node.js and dependencies ([0d4a6c4](https://github.com/dermatz/vscode-ext-awesome-projects/commit/0d4a6c465d9239d82942071791f3ecfb0249da98))

## [0.17.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.16.0...awesome-projects-v0.17.0) (2026-03-27)


### Features

* add project grouping and path existence checks in project list ([fc8828b](https://github.com/dermatz/vscode-ext-awesome-projects/commit/fc8828bf785a98e6e3a9d105e0d82d2bd9768d92))
* add settings fields layout and improve project color input ([23ba59f](https://github.com/dermatz/vscode-ext-awesome-projects/commit/23ba59fb95d36d737da80205170a3bb97fe1f9eb))
* implement collapsible project groups with persistent state ([6aff773](https://github.com/dermatz/vscode-ext-awesome-projects/commit/6aff7732003db0a6dd6e1d8fe791cfb0a57c3d4c))


### Refactoring

* remove unused getContrastColor function and related code ([1e9ea34](https://github.com/dermatz/vscode-ext-awesome-projects/commit/1e9ea34fc53ef608658f7d762663cbd6f8f3c68f))


### Maintenance

* add style hints to further changelogs ([9f6028a](https://github.com/dermatz/vscode-ext-awesome-projects/commit/9f6028adb267241f00b404ae6645e7a368caee73))

## [0.16.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.15.2...awesome-projects-v0.16.0) (2026-03-27)


### Features

* add new cleaner look and feel for projects ([523011a](https://github.com/dermatz/vscode-ext-awesome-projects/commit/523011a8dd4c00f23d2a59c84b151660ff6653d3))


### Code Refactoring

* remove unused gradient and contrast color calculations ([4544cbd](https://github.com/dermatz/vscode-ext-awesome-projects/commit/4544cbdfc828940cc79b6711bcebbd58f998eea2))


### Maintenance

* **deps:** bump picomatch ([736992e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/736992e455697af50ec7e4d26163d25824fa81e4))
* **deps:** bump picomatch ([b98092c](https://github.com/dermatz/vscode-ext-awesome-projects/commit/b98092c4ae64eb330df8575753fe4e0a81cab3e2))
* Enable component inclusion in release tags ([c18497a](https://github.com/dermatz/vscode-ext-awesome-projects/commit/c18497aa3136ceb26734d6ef029035b99334b554))
* Enable component inclusion in release tags ([0c01663](https://github.com/dermatz/vscode-ext-awesome-projects/commit/0c016631a653cb90b99ae47ab8ccad2ce15dc2cb))
* enhance deployment with retry logic for VS Code publish ([d5abf70](https://github.com/dermatz/vscode-ext-awesome-projects/commit/d5abf7050d7d3d945cb2a927c8bd50c3b54fe747))
* update release config to disable component inclusion in tags ([8e66c37](https://github.com/dermatz/vscode-ext-awesome-projects/commit/8e66c373e6d608acf36fe52aa51ec16f49d147d5))

## [0.15.2](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.15.1...awesome-projects-v0.15.2) (2026-03-25)


### Code Refactoring

* improve URL and attribute escaping in dropdowns ([7551c95](https://github.com/dermatz/vscode-ext-awesome-projects/commit/7551c95370beede4508c65c1553fdd288117832f))
* remove unused shadow styles and simplify dropdown animations ([40cafed](https://github.com/dermatz/vscode-ext-awesome-projects/commit/40cafed7fbef47d68cbdadb7c052782ea57183a8))
* simplify color selection in settings dropdown ([78d265e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/78d265eeb64f89a9910b36163f5242ebe72d0f9f))

## [0.15.1](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.15.0...awesome-projects-v0.15.1) (2026-03-20)


### Code Refactoring

* clean up unused imports and remove obsolete files ([cb7cc05](https://github.com/dermatz/vscode-ext-awesome-projects/commit/cb7cc05870096d0c4759053af029c03e6ca3a09a))
* remove cached configuration and related delete project logic ([8fb5b56](https://github.com/dermatz/vscode-ext-awesome-projects/commit/8fb5b56e4975b8f1489f434902b1cf0406a55b49))
* remove unused console logs and simplify project sorting ([a91e1f9](https://github.com/dermatz/vscode-ext-awesome-projects/commit/a91e1f9346777592ccbd9810418d275028be5f87))
* remove unused URL parsing function from dropdownProjectInfo ([caec3bf](https://github.com/dermatz/vscode-ext-awesome-projects/commit/caec3bf264a8352bda40dbca0c4343d015baf26c))
* use cached configuration in command registration ([d8e8bd7](https://github.com/dermatz/vscode-ext-awesome-projects/commit/d8e8bd7f189ff285b65c8681eccbc8209cca6700))

## [0.15.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.14.1...awesome-projects-v0.15.0) (2026-03-20)


### Features

* add guidelines for contributing VS Code extension commands ([a90b07c](https://github.com/dermatz/vscode-ext-awesome-projects/commit/a90b07cd90814b1f7cbca610b1532fec921f614f))
* update release-please config for component tagging and header ([9ab74a5](https://github.com/dermatz/vscode-ext-awesome-projects/commit/9ab74a56d121ed5887443cd0c7600653a4d0d42d))


### Documentation

* update README with enhanced project features and structure ([fdcefc7](https://github.com/dermatz/vscode-ext-awesome-projects/commit/fdcefc70efdfdbec39faca89eb113337e2ce6f95))


### Code Refactoring

* simplify color picker logic and remove unused functions ([c7fdf06](https://github.com/dermatz/vscode-ext-awesome-projects/commit/c7fdf06c5bb58ff0cbe4c6609b2a74f761a244ec))


### Maintenance

* remove package-name from release-please config ([3ed3a6b](https://github.com/dermatz/vscode-ext-awesome-projects/commit/3ed3a6b38b8f7e47a37ba3e46489655fa414a05e))
* update dependencies and add overrides for compatibility ([a244574](https://github.com/dermatz/vscode-ext-awesome-projects/commit/a2445747c242713ec61fdab743fbec7a6fb1e1df))

## [0.14.1](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.14.0...awesome-projects-v0.14.1) (2026-03-20)


### Maintenance

* add deploy workflow for publishing to VS Code Marketplace ([3ad0c5d](https://github.com/dermatz/vscode-ext-awesome-projects/commit/3ad0c5d587d633cf8767960984974d20ef025fee))

## [0.14.0](https://github.com/dermatz/vscode-ext-awesome-projects/compare/awesome-projects-v0.13.1...awesome-projects-v0.14.0) (2026-03-20)


### Features

* add "Scan for Projects" button and functionality to recursively scan for Git projects ([6fa14fd](https://github.com/dermatz/vscode-ext-awesome-projects/commit/6fa14fdfcde3ecc34eee6943edb36394769a597f))
* add "What's New" overlay in footer and update changelog for version 0.3.1 ([c9ceadc](https://github.com/dermatz/vscode-ext-awesome-projects/commit/c9ceadc7dd55852dcc1213b5e941cc083e5f573c))
* add changelog overlay to display latest 3 versions and fix hover styles ([78508ab](https://github.com/dermatz/vscode-ext-awesome-projects/commit/78508abd08679b114cbb14ef41feb947f96f6f0d))
* add new README video and update changelog ([1588d65](https://github.com/dermatz/vscode-ext-awesome-projects/commit/1588d65fc97198982a8f8c97d7a0391cce811b4d))
* add update dependencies entry to changelog ([759e6aa](https://github.com/dermatz/vscode-ext-awesome-projects/commit/759e6aa80f64defd39cdda710f66705124745d47))
* add update notification feature to inform users of new versions ([df06e9c](https://github.com/dermatz/vscode-ext-awesome-projects/commit/df06e9c014dea001c6fd40a88d2267e12c1d49d6))
* add updateProject command to modify project fields and persist changes; include optional id field in Project interface ([c6f354f](https://github.com/dermatz/vscode-ext-awesome-projects/commit/c6f354fac60da444422fc79ff68a3b8f19b71203))
* define WebviewMessage interface and update message handling in ProjectsWebviewProvider ([3f16d98](https://github.com/dermatz/vscode-ext-awesome-projects/commit/3f16d98db3bcf64cb27c4dee131fb17a4a593be2))
* enhance project ID generation and improve project deletion handling with message forwarding ([0844b36](https://github.com/dermatz/vscode-ext-awesome-projects/commit/0844b3689a049a033f1c2e5afc0f043b3a306902))
* enhance project item settings with new button styles and functionality ([1d5c37b](https://github.com/dermatz/vscode-ext-awesome-projects/commit/1d5c37ba10e1585c858f5a4fa5e8edd4e2f2a0b4))
* implement "What's New" feature with dynamic changelog display in webview footer ([cb6fd74](https://github.com/dermatz/vscode-ext-awesome-projects/commit/cb6fd7421295a8882e213859f2fbe0ffdffbceab))
* implement caching for Git configuration and submodules to enhance performance ([f0e8dd8](https://github.com/dermatz/vscode-ext-awesome-projects/commit/f0e8dd8a84d61a35fcd47593b99a26f71c599319))
* implement drag and drop functionality for project reordering ([1b4a1cd](https://github.com/dermatz/vscode-ext-awesome-projects/commit/1b4a1cdf303a7552eea80c3146b122a984eaf321))
* implement drag-and-drop functionality for project items ([2b34958](https://github.com/dermatz/vscode-ext-awesome-projects/commit/2b3495855c206cf1e199d129f8d0e5d6bcefb96a))
* implement URL caching for Git service type detection to eliminate redundant parsing ([2ab97a1](https://github.com/dermatz/vscode-ext-awesome-projects/commit/2ab97a13273df9c29124946fa74f3d0e992c4340))
* load static resources (CSS, header, footer) only once and cache them ([461ee65](https://github.com/dermatz/vscode-ext-awesome-projects/commit/461ee65db43c59371551b377df34cdbd9cba12f5))
* load static resources (CSS, header, footer) only once and cache… ([6bdc4a5](https://github.com/dermatz/vscode-ext-awesome-projects/commit/6bdc4a5259647953a3df5573fb033281b1eb4e00))
* make project ID required and ensure existing projects have IDs; enhance save functions for project settings ([3ac8240](https://github.com/dermatz/vscode-ext-awesome-projects/commit/3ac824030be176944e68191b57fa3e6762369429))
* optimize project scanning performance with parallel file system operations ([e4caeac](https://github.com/dermatz/vscode-ext-awesome-projects/commit/e4caeacbd671ad5bc7a922c0bb996d515cdb432e))
* refactor getGitRepositoriesHtml and getSubmodules to use async/await for improved performance ([3236062](https://github.com/dermatz/vscode-ext-awesome-projects/commit/3236062e5596baa702e88a2b45208ac80026f19a))
* refactor project ID generation and add utility functions for opening projects and URLs ([0e73d9a](https://github.com/dermatz/vscode-ext-awesome-projects/commit/0e73d9a0195af896f424e2443ce8d9d193f6adb7))
* update version to 0.9.0 and refine changelog for performance improvements ([4fbc0a2](https://github.com/dermatz/vscode-ext-awesome-projects/commit/4fbc0a2a169f05b1861252fa235a6923e4118593))
* update version to 0.9.1 and improve extension startup performance ([cb16f6e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/cb16f6ee9a2d68b1e6b1257328cfd1c211a64f16))


### Bug Fixes

* correct typo in changelog link ID in "What's New" feature ([3676cab](https://github.com/dermatz/vscode-ext-awesome-projects/commit/3676cab912b041fc17c1a3e3e36d3698bc866bc2))
* improve error handling and path normalization in file manager functions; remove deprecated openInFileManager usage ([3ee4d02](https://github.com/dermatz/vscode-ext-awesome-projects/commit/3ee4d024ac386190263d14743e695ac83b294efe))
* refactor message handling in activate function for project deletion ([afdff06](https://github.com/dermatz/vscode-ext-awesome-projects/commit/afdff0681c96857728084cc53171c609a840ad15))
* remove deprecated showInFileManager command and associated file manager utility functions ([6f243aa](https://github.com/dermatz/vscode-ext-awesome-projects/commit/6f243aaf2daccc5d24cae538570bdc159471fa30))
* replace deprecated vscode API usage with acquireVsCodeApi and refactor pendingChanges to window scope ([da10c4f](https://github.com/dermatz/vscode-ext-awesome-projects/commit/da10c4fceb5c8b39fdb8ce6e20447695035fc38b))
* replace deprecated vscode API usage with acquireVsCodeApi in save functions ([c54c8a0](https://github.com/dermatz/vscode-ext-awesome-projects/commit/c54c8a00e50628c29cda4194cfc9966a481aa24c))
* replace deprecated vscode API usage with window.vscodeApi in dropdown settings and save functions ([431d34c](https://github.com/dermatz/vscode-ext-awesome-projects/commit/431d34ce963b15a37793d3c40ce7d285e8e2a464))
* update eslint and ignore package versions to latest ([07743c1](https://github.com/dermatz/vscode-ext-awesome-projects/commit/07743c113b31ab8f3f4c951040a6f2d348b3da24))
* update project ID check to run immediately and handle errors to increase performance ([62843ab](https://github.com/dermatz/vscode-ext-awesome-projects/commit/62843ab24d04a34eb70b60ad12c4dcd254b35879))
* Update version matching to support new changelog format ([156191d](https://github.com/dermatz/vscode-ext-awesome-projects/commit/156191d2461176ebc22a20ccf97b0de6294e4083))
* update warning message for project deletion confirmation ([42b1610](https://github.com/dermatz/vscode-ext-awesome-projects/commit/42b1610e8843c2f63b142ff1ad3fb04e12950569))
* validate message format in ProjectsWebviewProvider to prevent errors ([dd7a7e9](https://github.com/dermatz/vscode-ext-awesome-projects/commit/dd7a7e9b6e6604ece794ff3a0428ed35af0e64c8))


### Code Refactoring

* add input styles for text and URL fields to enhance user experience ([44e10e0](https://github.com/dermatz/vscode-ext-awesome-projects/commit/44e10e0b7d3c00220d900c247109bb05c7ec0cf9))
* add JavaScript function to handle project addition in add-to component ([5264b8a](https://github.com/dermatz/vscode-ext-awesome-projects/commit/5264b8ac2cf7a653bf7ab25a55f54be9041ff03f))
* Add JSDoc comments for ProjectItem and ProjectProvider classes; improve gradient and contrast color utility functions ([e2a812c](https://github.com/dermatz/vscode-ext-awesome-projects/commit/e2a812c3fe28b13edbd8d1d60ebd775130562074))
* add settings dropdown component for project management with color and URL customization ([4e63391](https://github.com/dermatz/vscode-ext-awesome-projects/commit/4e63391cd9d4e1bf1fa914251d8ebdfadc975751))
* add styles for add project button in webview ([f467628](https://github.com/dermatz/vscode-ext-awesome-projects/commit/f467628d022b091dbf0400fe55be4129bf315052))
* adjust accordion styles and enhance settings dropdown structure for improved usability ([fb5345a](https://github.com/dermatz/vscode-ext-awesome-projects/commit/fb5345a691c89a6fd9e32f032378f97b89b8a28b))
* adjust margin for actions section to improve layout consistency ([4435b0f](https://github.com/dermatz/vscode-ext-awesome-projects/commit/4435b0ff144ad014dafa5731b4e59f347c511387))
* clean up and optimize CSS styles for webview components ([1d776a0](https://github.com/dermatz/vscode-ext-awesome-projects/commit/1d776a0a334c33b4a3d1178f1fb0d98125bd1a88))
* clean up CSS formatting and improve button hover effects for better readability and user interaction ([489ea24](https://github.com/dermatz/vscode-ext-awesome-projects/commit/489ea2446b202c4c23530342e73fff279b251c4e))
* clean up CSS formatting and improve structure of settings dropdown and color picker components ([fc2ec15](https://github.com/dermatz/vscode-ext-awesome-projects/commit/fc2ec159d19c6de7e627e921c7d308547fe320a3))
* delay project ID check and improve webview loading experience ([daa3cb4](https://github.com/dermatz/vscode-ext-awesome-projects/commit/daa3cb4aa6c7242820b723cb2ce6866ca2ef9850))
* enhance button styles and update header and settings dropdown for improved user experience ([7e3288a](https://github.com/dermatz/vscode-ext-awesome-projects/commit/7e3288a8417bbd869bb04f262c54c63bb10ea064))
* enhance button styles and update settings dropdown for improved user interaction ([3435aea](https://github.com/dermatz/vscode-ext-awesome-projects/commit/3435aea73a59dd6a574ff3306aa3e6d89a58dd65))
* enhance button styling and structure in settings dropdown and webview for consistency ([2735637](https://github.com/dermatz/vscode-ext-awesome-projects/commit/27356377b01e0ee8492148c39cf400d00e7b8b49))
* enhance color handling in project updates and add utility functions for color manipulation ([c787efd](https://github.com/dermatz/vscode-ext-awesome-projects/commit/c787efdf64dc0dfb58b1ae8d3f7f94118237383a))
* enhance color picker functionality by improving project item styling and ensuring proper color updates ([4e4ff7d](https://github.com/dermatz/vscode-ext-awesome-projects/commit/4e4ff7d37e24997d8ac67ee03c5991ac84fa884d))
* enhance settings dropdown layout and add action buttons for improved user interaction ([b50e080](https://github.com/dermatz/vscode-ext-awesome-projects/commit/b50e080fded65e2952f30b7297e0a17a3c16cb49))
* implement accordion for URL settings in the project settings dropdown and enhance styling ([7745a0b](https://github.com/dermatz/vscode-ext-awesome-projects/commit/7745a0b65e64f4c82e789d23b9aab2ece9d28844))
* implement add project button in webview and remove obsolete component ([072c255](https://github.com/dermatz/vscode-ext-awesome-projects/commit/072c2556d2af7e590261722189ef842f123be2cc))
* implement command registration for project management in commands.ts and types.ts ([ed6d667](https://github.com/dermatz/vscode-ext-awesome-projects/commit/ed6d66766b6eb9ce3ed6b6a9308ebd5619842fb9))
* improve label mapping and input handling in settings dropdown for better clarity and functionality ([fbaf3b5](https://github.com/dermatz/vscode-ext-awesome-projects/commit/fbaf3b56d2696a5f05d37840628a6c58c4a617c6))
* Improve project addition logic and error handling in extension.ts; update fileManager to use async fs methods ([09d2e85](https://github.com/dermatz/vscode-ext-awesome-projects/commit/09d2e8598272e8390919ee47fe738e773bfcc40b))
* improve project item rendering and enhance code readability in webview ([f68cd44](https://github.com/dermatz/vscode-ext-awesome-projects/commit/f68cd4431eb139ef6b6f74926a2da15257b384cd))
* improve save button functionality and update state handling in color picker and settings dropdown ([ef4cfc4](https://github.com/dermatz/vscode-ext-awesome-projects/commit/ef4cfc4737319579918a37295d485b91d605cf96))
* integrate color handling functions directly into color picker component and remove unused utility file ([8dc3570](https://github.com/dermatz/vscode-ext-awesome-projects/commit/8dc357098ec464783a6531bcc8ac5a14341b804a))
* move background label from settings dropdown to color picker component for improved structure ([ec86891](https://github.com/dermatz/vscode-ext-awesome-projects/commit/ec86891bb60183286cd1d9dbd07fcee3088daf24))
* move color utility functions to color-picker component and update import paths ([cf4e3ea](https://github.com/dermatz/vscode-ext-awesome-projects/commit/cf4e3ea0db60b4572c195993bfc81653cb7a686c))
* Move Project interface to extension.ts and update imports ([762aac9](https://github.com/dermatz/vscode-ext-awesome-projects/commit/762aac955d71c1ee110b80382aa85db125cc60d0))
* Move showInFileManager logic to a new utility module and clean up code ([358aacc](https://github.com/dermatz/vscode-ext-awesome-projects/commit/358aacc9f6379186953e1e9863359f2ae86f8744))
* optimize package.json reading with caching and error handling in header template ([35cf180](https://github.com/dermatz/vscode-ext-awesome-projects/commit/35cf1801d89b6104754b834d1559e8db77efacda))
* remove drag and drop functionality and related styles for project items ([dc987ba](https://github.com/dermatz/vscode-ext-awesome-projects/commit/dc987ba040ac8f95a812ac07c645cdf20f445c76))
* remove preview flag from package.json and update header to display beta version ([e55865f](https://github.com/dermatz/vscode-ext-awesome-projects/commit/e55865f5251b41ba2663196c088eb6fe8a8e1045))
* remove redundant project path display from dropdown info ([78714b1](https://github.com/dermatz/vscode-ext-awesome-projects/commit/78714b10c3122620d5fa650d04363850937852b3))
* remove redundant project path display from dropdown info ([206d92e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/206d92efb6223fe6c57f1c289abef273a99cfdfd))
* remove unnecessary comment from settings dropdown component ([3a9661c](https://github.com/dermatz/vscode-ext-awesome-projects/commit/3a9661cfc3055ae939f0a91c22493e0511ee5ab4))
* remove unused color utility functions and clean up event listener code ([780d090](https://github.com/dermatz/vscode-ext-awesome-projects/commit/780d09024fa6a03715ebbcb50d89e5e0fe9776da))
* Remove unused import of ProjectsWebviewProvider in extension test file ([10d7b0e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/10d7b0e6099b0c8a61c9ced0b36c99017af4b85d))
* Remove unused imports and clean up code structure ([060c86e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/060c86e78ecf165893fdcfee35be4ddb0b206efb))
* Remove unused imports and clean up extension.ts ([8e76958](https://github.com/dermatz/vscode-ext-awesome-projects/commit/8e76958243c9bb4f44df4aed694f2dbde0bfb59b))
* replace header HTML with dynamic generation and remove unused CSS; update sidebar icon ([aa0b032](https://github.com/dermatz/vscode-ext-awesome-projects/commit/aa0b032711156ea4d72fe1ec31a86a5f743dc974))
* replace project template with project list functionality in webview ([62fcc85](https://github.com/dermatz/vscode-ext-awesome-projects/commit/62fcc857dfc6eee6394ea3eb6b2e18f9f1a97fad))
* update background styles for card and dropdown components to enhance visual consistency ([6e689e1](https://github.com/dermatz/vscode-ext-awesome-projects/commit/6e689e1418187763e2150f685de772efd251a286))
* update button classes and structure in add-to component and footer for consistency ([eefb0d9](https://github.com/dermatz/vscode-ext-awesome-projects/commit/eefb0d9201430c9b2929ab68169994131a18c556))
* update CSS class names for project items and improve layout in webview ([87860cc](https://github.com/dermatz/vscode-ext-awesome-projects/commit/87860cc4cf4771db65b70f1fc6023125e4bf7490))
* update CSS loading logic to prioritize dist folder and fallback to src folder ([0cee2ec](https://github.com/dermatz/vscode-ext-awesome-projects/commit/0cee2ec356424771186d6574a57440e4bd055ae1))
* update header styles for improved layout and accessibility; remove unused CSS rules ([b5a218f](https://github.com/dermatz/vscode-ext-awesome-projects/commit/b5a218fd3941b4a55d4abd23bbab3632c80e396b))
* update issue templates for bug reports and feature requests to improve clarity and usability ([4674b1f](https://github.com/dermatz/vscode-ext-awesome-projects/commit/4674b1f8c94ace3b58452512e3ebde53f5dc8089))
* update project interface to allow color to be null and add color picker component for project customization ([21d1ce3](https://github.com/dermatz/vscode-ext-awesome-projects/commit/21d1ce3084ca7fb7e53572027ca60c50d38ebe88))
* update project list header in projectlist.ts for clarity ([dbe924e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/dbe924e6dd4ae631870c07461abfeeeacccae759))


### Maintenance

* add release-please configuration for versioning and changelog ([99e9af9](https://github.com/dermatz/vscode-ext-awesome-projects/commit/99e9af910fbc7e76bf1437d426b43546abfc9453))
* **deps-dev:** bump webpack from 5.103.0 to 5.105.0 ([f6bf250](https://github.com/dermatz/vscode-ext-awesome-projects/commit/f6bf2502ea58b76259e876e399e325455c16bf39))
* **deps-dev:** bump webpack from 5.103.0 to 5.105.0 ([c8cb0e4](https://github.com/dermatz/vscode-ext-awesome-projects/commit/c8cb0e4dac40963072b7f241f126b79325e60d68))
* increase recent changes displayed in the What's New overlay from 3 to 6 ([5dfa900](https://github.com/dermatz/vscode-ext-awesome-projects/commit/5dfa900b63c7209ae481631405b2672e7c793b1b))
* release version 0.2.0 with new features, refactoring, bug fixes, and documentation updates ([7eb11ab](https://github.com/dermatz/vscode-ext-awesome-projects/commit/7eb11abff9a5ea6df5c35f41c926b224dc0e5b34))
* release version 0.2.1 with style adjustments for project icon ([8a78cb6](https://github.com/dermatz/vscode-ext-awesome-projects/commit/8a78cb6b5c9c5cf347267ad47f3ccd4bd9bc751f))
* update changelog and README for version 3.0.0 release ([54b05ad](https://github.com/dermatz/vscode-ext-awesome-projects/commit/54b05ad5c80c382435f13423355bb5c5694eeb1a))
* update changelog for version 0.5.1 and fix markdown link rendering in "What's New" overlay ([863386b](https://github.com/dermatz/vscode-ext-awesome-projects/commit/863386b1669795998e3431abef7e644bd7d3321b))
* update changelog for version 0.5.2 and increment version in package.json ([e7eebfb](https://github.com/dermatz/vscode-ext-awesome-projects/commit/e7eebfb66e3c6943786150313ae6cd6b68641f8a))
* update changelog for version 0.6.0 and increment version in package.json ([f6d9730](https://github.com/dermatz/vscode-ext-awesome-projects/commit/f6d9730a3e2262f55e6c62d169fe853d046fd64b))
* update changelog for version 0.6.1 and increment version in package.json; fix link opening issue in What's New overlay ([9243aac](https://github.com/dermatz/vscode-ext-awesome-projects/commit/9243aac24d12ffe0d3ea4b7287f479653b449d3a))
* update changelog for version 0.6.2; fix issues with Open Folder and Save buttons, Color Picker, and vscode API initialization ([660194a](https://github.com/dermatz/vscode-ext-awesome-projects/commit/660194a722416ab42023f5d341ad95803ccad09c))
* update changelog for version 0.6.5 and fix button issues on Windows ([f07b596](https://github.com/dermatz/vscode-ext-awesome-projects/commit/f07b596cee67fbd657058c609558180f10735681))
* update changelog for version 0.6.6 and fix code block highlighting in the What's New overlay ([be0f5e0](https://github.com/dermatz/vscode-ext-awesome-projects/commit/be0f5e07fa303c18acb8177050e3bea5f98608af))
* update changelog to add section for latest release and version 0.3.2 ([5e44d62](https://github.com/dermatz/vscode-ext-awesome-projects/commit/5e44d62b5acb3ec5d6f99169c693d410d4b5484d))
* update dependencies and optimize performance ([a5575a8](https://github.com/dermatz/vscode-ext-awesome-projects/commit/a5575a840226f76993380af2704a1a72568c5b8d))
* update README image and increment version to 0.3.1 ([1a3edc5](https://github.com/dermatz/vscode-ext-awesome-projects/commit/1a3edc587ae30db2158397c8e8d7e0f077b7f0bd))
* update release date for version 0.3.1 in changelog ([151681e](https://github.com/dermatz/vscode-ext-awesome-projects/commit/151681eec3cecb4bab9ae8ab05d8c5489076ff61))
* update version number to 0.3.0 and refine README content ([7d5b209](https://github.com/dermatz/vscode-ext-awesome-projects/commit/7d5b209f4f7884e6999cbe3296814b6edb1e42cb))
* update version to 0.4.0 and add entry for project highlighting in changelog ([29efca9](https://github.com/dermatz/vscode-ext-awesome-projects/commit/29efca97aa4b9007ea6b9719e83c9d972de40bf4))
* update version to 0.6.3; refactor project URL handling to improve accessibility ([ed8835a](https://github.com/dermatz/vscode-ext-awesome-projects/commit/ed8835a42853e5193fafec121de856f6e6a5dd75))
* update version to 0.6.7 and refine keywords in package.json ([dedbf4c](https://github.com/dermatz/vscode-ext-awesome-projects/commit/dedbf4cc2a1c9076abff1ff93e98e825465e8cd7))
* update version to 0.6.8 and refresh changelog ([579de0a](https://github.com/dermatz/vscode-ext-awesome-projects/commit/579de0a89335ea4bebd291a321db0c7b6935f835))
* update version to 0.7.0 and refresh changelog ([6962609](https://github.com/dermatz/vscode-ext-awesome-projects/commit/6962609575ffdb4afeafdba483cc2c5d7778308c))
* update version to 0.7.1 and fix changelog display issue ([ced1b75](https://github.com/dermatz/vscode-ext-awesome-projects/commit/ced1b75bd1974b718b47d8b608f875a9b37401dd))
* update version to 0.8.0 and refine changelog entries ([011e1af](https://github.com/dermatz/vscode-ext-awesome-projects/commit/011e1af90c4225a684e33e7ef0b69a8707702983))

## [1.27.2](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/compare/magento-log-viewer-v1.27.1...magento-log-viewer-v1.27.2) (2026-03-10)


### Bug Fixes

* resolve TypeScript compilation failure caused by eslint-scope type conflict ([#72](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/72)) ([4bfd399](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/4bfd399919e48a2f2bd795d782e1265255b2907e))

## [1.27.1](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/compare/magento-log-viewer-v1.27.0...magento-log-viewer-v1.27.1) (2026-03-10)


### Bug Fixes

* update node dependencies ([54a2f1c](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/54a2f1cfa3a97a0d6e8cf6ea9ddedb364659505b))


### Maintenance

* **deps-dev:** bump @types/node from 25.2.3 to 25.3.0 ([#60](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/60)) ([53aec50](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/53aec50038ee675825bb6cdfcd266a47066d6ea1))
* **deps-dev:** bump @types/node from 25.3.0 to 25.3.3 ([#64](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/64)) ([310d8d0](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/310d8d0650b5d2023b1066dcdb3e1dc34ce43367))
* **deps-dev:** bump @types/node from 25.3.3 to 25.3.5 ([#68](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/68)) ([ef8a31d](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/ef8a31d19fb1eabd3717cc75f5acfd74d2ad97cf))
* **deps-dev:** bump @typescript-eslint/eslint-plugin ([#57](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/57)) ([60cc952](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/60cc95299de773ce494b7ef760c72ef26812b736))
* **deps-dev:** bump @typescript-eslint/eslint-plugin ([#66](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/66)) ([2e0b93a](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/2e0b93a48537a80acf7ce102147c3d1a21b6b437))
* **deps-dev:** bump @typescript-eslint/parser from 8.56.0 to 8.56.1 ([#65](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/65)) ([882ba09](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/882ba09ac1dc2429a86e5834e4f504fa0d226bef))
* **deps-dev:** bump @vscode/test-cli from 0.0.11 to 0.0.12 ([#54](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/54)) ([3256f3c](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/3256f3c6329cb0efeaa509b82a388f70a8531fa9))
* **deps-dev:** bump eslint from 10.0.0 to 10.0.1 ([#58](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/58)) ([15982cc](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/15982cc09c8e6aebc9606be56886ae077a71117b))
* **deps-dev:** bump eslint from 10.0.1 to 10.0.2 ([#63](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/63)) ([d82aba5](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/d82aba52465f43532fa3fcf89b41d470cf177b21))
* **deps-dev:** bump eslint from 10.0.2 to 10.0.3 ([#69](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/69)) ([1a9e70d](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/1a9e70de13e3f8c1b8b31959cc333f48a0fbedf3))
* **deps-dev:** bump eslint from 9.39.2 to 10.0.0 ([#55](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/55)) ([1ca649b](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/1ca649b01febc3bd4279adac286170130adff1bc))
* **deps-dev:** bump minimatch ([#61](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/61)) ([8d09296](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/8d092967874189d066fe75590bbebe3ccc645911))
* **deps-dev:** bump webpack from 5.105.1 to 5.105.2 ([#56](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/56)) ([bd7f194](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/bd7f1947aeb6139574362256719b784160c1d20d))
* **deps-dev:** bump webpack from 5.105.2 to 5.105.3 ([#62](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/62)) ([a74e099](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/a74e099fc8328c2465f5038cd339951c47449c98))
* **deps-dev:** bump webpack from 5.105.3 to 5.105.4 ([#67](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/67)) ([c4fc636](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/c4fc6365c46e128f9edce5ba1e9f97812d775d23))

## [1.27.0](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/compare/magento-log-viewer-v1.26.0...magento-log-viewer-v1.27.0) (2026-02-11)


### Features

* rename AI command and add configuration for AI features ([5e23330](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/5e2333060eed219a38429310457ce6e8269ddd68))

## [1.26.0](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/compare/magento-log-viewer-v1.25.4...magento-log-viewer-v1.26.0) (2026-02-11)


### Features

* add AI error explanation feature ([913f420](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/913f42023c31d579827b083a9610edb5bf8ae509))


### Bug Fixes

* correct error message in showUpdateNotification function ([f6295d9](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/f6295d966098031ad8c220fa33c9f2a4a2860181))


### Documentation

* update architecture overview and major features in instructions ([46db5dd](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/46db5ddd11724d89a3cc7ba330b70d6369139d04))


### Code Refactoring

* restructure LogViewerProvider to extend BaseLogProvider ([ab4a655](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/ab4a65573debc530feac4431a2b8d4c45fc4acda))


### Maintenance

* add 'Maintainance' section to changelog configuration ([3e441e5](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/3e441e5f514a30e3f0e3c66b7ac2229565ad45bc))
* update changelog sections in release configuration ([89cd935](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/89cd9358daa467af7293e0af1eb41beef208fd26))
* update dependencies to latest versions in package-lock.json ([c2913a2](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/c2913a2aa1fb8d22806e7491c5a7ee3755cabdfd))
* update pull request header and footer in release config ([8c49e94](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/8c49e943184681830ebc8db75012e45c33d6d913))

## [1.25.4](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/compare/magento-log-viewer-v1.25.3...magento-log-viewer-v1.25.4) (2026-02-09)


### Bug Fixes

* update regex to handle optional channel prefix in log messages ([cc1f96b](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/cc1f96b94e2055f1e1ffb17a57beb6b05a07d6fc))

## [1.25.3](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/compare/magento-log-viewer-v1.25.2...magento-log-viewer-v1.25.3) (2026-02-09)


### Bug Fixes

* update auto-merge action for Dependabot PRs ([3b40533](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/3b4053385be3b3e309922c32bd2e7dbefadb5911))

## [1.25.2](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/compare/magento-log-viewer-v1.25.1...magento-log-viewer-v1.25.2) (2026-01-27)


### Bug Fixes

* automatic clean-up ([#44](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/44)) ([c0ad513](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/c0ad513131af7949fd07d457a4656bf0020614bb))
* merge action for Dependabot PRs ([37fdcec](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/37fdcecf0b59607e9a5fc3af9f9b96eeb3584634))

## [1.25.1](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/compare/magento-log-viewer-v1.25.0...magento-log-viewer-v1.25.1) (2026-01-16)


### Bug Fixes

* correct action reference and condition in release workflow ([#33](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/33)) ([0c27174](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/0c27174db71a3c40721617bf6640461e0551c48a))

## [1.25.0](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/compare/magento-log-viewer-v1.24.0...magento-log-viewer-v1.25.0) (2026-01-16)


### Features

* add CI workflow for automated testing and update .gitignore ([7b74107](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/7b7410729d9e739cb78afe3e0529771b63a6078d))
* add color coding for log levels in log viewer ([919b326](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/919b3266b16e689ded05d97b94c15280a5aa90b2))
* add confirmation popup for deleting all log files and update button visibility based on log file presence ([1fe37f0](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/1fe37f04a79bc786a5ac4a165c5b317c00687704))
* add context menu option to delete report files and enhance report viewer functionality ([d107f2e](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/d107f2ec3311d03ddd1aedf3d4e95da1a3e34a21))
* add functionality to delete report files and update changelog ([ed5ecf8](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/ed5ecf8f6d5b0fed3a90d97078c000fbcb30e336))
* add functionality to retrieve report items from directory and handle empty states ([e442c2f](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/e442c2f145b56be6f398c2a0af55f24829abc71f))
* add grouping by topics for log entries and update version to 1.15.0 ([d13d14c](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/d13d14cc71c909688df4d0540d06a91378dbccf5))
* add option to group log entries by message content in workspace configuration ([b6ec6a6](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/b6ec6a6812fe620b709eb513c64efbb31a3b7ac9))
* add report title parsing for log files in LogViewer ([1a01324](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/1a01324ac0c1a0911371de83e38de88eaa99d2fb))
* add support for refreshing report files and update badge count in LogViewer ([a679e0c](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/a679e0c2444a443ab7d4ed7a7da9c1688bc15ac8))
* add timestamp formatting for log entries ([276c087](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/276c0871e8fad44a742e3922b32b3a2198c6527d))
* add Trunk support for improved code quality and update version to 1.6.1 ([7c64d91](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/7c64d916523a6097ca33c7ac8f06b3e12c6194cc))
* add update notification for extension version ([3bfd133](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/3bfd13319a094800863f587bf8a5052e1b5f79ac))
* add vsce configuration to exclude .trunk/tools directory ([51ef226](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/51ef2265810cac9b3dc42f6598aa02407f9ed264))
* **cleanup:** automatische & periodische Log‑Aufräumfunktion, Einstellungen, Befehle & Tests ✨ ([f39b79c](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/f39b79c0c27cbd2daf711dd70af40c68497a1c64))
* **config:** Auswahl des Magento‑Root, relative Pfade & Standard auf Workspace‑Root ✨ ([ff5f1c4](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/ff5f1c41a0e25fdf2dc2478c14368cefd03b4891))
* enhance copilot instructions with performance guidelines and best practices ([e0f7ea9](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/e0f7ea99e5033f498ff884c2f2427a41ad51360d))
* enhance log entry counting and add theme grouping tests ([1ada561](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/1ada5619d1aad2f8f1914ac3aca065a0816f4ee4))
* enhance LogItem with dynamic icon assignment based on report content ([5eeb977](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/5eeb97785f832521f9c29f0f2d3ff31cf7009729))
* implement advanced search functionality with regex support and UI enhancements 🔍 ([805a202](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/805a2021ede64e016f41128322fb451055078da7))
* implement recursive file retrieval for report files in LogViewer ([c8d54f8](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/c8d54f896d8905532d6b34b5fd9f6bb5d52d9d4a))
* implement regex caching for improved search performance ([529c5ab](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/529c5ab9387b9d1c98dfd6eec39bc96760cc7aed))
* improve caching mechanism and add comprehensive test suite 🐛 ([3592048](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/3592048f51c7089a2f55c324a1fcbd51891f0a12))
* refactor log item retrieval and report title parsing into helper functions ([65f55fc](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/65f55fc78ee5cd9b8ee1c47da79fd7aa44d0e66c))
* refactor log viewer extension for improved readability and performance ([030f994](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/030f9942de7f98f1fae131deecf82ed109224973))
* refactor Magento project selection and improve button visibility logic ([5797da1](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/5797da1c6fd6fb239fcd53d806a6fb868d7eb85e))
* remove obsolete Trunk configuration files and markdownlint settings ([65720ce](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/65720ce7ae8cbe951e72885d512cccb53750f220))
* rename CI workflow to VS Code Extension Tests ([e11b780](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/e11b7805f2acff3651791f0f51d8155ebcafbbe4))
* **report:** add search and clear functionality for report files ([3155afa](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/3155afa04ed7241064356459552631cf3b28fac3))
* sort log entries and message groups alphabetically in LogViewer ([590b386](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/590b3869ee981b6d13bc03c5641785f31a390470))
* update CHANGELOG for version 1.6.0, improve report file titles, and enhance badge counter ([7d32b6f](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/7d32b6f1d455c042e1bc6c365edc2af7a0b26ec3))
* update changelog for version 1.7.0 and add tests for extension features ([a273e47](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/a273e47f94d12f1dfe32b84931cb42cb337dfe91))
* update changelog for version 1.7.0 and enhance extension tests ([395076a](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/395076a785c770ed261e3f480256083dc6517ccc))
* update copilot instructions with new features and caching enhancements ([7c4a301](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/7c4a301e6d4d0f04fbc357c86de660d67ff665a3))
* update markdownlint configuration and format enum values in package.json ([b819ebf](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/b819ebf78bfdb608182e9aaeb5f6b747b60253b3))
* update Node.js version to 18.x and add workflow_dispatch trigger ([7758280](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/7758280207427efbbe44e77016e0fe300ebd010e))
* update README to reflect confirmation popup for log clearing and bump version to 1.4.0 ([424e745](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/424e7451eba1ef2894c8c8f13d24130242336ef0))
* update type for tree view in updateBadge function for better type safety ([42d4286](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/42d4286d6fd2a141a0bdb2f03036d557da9c1996))
* update version to 1.20.0 and enhance UI with new maintenance features ([81d2d7b](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/81d2d7bb15c96916cde1d78528ba25d18e5b4283))
* update version to 1.22.0 and enhance settings organization with improved user experience ([f3e78c7](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/f3e78c77abbf3a3c92c073b1923be3304a3c4916))
* update version to 1.23.1 and enhance changelog with security fixes and log regex improvements ([#21](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/issues/21)) ([c106f11](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/c106f1195f44f1436677687de4926ebbf79660be))


### Bug Fixes

* add entry for version 1.10.2 in changelog ([5d01e7a](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/5d01e7ac0b4eb8b5647e040c7a7623d860cd0fc5))
* add GitHub Actions badge to README.md ([fd5db01](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/fd5db01101f339ee167e2f8304f8e535c4608bff))
* add sleep command and set DISPLAY environment variable for Xvfb in test workflow ([264cdc8](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/264cdc845e5a9844d872996212455e5a2ba59084))
* add support for Node.js 18.x and automated tests for releases in GitHub Actions ([b68262c](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/b68262cc135823d9769830b12ebd3e9a0c1a2d32))
* add translations and improve log file handling commands ([f4cb6e3](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/f4cb6e3284d1fd7de1b7e3a7f946fc5b9a08e8d5))
* change disposables variable from let to const ([fd12d94](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/fd12d94c03d08c468b53bb4926f92eecb3299571))
* **changelog:** correct link format for contributor in version 1.19.0 ([d393866](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/d3938660c6884e3c52483fed1bf02268a04775eb))
* **changelog:** update version to 1.22.0 and add missing test updates ([60d4088](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/60d4088dc742778a698a039e1260c7ecd33f48ef))
* **config:** Revert magentoRoot update ↩️ ([970057f](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/970057f87057d9963e1c6554438abf55ef2771ed))
* disable strict TypeScript rule for no-explicit-any ([2b46cf4](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/2b46cf4c25a32a549db07978d2f29bbf708ab8eb))
* disable strict TypeScript rules for no-explicit-any and no-unsafe-member-access ([5da2f5a](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/5da2f5aa4cb1fb860b6c2d08e1344ae5d5c7559c))
* enforce stricter TypeScript rules for safer code practices ([5718bd6](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/5718bd606440a891c8c1c9349e26790862ada318))
* enhance badge update logic with throttling and debouncing; optimize file counting and JSON report parsing ([31a5686](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/31a5686b7504f2da82648bf6c3fa1bb96d40df31))
* ensure vscode and window are defined before accessing lineNumber ([3bb377e](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/3bb377ebaf978c912b1f1d33bdb6c8b2e47e2fd0))
* ensure vscode and window are defined with explicit type checks before accessing lineNumber ([6d01c8f](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/6d01c8f2ed01cd51bdaea1743de75ecd77d92b74))
* improve error logging for information and error message display ([ee9a767](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/ee9a767ae8ec6c32e21059add9185daa71dde8c9))
* improve Magento project configuration handling and dispose logic ([b942e4d](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/b942e4da9ec4423fa613621790a1eab5fdfe92ff))
* improve type safety in report handling functions ([40bfb94](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/40bfb9446c421ebb3e31d7959a9a1e09f25a114e))
* remove trailing commas in tsconfig.json for consistency ([8d9f56c](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/8d9f56c812ec9f4ce843583454e3b41b8ef9fdb2))
* remove unused parameter from getLogItems method ([2154095](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/21540952ed71d6a549fc96ed9fe0be1a5a58bfe7))
* reorder sections in changelog for clarity ([57256c3](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/57256c373e04ba59dd9807bbab4faacfd448d0d8))
* resolve issue with Reload button not displaying results and update version to 1.5.1 ([01ab3a3](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/01ab3a3b9b3746282a167138590445ed204ac54d))
* **stream:** Buffer‑Chunks beim Stream‑Lesen großer Dateien korrekt behandeln 🐛 ([83df85b](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/83df85b8900175b198bb3c5b835a1f92811cc566))
* update changelog for version 1.10.2 and correct README typos ([b43108b](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/b43108b255d93150979aad49602051de0dac8b51))
* update changelog for version 1.10.2 and improve update notification logic ([91a64bc](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/91a64bc4f1f6547bc430a66a30c63c6ce6aa47db))
* update configuration keys for Magento project selection ([7b42f6e](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/7b42f6ef755b0aa60da83c65ae1a068d810cc2e3))
* update GitHub Actions workflow to set up Xvfb for testing ([833774d](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/833774d75f8fccf39cf7d368a798848598d77de6))
* update package version to 1.7.0 ([21bc1bb](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/21bc1bbf467187bf4634d4f28ca76c770ab879fc))
* update release date for version 1.7.1 in CHANGELOG.md ([ac1794b](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/ac1794ba8c48149c14e4fe09786b187d549ff983))
* update status bar item handling and add message for empty report files ([c884416](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/c884416b00647f6f9c013f5d9ea8edbbaab17983))
* update version to 1.7.1 in package.json ([650397c](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/650397c42b4aa12eb16ec3aecf9013b64dbc91f5))
* update version to 1.8.0 in package.json ([819917a](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/819917a4ef507e0938f27f5b5cd1067479f1b6cd))
* update Visual Studio Marketplace badge color in README.md ([d3884df](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/d3884df8a6e8839c51bc94530be4e8a53180a213))
* update Visual Studio Marketplace badge URL in README.md ([f4ed430](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/f4ed430c6942d6d5aa9851a3543c5c9b6a3a2228))
* update VS Code engine version to ^1.78.0 ([2ab71a3](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/2ab71a3ba0f4281643c88a65c8a73166952d04f3))
* update VS Code engine version to ^1.95.0 ([6b8d734](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/6b8d7349cc10af1fa1c3c8a01f88cb62bbbc67e9))
* validate log directory and file paths in getLogFiles method ([9c50fc2](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/9c50fc23704799d843f744644f91ed409cca854e))


### Performance Improvements

* auf asynchrone fs‑Operationen umgestellt; Streaming & Batch‑Lesen für große Dateien ⚡️ ([fab3cf3](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/fab3cf31fc410a38154cca1de2bca24c37a780b1))
* dynamische Cache‑Konfiguration, Cache‑Statistiken & Management‑Befehle 📈 ([797f061](https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer/commit/797f061fff9a8022122780ba870920962fbaf0e3))

### [1.24.0] - 2026-01-13

#### 🎉 Major Feature: Real-Time Log Tailing

- **license**: Changed project license to GPL-3.0-or-later
- **feat**: Live monitoring of Magento log files with automatic UI updates
- **feat**: One-click tailing activation via right-click context menu on log files
- **feat**: Intelligent incremental file reading - only new content is parsed (no full file re-reads)
- **feat**: Automatic notification for new ERROR and CRITICAL log entries while tailing
- **feat**: **Auto-scroll to newest entries** - tree view automatically scrolls to show new log entries
- **feat**: Memory-safe implementation with configurable update intervals (100ms to 2s)
- **feat**: Maximum 5 simultaneously tailed files to prevent performance issues
- **feat**: Persistent tailing across VS Code sessions (optional, disabled by default)
- **feat**: File size warnings for files >100MB before starting tailing
- **perf**: Position-tracking system eliminates redundant file reads (massive performance improvement)
- **perf**: Buffering for partial line reads ensures complete log entry parsing
- **ui**: Visual tailing indicator with "Stop All Tailing" button in maintenance menu
- **ui**: Context menu commands: "Start Tailing", "Stop Tailing", "Toggle Tailing"
- **config**: New settings section "Real-Time Log Tailing" with 5 configuration options:
  - `enableRealTimeTailing`: Master enable/disable (default: false)
  - `tailingUpdateInterval`: Update frequency (instant/250ms/500ms/1s/2s, default: 500ms)
  - `tailingAutoScroll`: Auto-scroll to newest entries (default: true)
  - `tailingPersistAcrossSessions`: Remember tailed files after restart (default: false)
  - `tailingShowNotifications`: Show notifications for new error entries (default: true)

#### Developer Experience Improvements

- **feat**: Throttled error notifications (max 1 per minute) with optional disable setting
- **fix**: Context menu shows only relevant commands based on tailing state (Start/Stop/Toggle)
- **perf**: Selective tree refresh and smart resource cleanup on deactivation
- **arch**: New `TailingManager` class with `appendNewEntries()` and `parseIncrementalLines()` methods

---

### [1.23.2] - 2026-01-07

- chore: Updated npm dependencies to latest versions for improved security and compatibility
- ci: Added Dependabot configuration for automated dependency updates (weekly schedule for npm and GitHub Actions)
- ci: Added GitHub Release workflow for automated release creation with changelog extraction
- ci: Configured auto-approve and auto-merge for Dependabot pull requests
- dev: Enhanced project maintenance with automated workflows and dependency management

---

### [1.23.1] - 2025-12-08

- fix: Enhanced log level detection pattern to support both uppercase and lowercase formats (.WARN:, .warn:, .INFO:, .info: etc.)
- fix: WARN entries now properly appear in `*.log` file listing and categorization
- fix: Improved regex pattern matching from `\.(\w+):` to `\.([A-Za-z]+):` for more reliable log parsing
- fix: Resolved issue where certain log level formats were not being recognized during file analysis
- fix: Enhanced badge counting accuracy for all log level variations
- fix: Null safety improvements for status bar item to prevent potential crashes
- refactor: Removed unused functions and improved code
- refactor: Cleaned up method signatures by removing unnecessary parameters
- fix: Updated test interfaces to match current implementation

## Latest Release

### [1.23.0] - 2025-12-04

- perf: Implement regex caching for improved search performance (50-80% less CPU overhead during regex searches)
- perf: Cache compiled regex patterns to eliminate redundant compilation on each search operation
- perf: Add intelligent cache invalidation when search terms or flags change
- feat: Enhanced log entry counting with more accurate badge numbers showing actual log entries instead of line counts
- feat: Add comprehensive theme grouping tests to ensure reliable categorization of log entries
- test: New theme grouping test suite with edge case handling and multi-level validation
- fix: Improve log entry detection and counting accuracy across different log formats
- dev: Memory leak prevention with proper regex cache cleanup in dispose methods

### [1.22.0] - 2024-12-03

- feat: Complete settings reorganization into logical categories for improved user experience
- ui: Settings now organized into 4 categorized sections: Project Setup, Log Viewing, Auto Cleanup, and Performance & Cache
- ui: Added direct folder picker button in settings - click "Browse for Magento Root Folder" to select directory instantly
- config: Enhanced setting descriptions with practical examples and use-case guidance
- config: Added enum descriptions for dropdown options (periodic cleanup intervals, project selection)
- config: Improved default values: workspace folder (./), 50 cached files, 10MB cache size, 6h cleanup interval
- config: Added path validation with user-friendly error messages for Magento root folder
- ux: Streamlined folder selection - direct file picker without intermediate confirmation dialogs

### [1.21.0] - 2024-12-03

- test: updated github workflows

### [1.20.0] - 2024-12-03

- feat: Enhanced UI organization with maintenance submenus and dynamic cleanup indicators
- ui: Added "Maintenance" dropdown menus to organize cleanup, refresh, and settings commands
- ui: Implemented dynamic delete button titles - shows "(auto cleanup enabled)" when automatic cleanup is enabled
- ui: Added feedback messages for all refresh operations and improved button naming clarity
- config: Enhanced context monitoring for real-time UI updates based on cleanup settings
- ux: Consistent menu structures across Log Files and Report Files views for better usability

### [1.19.0] - 2025-12-02

- update: Updated npm dependencies to latest versions for improved security and performance
- feat: Added Feature-Request: Delete all report files #20 - thanks to [Morgy93](https://github.com/Morgy93)

### [1.18.1] - 2025-11-21

- fix: node module dependency vulnerabilities

### [1.18.0] - 2025-10-22

- config: Default Magento root uses workspace root if unset; paths stored relative to workspace
- ux: "Select Root Folder" command for easy Magento root setup; auto folder picker if path missing/invalid
- fix: Log and report files auto-load; improved error handling with direct path selection
  - Files older than configured age are automatically deleted with proper cache invalidation
  - **NEW**: Added periodic cleanup functionality (cron-like scheduling)
    - New setting `magentoLogViewer.enablePeriodicCleanup` to enable periodic cleanup
    - New setting `magentoLogViewer.periodicCleanupInterval` with predefined intervals (5min-24h)
    - Toggle button (sync icon) for quick enable/disable of periodic cleanup
    - Automatic restart of periodic cleanup when configuration changes
    - Proper cleanup disposal on extension deactivation

### [1.17.1] - 2025-10-21

- revert config setting: Set default Magento root from `./` to empty

### [1.17.0] - 2025-10-21

- config: Set default Magento root to `./` (relative to workspace)
- config: Renamed "Is Magento Project" setting to "Enable Magento Log Viewer" (boolean toggle for activation)

### [1.16.0] - 2025-10-20

- perf: Implemented dynamic cache configuration based on available system memory
- perf: Added intelligent cache size management with automatic optimization under memory pressure
- perf: Enhanced cache statistics and monitoring capabilities for better performance insights
- perf: Replaced synchronous file operations with asynchronous alternatives to prevent UI blocking
- perf: Added stream-based reading for large files (>50MB) to improve memory efficiency
- perf: Implemented batch processing for directory reads to prevent system overload
- feat: Added user-configurable cache settings: `cacheMaxFiles`, `cacheMaxFileSize`, `enableCacheStatistics`
- feat: Added "Show Cache Statistics" command for real-time cache monitoring
- feat: Cache now automatically scales from 20-100 files and 1-10MB based on available memory
- feat: Added asynchronous file content reading with automatic fallback to synchronous for compatibility
- fix: Cache management now removes multiple old entries efficiently instead of one-by-one cleanup
- fix: Added automatic cache optimization when system memory usage exceeds 80%
- fix: Improved memory usage estimation and monitoring for cached file contents
- fix: Eliminated redundant `pathExists` function implementations across modules
- fix: Consolidated all path existence checks to use centralized helpers functions
- test: Added comprehensive test coverage for new cache configuration options
- test: Added async file operations test suite with large file handling validation

### [1.15.0] - 2025-10-01

- feat: Added support for an additional grouping level for log entries by title

### [1.14.0] - 2025-07-02

- feat: Added Quick Search/Filter Box functionality for log entries
- feat: Real-time filtering of log entries with case-sensitive and regex support
- feat: Search UI integration with navigation buttons in tree view header
- feat: Active search indicator with clear search capability
- ui: Enhanced log viewer with search term highlighting and status display

### [1.13.0] - 2025-07-02

- perf: Enhanced file system caching with intelligent memory management
- perf: Reduced redundant file reads by ~80% through centralized file content caching
- perf: Improved cache invalidation with file watcher integration for consistency
- perf: Added memory-safe caching with 50-file limit and 5MB max file size
- perf: Optimized badge updates and log parsing performance
- test: Added comprehensive file caching test suite with 8 test cases covering cache behavior, invalidation, and edge cases
- fix: Resolved UI freezing issues during VS Code startup and file indexing phases

### [1.12.0] - 2025-05-30

- feat: Add functionality to delete report files

### [1.11.0] - 2025-05-29

- feat: improved timestamp formatting for log entries
- i18n: add translations added
- test: add log reader test suite with file existence and content validation
- test: add report reader test suite with file existence and content validation
- fix: Pre-compilation of regular expressions for timestamps: Prevents repeated compilation on each call.
- fix: Caching for JSON reports: Avoids redundant reading and parsing of JSON files.
- fix: Optimized line counting with caching: Reduces time spent counting lines in large files and avoids repeated calculations for unchanged files.
- fix: Improved badge updates with throttling and debouncing: Prevents too frequent updates and implements more efficient counting methods.
- fix: improve type safety in report handling functions

### [1.10.2] - 2025-05-28

- update: `readme.md` update
- fix: update notification for better performance
- fix: update configuration keys for Magento project selection to correctly save "Is this a Magento project" response

### [1.10.1] - 2025-03-12

- fix: update notification message

### [1.10.0] - 2025-03-12

- feat: add update notification for new extension version

### [1.9.0] - 2025-03-12

- feat: add color coding for log levels in log viewer
- fix: project configuration handling and cleanup process for a smoother experience when opening or closing Magento projects.

### [1.8.2] - 2025-01-20

- add: conditional display of "Is this a Magento Project?" message only when project or workspace is loaded

### [1.8.1] - 2024-12-26

- add: Sponsor Link
- add: Install-Counter in `Readme.md`

### [1.8.0] - 2024-12-25

- add: collapsed reports added if error titles are identical
- fix: Removed not used "Hello World" command
- update: Change Logo for Marketplace

### [1.7.1] - 2024-12-09

- add: a message when there are no report files.
- add: Support for Node.js 18.x in GitHub Actions
- add: Automated tests for releases using GitHub Workflows
- fix: an issue where the status bar item was being created multiple times.

### [1.7.0] - 2024-12-08

- add: a right click context menu to delete report files
- add: tests to check the extension features automaticly
- update: `README.md` with latest features
- update: Extension Logo
- update: Changelog Dates for 1.6.0 Release Date

### [1.6.0] - 2024-12-07

- add: icons for different report types based on content.
- add: folder names in titles for files in the "api" subdirectory.
- update: report file titles by parsing content for better readability.
- update: refactor code to improve performance
- fix: extend badge counter to include report files
- fix: fixed issue with empty directories being included in the report list.

### [1.5.1] - 2024-12-05

- fix: issue that caused the Reload button to not display any results

### [1.5.0] - 2024-12-04

- add: sort log entries and message groups alphabetically

### [1.4.0] - 2024-11-20

- add: confirmation popup to ask if you really want to delete all files
- fix: "Delete Logfiles" button visibility based on log file presence
- update: Refactored the Extension to improve readability, performance and maintainability

### [1.3.0] - 2024-11-19

- add: Workspace configuration option to group log entries by message content
- add: Video to `README.md`
- add: Setting to group Logfile Messages with counter display "grouped" (e.g., `INFO (128, grouped)`)

### [1.2.2] - 2024-11-19

- fix: code duplication by extracting logic into functions for improved Extension Performance
- fix: trailing comma in `tsconfig.json`

### [1.2.1] - 2024-11-19

- add: Codacy Code Quality Badge to `README.md`
- fix: TypeScript ES2022 issues

### [1.2.0] - 2024-11-17

- add: Comprehensive bug report template
- add: Detailed feature request template
- update: Settings now saved in workspace instead of globally in USER

### [1.1.0] - 2024-11-16

- Improved the user interface of the webview panel.
- add: line number formatting with leading zeros.
- Removed timestamp and dot from log entries in the summary.
- Log levels are now displayed in uppercase format (e.g. ERROR, WARN, DEBUG, INFO, ...)
- Fixed potential security issue with non-literal argument in `fs.existsSync`.
- Fixed potential object injection issue in `groupLogEntries` method.

### [1.0.2] - 2024-10-10

- Repository URL to `https://github.com/OpenForgeProject/vscode-ext-magento-log-viewer`

### [v1.0.1]

- Extension Logo
- Screenshot in the README file.
- add: a "Getting Started" section to the README.

### [v1.0.0]

- View log files in the `var/log` directory of your Magento project.
- Open log files directly in the editor by clicking on them in the tree view.
- Expand log files to view individual lines.
- Clear all log files with a single command.
- Status bar item showing the number of log entries.
- Badge in the tree view showing the total number of log entries.
- Repository field in `package.json`.
- Status bar item now shows the total number of log entries instead of the number of log files.
- Updated README to reflect the change in the status bar item text.
