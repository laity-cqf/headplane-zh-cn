# 维护记录 / Maintenance history

最新记录放在顶部。只记录实际完成和明确待办，使用 commit、PR 或 CI 链接定位细节，不复制代码或生产配置全文。重大记录提供英文摘要，完整维护规则见本目录手册。

Newest entries first. Record actual changes, validation, source references, release/deployment status and next steps. Do not include credentials or production configuration.

## 2026-12-18：正式发布独立重构的社区前端 v0.8.9-zh

- **前端长期方向**：本次是基于 `ui-mockups/` 的完整社区前端重构，不是上游界面的汉化。后续版本继续使用社区维护的页面结构、导航与样式；上游继续提供服务端/API、配置、安全、兼容性及功能更新，需要的功能行为经核对后移植到社区 UI。该规则已写入两分支 `AGENTS.md`、中英文维护手册、上游同步 PR/Issue 检查项及双语发行说明。
- **发行信息**：社区版本 `v0.8.9-zh`，镜像 `ghcr.io/laity-cqf/headplane-zh-cn:v0.8.9`；发行源码 `ea00a3b73cba92f02788555f7f29f0c3e4b05eb6`；真实上游 Headplane `0.8.3` / `8b9b679e793c40404fe9d3604bb792fab2a2e69c`。多架构镜像摘要：`sha256:ad43e4c8cbe84d2c45612238193c7e256570a611772db97ee70bbfdfa003741c`。
- **CI 与运行验收**：最终源码 SHA 的 [Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50317209077)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50317209216)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50317209063) 和 [Release](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50322810908) 均成功。双架构镜像以真实 Headscale 验证健康状态和中英文访问，匿名拉取验收通过。4 个 Release 附件及校验和核验通过；`v0.8.9`、`0.8`、`latest` 均指向上述摘要。Release 已发布并锁定。
- **标签与本地环境**：发行标签 `v0.8.9-zh` 指向最终源码提交。由于本机 Git HTTPS 推送标签连接重置，按同一标注信息通过 GitHub Git Database API 创建标签；远端 tag object 确认指向上述提交。此机未安装 Docker，镜像摘要与别名通过 GHCR 公开 manifest 接口核验，匿名拉取和运行验收由成功的 Release 工作流完成。
- **生产状态与后续**：未部署生产。测试环境可拉取 `ghcr.io/laity-cqf/headplane-zh-cn:v0.8.9`；部署时保留原配置和数据挂载。此记录提交不改变已锁定的发行标签、镜像或附件。
- **English**: Published immutable community release `v0.8.9-zh` from `ea00a3b73cba92f02788555f7f29f0c3e4b05eb6`, based on upstream Headplane 0.8.3. The independent prototype-based frontend is maintained by this project; upstream UI pages are no longer adopted, while required server/API, security, compatibility and functional changes are ported. Exact-source CI and release checks passed, including anonymous amd64/arm64 pulls and real Headscale runtime checks. Image digest and moving aliases were verified. No production deployment.

## 2026-12-18：准备正式发布独立重构的社区前端 v0.8.9-zh

- **前端长期方向**：这次是基于 `ui-mockups/` 的整体前端重构，不是上游界面的汉化。后续稳定版本不再采用上游页面、导航或样式；上游继续作为服务端/API、配置、安全、兼容性和功能变化的来源，所需功能经核对后接入社区 UI。已将规则写入两分支 `AGENTS.md`、中英文维护手册、上游同步 PR/Issue 检查项及 CHANGELOG。
- **发行范围**：stable 以未占用的社区版本 `0.8.9`（Git tag `v0.8.9-zh`、镜像 tag `v0.8.9`）发布；真实上游仍为 Headplane `0.8.3` / `8b9b679e793c40404fe9d3604bb792fab2a2e69c`，package.json 保持 `0.8.3`。双语发行说明已写入 `.github/fork-release.json`，明确不需配置或数据迁移。`publicationReady=false`，等待稳定线精确提交的验收 CI。
- **本地检查**：stable typecheck、lint、应用构建、322 项单测、18 项发布/同步脚本测试、`i18n:release`、文档构建、19 个变更文件格式检查均通过。此前逐页矩阵为每分支 64 张视口/主题截图和 39 项交互检查，均无页面脚本错误及横向溢出。
- **验收进度**：候选 stable `b9fcb08af13e2dcb37a39b76ccea0de0817ef709` 的 [Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50310607654)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50310607698)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50310607920) 成功。Build 首次运行仅有 Headscale 0.28.0 Agent 重启用例超时；同一 SHA 的第 2 次运行通过，集成 288 项通过、16 项适用范围跳过，两个架构的真实 Headscale 矩阵通过。
- **下一步**：根据上述验收将 `publicationReady=true`，提交并推送最终发行元数据；等待最终 SHA 的 Build、Translations、Docs push 全部通过，再按发行脚本创建唯一新标签。发布后核实双架构匿名拉取、不可变 Release、附件、摘要和别名。未操作生产。
- **English**: Preparing community release v0.8.9-zh from the completed prototype-based frontend rebuild. Candidate `b9fcb08af13e2dcb37a39b76ccea0de0817ef709` passed Build (attempt 2), Translations and Docs; the rerun completed all 288 integration tests with 16 applicable skips and passed the real Headscale runtime matrix on both architectures. The initial run had one Headscale 0.28.0 Agent timeout. Final readiness metadata and exact-commit CI remain pending.

## 2026-12-18：完成管理界面逐页原型对齐

- **范围**：继续在 main（HEAD `9bfe3549`）和 stable worktree（HEAD `903da514`）对照 `ui-mockups/`。保留两分支服务端、权限和原型；本轮未提交、推送、打标签、发布或部署。
- **修正**：修复 3 处确定的结构差异：设备表补齐状态列并常显可用的 SSH 操作；设备注册入口从设备列表移到认证密钥页；`/ssh/:id` 纳入管理页外壳并在统一内容区显示离线/错误状态。注册、策略、路由及 SSH 服务端逻辑保留。
- **逐页视觉验证**：16 个非总览页面在每分支分别截取桌面/深色桌面/手机/深色手机，共 64 张；两分支合计 128 张，无脚本错误和页面级横向溢出。每分支另完成 39 项交互检查，覆盖 ACL 八标签、注册抽屉、DNS 对话框、空数据和只读页。总览另有上一轮 11 组场景截图。
- **检查**：两分支类型检查、lint、应用构建通过；main 330、stable 322 项单测通过；文档构建、翻译检查及本轮 9 个源码文件的格式检查通过。全仓格式检查仍报告仓库范围的格式问题，未批量格式化无关文件。
- **集成限制**：两分支 `pnpm test:integration` 均在测试初始化阶段因当前环境找不到 `go` 命令退出；本机也没有 Docker/Podman 可执行文件，因此未启动真实 Headscale。登录、权限、写入和 SSH 实连尚未验收，固定数据截图不能替代。
- **材料与下一步**：逐页结果见 [UI 对照记录](./UI-REVIEW-2026-12-18.md)，本机画廊为 `.cache/ui-alignment-preview/gallery.html`。等具备 Go 与容器运行时后再跑真实集成；目前不提交、不发布。
- **English**: Completed visual review of 16 non-overview pages on both branches (64 screenshots per branch) and 39 interaction checks per branch. Fixed three confirmed layout differences: machine status/SSH actions, registration placement, and the SSH app shell. Typecheck, lint, builds, unit tests, translations and scoped formatting passed. Integration could not start because Go and Docker/Podman are unavailable. No commit or release.

## 2026-12-18：按原型修正总览与公共外壳，建立逐页视觉清单

- **范围**：响应用户对 0.8.8 与原型差距的反馈，在 main（HEAD `9bfe3549`）及 stable worktree（HEAD `903da514`）分别修改展示层。保留既有本地重构、两条分支原生 loader/action 和 `ui-mockups/`，未提交、暂存、推送、打标签、发布或部署。
- **改动**：总览提取为 `app/components/overview.tsx`，去掉 1152px 居中限宽，对齐标题、健康条、四统计卡、双列面板及快捷入口；健康条取实际 Headscale 版本，设置入口沿用角色和配置可读性。节点与密钥统计保持真实来源。同步修正紫色方形 Logo、靛蓝主按钮、顶栏/侧栏/页脚、通用标题/统计卡及居中登录外壳。子网路由仅去掉正文限宽。
- **视觉验证**：以 stable 的实际 Overview/Header/Sidebar/Footer/Shell 和通用控件组件加明确标注的固定数据，使用 Chrome 检查 1912、1440、390 像素共 11 组场景。总览正文左起 222px、宽 1660px，统计卡 404.5×81.8125px、面板 823×154.46875px，与隐藏演示说明条后的原型一致；浅深色、空数据、受限菜单、异常健康状态无横向页面溢出或脚本错误，部署路径、URL 显隐、移动导航及 Escape 关闭检查通过。登录只验证外壳与示例表单，非完整登录路由验收；不伪造 Headscale API。
- **本地检查**：Node 24.11.1 / pnpm 10.4.0，两分支类型检查、lint、应用构建、翻译检查、每分支 18 项仓库脚本测试通过；main 330、stable 320 项单测通过。stable `i18n:release` 翻译范围检查通过，该检查不代表可以发布。main 文档首轮 /api/search.data 预渲染失败，相同源码单独重跑通过；stable 文档构建通过。只更新本轮选定的翻译/源码复核指纹，补入新展示组件和此前遗漏的相关路由/侧栏扫描范围。
- **集成限制**：尝试 main 权限套件及 stable 设置/DNS 集成，均在容器运行时初始化失败（本机无 Docker）；未完成真实 Headscale 登录、路由权限、业务操作或 SSH 验收。固定数据截图不能替代这些检查，旧版本 CI 也不作为本轮结果。
- **文档和待办**：新增 [逐页对照清单](./UI-REVIEW-2026-12-18.md)，明确设备/详情、认证密钥、ACL、子网、用户、DNS、设置、移动端、注册抽屉、SSH、成员接入、登录、关联和异常状态的未完成项。两份手册补充视觉验收规则；CHANGELOG 记录本轮修复。浏览器脚本、截图和尺寸记录保存在本机忽略目录 `.cache/prototype-review/`。本轮只完成总览和公共外壳阶段，**全站原型对齐尚未完成**；下步按清单继续展示层修正并进行真实数据验收。
- **English**: Corrected the overview and shared shell against the finalized prototype on both native branches. Eleven fixed-data browser scenarios, local unit/type/lint/app-build/translation checks and documentation builds passed; the first main docs build required an unchanged-source retry. Real Headscale integration was blocked by the missing container runtime. Per-page visual work is explicitly tracked as incomplete. No commit, push, release or deployment.

## 2026-12-18：对照运行截图核实 0.8.8 与原型的差异

- 用户提供同尺寸的运行版与原型总览截图。本轮仅对照源码和截图，未修改应用、原型、标签或镜像。
- 总览 `mx-auto max-w-6xl` 将正文限制为 1152px，原型使用侧栏右侧剩余宽度及左右 30px 内边距。该限制发布前的 main 已有，stable 延续了它。Logo、卡片外观、在线统计强调色、快捷入口及健康信息未完整还原。
- DNS 和设置导航受权限及配置可读状态控制，不能由截图直接确认服务器配置。演示入口和样例数值不属于真实业务数据。中文界面符合用户要求。
- 先前原型一致性结论不充分。功能、构建和运行检查通过，仍缺少登录后页面同视口的视觉验收。

## 2026-12-18：管理界面重构正式发布 v0.8.8-zh

- 用户已明确授权提交、推送并按 0.8.7 流程正式发布 0.8.8，取代此前“暂不提交”的要求。重构已适配到 stable 的上游 Headplane 0.8.3 原生服务端和工具链。保留原型与 main 本地重构工作区，未操作生产。
- 正式源码为 `903da514205fd0c5c53360c0590301349047c314`，Git 标签 `v0.8.8-zh`。已发布并锁定 [GitHub Release](https://github.com/laity-cqf/headplane-zh-cn/releases/tag/v0.8.8-zh)，包含源码 ZIP/tar.gz 入口、双语根目录和归档文档、镜像清单及 SHA256SUMS。
- 正式镜像为 `ghcr.io/laity-cqf/headplane-zh-cn:v0.8.8`，支持 amd64 和 arm64，摘要 `sha256:f78f5e274b06fc8aa5fb1ef888b134e7eacacfca5326c2d316ac29fef19c79e1`。latest 和 0.8 已指向同一摘要。v0.8.7 和原镜像摘要保留。
- 同一源码的 [Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50242219437)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50242218297)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50242218654) 和 [Release](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50243726427) 全部成功。320 单测、18 项发行脚本测试、288 项集成测试通过，16 项按适用范围跳过。双架构覆盖稳定线全部七个 Headscale 版本的运行、健康、登录后访问及匿名拉取验收。发行附件已下载并独立核对校验和。
- 本次还修正了直接依赖声明及集成测试上下文、注释和请求编码。main 的发行验收工具已同步为按 interfaceLocale 检查界面语言，提交 d6622a58、9bfe3549 均已推送，9bfe3549 的完整 CI 通过。main 的应用重构和本地记录仍保留未提交状态。
- **English**　Published immutable v0.8.8-zh from stable `903da514205fd0c5c53360c0590301349047c314`. All exact-source workflows and both architectures' real Headscale and anonymous pull checks passed. Public documentation assets, checksums, image platforms and moving aliases were independently verified. No production deployment.

## 2026-12-18：准备社区正式版 0.8.8

- 用户明确授权将当前重构提交并推送到 stable，按既有流程正式发布 0.8.8。保留原型和 main 工作区，stable 继续使用上游 Headplane 0.8.3、既有工具链和完整 Headscale 矩阵。
- 适配当前分组侧栏、总览、设备分页、子网路由、ACL 标签、认证密钥和设置布局。Web 固定简体中文，保留语言资源和双语文档，元数据记录 interfaceLocale。修复策略读取边界，自动批准者采用定向保存、注释保护与版本检查，进程内策略写入串行，ACL 草稿冲突时保留内容。
- 首次云端构建发现自动批准者编辑所用的 jsonc-parser 缺少直接依赖声明，已补入 package.json 和锁文件。最终发布以修正后的提交为准。
- 本机类型检查、320 项单测、18 项发行脚本测试、应用和文档构建、完整翻译检查及中文登录浏览器检查通过。正式发布需以最终 stable 提交的 Build、Translations、Docs 与 Release 完成结果为准。未操作生产。
- **English**　Preparing the authorized 0.8.8 release with the finalized UI and Chinese web interface on the native stable backend. Exact-source CI and immutable publication remain pending.

## 2026-12-17：Web UI 重构 v0.8.7-zh 正式发行

- **变更 / Changes**：在 stable 上适配桌面分组侧栏、移动导航抽屉、总览、独立子网路由页、设备分页、认证密钥注册入口及访问控制标签。保留原设备注册入口，自动批准者与其他策略编辑器共用草稿，自助认证密钥列表按所有者过滤。
- **验证 / Verification**：stable 通过 315 项单测、18 项发布脚本测试、类型及双语检查和应用／文档构建。最终提交的 [Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50026912403)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50026912483)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50026912365) 均通过。Build 的首次 Headscale 0.28.0 Agent 重启同步超时，同一提交重跑通过。真实运行覆盖七个 Headscale 版本及 amd64、arm64。[Release](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50031036188) 的双架构匿名拉取和运行也通过。
- **发行 / Release**：[v0.8.7-zh](https://github.com/laity-cqf/headplane-zh-cn/releases/tag/v0.8.7-zh) 已公开并锁定。源码为 c50c123746b74fd69bcb64b07182b45101053dee，上游 Headplane 为 0.8.3。镜像 ghcr.io/laity-cqf/headplane-zh-cn:v0.8.7，摘要 sha256:66f15d420a7f9b5efb7ee8e957e5695991e7d913eaa78e49e9d2315fb1a8bf5a。已验证四个公开附件、校验和及 latest、0.8 镜像别名。未部署生产。
- **English**：Released immutable v0.8.7-zh from stable. Exact-source CI and both architecture pull and runtime checks passed. The first Headscale 0.28.0 agent restart test timed out and passed on rerun. Published docs and checksums were verified.

## 2026-12-17：管理界面重构与 0.8.7 候选

- 从 main 适配侧栏、总览、子网路由、分页和分标签的策略编辑器。设备页保留注册入口，策略编辑使用统一草稿。
- 社区候选为 v0.8.7-zh，上游基础为 Headplane 0.8.3。

## 2026-12-16：正式发行社区版 v0.8.6-zh

- **发行 / Release**：[GitHub Release v0.8.6-zh](https://github.com/laity-cqf/headplane-zh-cn/releases/tag/v0.8.6-zh) 已公开且 `immutable=true`。发行源码 `e852121522696b050eabd580cdd830d21be0e75b`，上游基础保持 Headplane 0.8.3；package.json 保留上游版本。
- **界面 / UI**：包含全宽桌面管理框架、ACL 策略概览卡片、吸顶草稿／保存工具栏、响应式标签栏和宽屏双列编辑区。沿用既有策略操作和权限。
- **镜像 / Image**：`ghcr.io/laity-cqf/headplane-zh-cn:v0.8.6`；amd64／arm64；摘要 `sha256:18a85616299d2025bde93febf8bb80b913eb4ec385485c2b5267aa52de30b018`。匿名 registry 查询确认平台和摘要，`latest`／`0.8` 别名均指向该摘要。
- **验收 / Acceptance**：最终源码的 [Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49769530291)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49769529960)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49769530221)、[Release](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49772038837) 全部成功。包含 315 项单测、Go/Nix、14 个集成文件及完整 Headscale 矩阵；上传后两架构真实 Headscale／健康／中英登录和认证访问、公开匿名拉取与运行均通过。
- **附件 / Assets**：`docs-root.tar.gz`、`docs-archive.tar.gz`、`release-manifest.json`、`SHA256SUMS` 齐全。本地 `published-assets.cjs` 验证不可变状态、源码身份、双语文档和全部校验和通过。未覆盖历史完整标签或附件。
- **记录检查 / Session checks**：发行后仅追加会话状态；stable 315 项、main 325 项单元测试及会话格式／diff 检查通过。该记录提交不改变已发布源码或附件。
- **范围 / Scope**：仅发行软件及维护记录；未部署或操作生产服务。main 既有未提交会话修改保留。
- **English**：Published immutable community v0.8.6-zh from stable `e8521215` on upstream Headplane 0.8.3. Full-width desktop and ACL UI changes are included. Exact-source Build, Translations, Docs and Release passed, including both architectures' real Headscale and anonymous runtime checks. Public documentation/checksum assets, image digest/platforms and aliases are verified. No production deployment.

## 2026-12-16：准备发行社区版 v0.8.6-zh

- **授权与范围 / Scope**：用户确认将已预览的全宽桌面框架与 ACL 界面优化合并到 stable，并发布新版本。上游基础保持 Headplane 0.8.3，社区标签计划为 `v0.8.6-zh`，完整镜像为 `v0.8.6`；package.json 保留真实上游版本。
- **发行准备 / Preparation**：更新社区发行元数据、双语说明、更新日志、README、部署 Compose、Docker 安装指南和语言维护说明；重置 `publicationReady=false`，只复核本次涉及的翻译指纹。远端未发现 v0.8.6-zh 标签；完整镜像占用仍由正式 preflight 检查。
- **本地验证 / Local validation**：Node 24.11.1、pnpm 10.4.0；类型检查、应用构建、文档构建、315 项单元测试、18 项发行／同步脚本测试、lint、格式、翻译及完整发行翻译检查通过。Lint 只有原有 live-data.tsx 警告。本机没有 Docker，真实 Headscale 和双架构验收交给相同源码提交的 GitHub CI。
- **既有 CI / Existing CI**：旧 stable 提交 `4006b7e4` 的 Build 失败于 Headscale 0.28 Agent 重注册场景超时，本次不沿用该运行；必须等待新最终 SHA 的 Build、Translations、Docs push 全部通过。
- **候选 CI / Candidate CI**：已推送 stable `3b26d313c0b52a87a3f56c1d20a097548a311397`。对应 [Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49766761605)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49766761621)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49766761860) 全部通过；Build 包含 14 个集成文件、Go/Nix，以及七个 Headscale 版本的 amd64/arm64 健康检查、中英登录和认证设备页面验收。
- **就绪与下一步 / Acceptance and next**：基于候选完整 CI 将 publicationReady 设为 true。此元数据和记录变更产生新的 stable SHA，必须重新通过三项 push 门禁，再由发行脚本创建并仅推送新标签。未发布镜像或操作生产。
- **English**：Preparing the requested community 0.8.6 release on upstream 0.8.3. Local checks passed, including 315 unit tests and 18 script tests. Candidate `3b26d313` passed Build, Translations and Docs push CI, including 14 integration files, Go/Nix and real amd64/arm64 runtime acceptance across seven Headscale versions. Publication is marked ready, but the acceptance commit must pass exact-SHA push checks before tagging. No image publication or production action yet.

## 2026-12-16：稳定线 ACL 页面视觉优化

- **目标 / Goal**：按用户给出的 Headplane ACL 页面截图，借鉴 Headscale-Admin-Pro 的概览卡片、分段和紧凑工具栏视觉，优化当前稳定线的 ACL 页面。仅做 Web UI 呈现调整，不增加融合功能或改变策略操作。
- **改动 / Changes**：在 `app/routes/acls/overview.tsx` 加入访问规则、Grants、SSH 规则、标签／用户组数量卡片；把草稿状态、放弃、保存和加载状态放入吸顶工具栏；选项卡变为响应式横向滚动条。`app/routes/acls/components/editor-section.tsx` 将规则／Grants／SSH 等编辑区整理为独立卡片。保持现有 ACL loader/action、策略解析、权限、Headscale 版本检查和保存路径。
- **宽屏布局 / Desktop layout**：按用户对桌面预览留白过多的反馈，移除管理框架的全局 `container` 最大宽度，将顶栏、侧栏、内容和页脚扩展到可用视口宽度；侧栏略加宽。ACL 概览与工具栏使用主内容宽度，规则区在宽屏下双列排列，窄屏仍单列。
- **文档 / Docs**：更新中英文 `CHANGELOG` 和 ACL 功能指南，并只刷新相关翻译复核指纹。
- **验证 / Validation**：`pnpm typecheck`、`pnpm build`、`pnpm docs:build`、`pnpm lint`、`pnpm i18n:check`、格式检查及 `pnpm test:unit` 通过（33 个文件／315 项）。Lint 只有原有 `app/utils/live-data.tsx` 未使用参数警告。Playwright 在 1920×1200 桌面和 390px 移动视口渲染静态预览，确认桌面工作区铺满且窄屏保持单列；Docker 不可用，未连接真实应用或 Headscale 验收。
- **分支与发布 / Branch and release**：修改位于 `.cache/release-0.8` 的 stable worktree；main 仅更新会话记录。本机 stable 从已发布的 `v0.8.5-zh` 后继续开发；没有提交、打标签、推送、改不可变附件或部署生产。
- **English**：Expanded the stable desktop shell to use the available viewport and changed ACL editors to two columns on wide screens, while keeping narrow screens single-column. Policy summary cards, sticky draft/save controls and existing authorization remain. Typecheck, builds, translations, lint, formatting and 315 unit tests passed. Playwright rendered static desktop and mobile previews; Docker was unavailable for live application/Headscale validation. No release or production deployment.

## 2026-12-13：正式发行社区版 v0.8.5-zh

- **发行 / Release**：[GitHub Release v0.8.5-zh](https://github.com/laity-cqf/headplane-zh-cn/releases/tag/v0.8.5-zh) 已正式发布并锁定为不可变版本。源码 stable SHA：`bb2256f54815f3651643e0da696e94a17b9fa92e`；上游 Headplane 0.8.3，Headscale 矩阵包含 0.29.8。
- **镜像 / Image**：`ghcr.io/laity-cqf/headplane-zh-cn:v0.8.5`，amd64／arm64；多架构摘要 `sha256:f01cc2dbea94b5a9a60c49943b6c1d24f33bd7c60214b8b2251d40a46bd3ba91`。Release 附带 `docs-root.tar.gz`、`docs-archive.tar.gz`、`release-manifest.json` 和 `SHA256SUMS`；未重复附加源码归档。
- **最终 CI / Final checks**：[Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49105209457)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49105209382)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49105209530)、[Release](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49106328438) 全部成功。Build 包含 315 项单元测试、Go、Nix、Headscale 0.27.0 至 0.29.8 集成及 amd64／arm64 真实运行验收。首次 Build 暴露容器 smoke 脚本不接受格式化版本数组尾逗号的问题；修复及回归测试包含于最终源码。
- **状态 / State**：`.github/fork-release.json` 已接受并与 stable 来源绑定。未部署或操作生产服务。
- **English**：Published immutable community release v0.8.5-zh from stable `bb2256f5`, based on upstream Headplane 0.8.3. The final Build, Translations, Docs and Release workflows passed, including Headscale 0.29.8 integration and real amd64/arm64 runtime acceptance. The final image digest and bilingual documentation/checksum assets are recorded above. No production deployment was performed.

## 2026-12-13：准备发行社区版 v0.8.5-zh

- **目标 / Scope**：按用户要求发布稳定分支社区版本，使用三段镜像版本 `v0.8.5` 和 GitHub 标签 `v0.8.5-zh`；基础上游为 Headplane 0.8.3。
- **兼容范围 / Compatibility**：确认 Headscale 最新稳定版为 0.29.8，将其加入 `tests/integration/setup/env.ts` canonical matrix；同步更新部署指南中的 Headplane 0.8.3 基础和 Headscale 测试范围。
- **文档 / Docs**：更新双语 README、部署 Compose、Docker 安装和 Headscale 0.29／语言维护文档至候选 0.8.5，并复核相关翻译指纹；scope.upstreamCommit 绑定到 `8b9b679e793c40404fe9d3604bb792fab2a2e69c`。
- **本地验证 / Local validation**：类型检查、315 项单元测试、lint、18 项发行／自动化脚本测试、`pnpm i18n:check`、`pnpm i18n:release`、发行翻译状态、VitePress 文档构建和变更文件格式检查通过。GHCR 完整镜像标签 `v0.8.5` 确认为未占用。首个候选 stable `68b07835` 的 Build 中，集成测试、Go、Nix 和容器构建通过；Translations／Docs 也通过。两架构 smoke 未开始 Headscale 检查，因为验收脚本把带尾逗号的多行 TS 矩阵直接交给 `JSON.parse`。
- **修复与 CI / Fix and CI**：新增共享矩阵解析器及回归测试，兼容稳定线 `HS_VERSIONS` 和开发线 `HEADSCALE_VERSIONS`。修复提交 `83a57899` 的 [Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49103845867)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49103845886)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49103845903) 全部通过，包括 Headscale 0.29.8 的 255 项集成通过／14 项跳过、Go、Nix、amd64 与 arm64 真实 Headscale 运行验收。
- **发行门禁 / Release gate**：`.github/fork-release.json` 已记录先前 CI 接受状态；此次更新产生新 stable SHA，必须在该精确 SHA 上重新通过 Build、Translations、Docs。标签和镜像尚未发布。
- **下一步 / Next**：在最终 stable SHA 重新跑 push CI；成功后运行发行 preflight（含远端 tag、CI SHA 和 GHCR 未占用检查），通过后由发行脚本创建并推送唯一新标签 `v0.8.5-zh`。
- **English**：Preparing v0.8.5-zh on upstream Headplane 0.8.3. The first push exposed a smoke parser bug for formatted TS arrays; the shared parser fix passed Build, Translations and Docs on `83a57899`, including Headscale 0.29.8 integration and amd64/arm64 real runtime checks. The accepted-state metadata update needs one final exact-SHA CI pass before preflight and tagging.

## 2026-12-13：启动本机 UI 预览

- **目标 / Scope**：给用户本机检查此次前端界面改动。
- **访问 / Access**：本机 dev server 在 `http://127.0.0.1:3000/admin/login` 返回 HTTP 200，只绑定 loopback。临时配置和数据目录位于 `%TEMP%/headplane-ui-preview/`，未改仓库配置。
- **限制 / Limits**：当前环境无 Docker CLI、无 WSL Linux 发行版，也未连接真实 Headscale；可以预览登录页，无法登录或打开需要认证的管理页。未使用模拟 Headscale、未连接生产。
- **状态 / State**：Vite dev server 已按用户要求停止。
- **English**：Started a loopback-only Vite preview at `/admin/login` using temporary config and data. The login page returns HTTP 200. With no local Docker/WSL runtime or real Headscale, authenticated admin pages cannot be previewed; no fake or production Headscale was used.

## 2026-12-13：上游 0.8.3、安全修复与管理界面优化

- **目标 / Scope**：在 `stable` 同步上游 Headplane `v0.8.3`，同时修复登录、会话和设备权限问题，并整理中英文管理界面。版本继续使用三段 SemVer；社区镜像候选为 `0.8.5`，不使用四段修订号。
- **上游 / Upstream**：合并 `tale/headplane` 提交 `8b9b679e793c40404fe9d3604bb792fab2a2e69c`，本地合并提交 `40123579`。包含 Agent 跳过无 Tailscale 地址节点、额外 CA 信任等上游修复。
- **实现 / Changes**：会话 Cookie 加 `HttpOnly`；服务端执行 API key 登录开关、Headscale OIDC 白名单及设备／认证密钥权限约束；过期会话实时流返回 401，认证密钥期限以服务器时间判断。管理界面改为桌面侧栏和移动端滚动导航，统一页面标题，并将设置改成分组卡片。更新双语更新日志、SSO/TLS 文档和复核指纹。
- **文件 / Files**：主要涉及 `app/layout/`、`app/components/page-header.tsx`、登录及 OIDC 路由、设备与设置路由、`app/server/web/auth.ts`、`app/server/oidc/restrictions.ts`、Agent CA 处理和相应测试。
- **验证 / Validation**：`pnpm typecheck`、生产构建、`pnpm test:unit`（33 个文件、315 项）、`pnpm lint`、`pnpm i18n:check`（931 条消息、117 个 UI 源文件、29 对文档）、`pnpm docs:build`、格式检查及 `go test ./...` 全部通过。GitHub Actions 最终提交 `ce07007d6c9e5eec195d4bc53fee2f0f7b088b0d` 的 [Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49094361349)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49094361030) 和 [Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/49094361526) 全部成功：14 个集成测试文件、255 项通过、14 项按矩阵跳过；Go、Nix、amd64／arm64 镜像和真实 Headscale 运行验收通过。首轮 CI 的 6 项失败均来自双语设置集成测试夹具：`auditor` 对自己关联用户有自助认证密钥权限，原断言错误地预期拒绝。测试改为访问另一用户并验证所有权边界，修正提交 `ce07007d` 后全矩阵通过。Lint 有 `app/utils/live-data.tsx` 未使用参数警告。
- **发行与生产 / Release and production**：正式发行仍为 `v0.8.4-zh`。`.github/fork-release.json` 将社区候选设为 `0.8.5`、上游基线设为 `0.8.3`，`publicationReady: false`。代码提交推送到了独立 CI 分支；未创建 PR，未推送远端 `stable`、未打标签、未发布镜像，未操作生产。
- **下一步 / Next**：验证已完成。候选是否合入远端 stable 和后续发行仍待维护流程决定；按发布门禁完成完整翻译复核及最终 stable 兼容矩阵验收前，保持发行关闭。
- **English**：Merged upstream 0.8.3 locally and prepared bilingual security and admin UI changes for community 0.8.5. The initial CI run exposed an incorrect self-service key permission assertion; the fixture now checks access to another user's key. On commit `ce07007d`, Build, Translations and Docs all passed, including 255 integration tests, Go/Nix checks and real amd64/arm64 Headscale runtime acceptance. Changes are on an isolated CI branch; nothing was merged to remote stable or published.

## 2026-11-28：内网健康检查与路由撤回方案

- **任务 / Scope**：用户确认原生探测不检查网关背后的内网，询问如何实现内网故障后的自动切换。本次提供实施方案，尚未开始网关服务开发或生产部署。
- **建议 / Proposal**：每台独立子网网关运行本地守护服务，绑定本机内网路径，按前缀探测多个合适的稳定目标；结合链路／路由与 ICMP 或 TCP 检测，避免把单一应用故障当作整个子网失效。仅网关本机探测不等于端到端转发验证，需额外使用远端新建业务连接验收。
- **状态 / State transitions**：示例起点为每 5s 检查、连续 3 次失败撤回该网段，持续健康 60s 后重新宣告。阈值尚未选定；实现时需限定探测超时、禁止重叠运行、验证命令退出状态、保存受管路由与撤回原因，并在守护进程／机器重启后继续协调实际配置。
- **路由 / Routing**：上游 `hscontrol/state/state.go` 明确按已宣告与已审批路由的交集选主，Hostinfo 缩减宣告会触发主用路由更新，无需同时取消审批。Tailscale `set --advertise-routes` 设置完整的子网宣告列表；多网段必须保留其他受管健康前缀和非受管前缀。仅在唯一宣告为示例 `10.82.0.0/16` 时，可用 `tailscale set --advertise-routes=` 撤回、`tailscale set --advertise-routes=10.82.0.0/16` 恢复。
- **前提 / Prerequisites**：各网关事先宣告并获批同一目标前缀、确实独立可达内网、正确转发；检查 `via` 未排除备用网关。保持原生控制通道健康探测，路由变更需能传到 Headscale。恢复只重新取得候选资格，不承诺抢回主用或保留旧 TCP 会话。
- **已确认与待确认 / Confirmed and pending**：用户确认各网关为 Windows，直接安装 Tailscale；建议 PowerShell＋任务计划程序，使用具备本机 Tailscale 配置权限的服务身份运行，开机启动、失败重启并禁止重复实例。已询问每台网关完整宣告列表、内网网卡名称或 IP、2～3 个稳定探测目标及协议／端口。旧 `ydzw/` 路径当前不存在，不推断或回填旧生产配置。
- **验证与范围 / Validation and boundaries**：核对现有 Headscale v0.29.7 缓存源码及 Tailscale 1.104.6 `set.go` 的完整列表替换语义；未核实网关实际客户端版本。仅更新会话资料，不修改应用、不运行生产路由命令、不发布镜像或提交本次记录。
- **本地检查 / Local checks**：会话文件格式化和 diff 检查通过；main 325 项、stable 307 项单元测试通过。未实现或验收 Windows 监控程序，这些测试不能代替实际故障切换验证。
- **English**：Proposed a per-gateway, per-prefix LAN monitor with bounded probes, failure/recovery thresholds and route withdrawal. Platform-specific implementation awaits gateway details; probe traffic must not traverse another subnet router and conceal local failure.

## 2026-11-24：子网网关自动主备未切换的初步排查

- **现象 / Report**：用户报告 Headscale 0.29.7、社区面板 0.8.4，宣告三个子网路由后拔掉主网关，访问没有恢复。“三个路由”是否为三台独立网关、各自前缀、拔线方式和等待时间尚未确认；不将历史配置当作当前配置。
- **依据 / Evidence**：核对上游 `v0.29.7`／`c9cf210b8bc84d13177e18b91f555788a44b47b6`，GitHub API 返回的标签提交与本地审计源码一致。主要入口为上游 `docs/ref/routes.md`、`config-example.yaml`、`hscontrol/state/ha_health.go`、`hscontrol/state/node_store.go`，以及本项目的 `app/utils/subnet-routes.ts` 和设置页面。
- **机制 / Findings**：多台独立网关需在线、宣告并获批相同前缀；一台电脑宣告多个网段不构成设备冗余。HA 探测默认间隔 10s／超时 5s，稳定控制会话下默认探测检测窗口约 15s，之后还需客户端收到路由更新；新会话可能延后探测判断，不承诺所有故障 15s 内恢复。间隔为 0 关闭主动探测，但节点离线仍会参与路由重选。
- **边界 / Limits**：探测通过控制通道请求回调，不检查 LAN 服务器、转发能力或每个客户端的数据通路。只拔内网链路但仍可响应 Headscale 时，可能不会切换。面板列表需刷新；配置候选数不等于健康备机数。`via` 可能限制客户端可用的网关范围。已有 TCP／SSH 会话不保证在网关切换后保持。
- **待取证 / Next**：比较断开前后 `headscale nodes list-routes` 的 Available／Approved／Serving (Primary) 和 `headscale nodes list`；同时刷新面板。主用未变则检查同前缀审批、在线／探测和生效配置；主用已变则检查备用网关到目标的连通、IP 转发、SNAT／回程及客户端／策略。验证重新建立的实际业务连接，不能只凭 ping 失败或旧会话断开认定切换失败。
- **范围 / Scope**：仅源码核对与会话记录；未读取生产配置、未连接生产服务、未修改应用、未提交本次记录或创建发行。未执行现场故障复现，具体根因仍待实时输出确认。
- **本地检查 / Local checks**：会话文件格式与 diff 检查通过；main 325 项、stable 307 项单元测试通过。这些检查不证明生产主备已恢复。
- **English**：Verified upstream HA election and health-probe behavior. The reported failure is not yet reproduced; distinguish missing redundancy, an undetected LAN failure, no primary transition and forwarding failure after transition using live route listings.

## 2026-11-22：会话目录、文档归并和提交工具

- **任务 / Scope**：建立 `session/` 统一入口，移动两份交接手册，集中保存后续优化记录，清理重复／失效文档并提交 GitHub。
- **实现 / Changes**：`session/README.md` 保存简短状态、文档用途及任务入口；本文件追加历史。维护手册继续保留中英两种语言。
- **清理 / Cleanup**：将旧 fork 发布说明和汉化审计方法归入手册；删除过时初次汉化进度。开发线重复的 ACL、用户、SSH 指南合并到对应正式功能页，更新导航和引用。稳定线的旧首次验收 JSON 由历史发行与真实 CI 链接代替，不再作为当前验收记录。
- **本地工具 / Tooling**：配置用户目录下的 Node 24.11.1、pnpm 10.4.0 和 gh；提交保留格式化／lint 钩子。系统 Node 20 不被强制替换，项目命令使用配套工具链。
- **本地资料 / Local material**：原有 CHANGELOG 中关于本地 Headscale／Dex 部署指南的记录属于 `ydzw/` 私有资料，不作为已发布功能说明；该信息保留在此。Git 和 Docker 构建上下文均排除 `ydzw/`。
- **验证 / Validation**：本地 main 325 项、stable 307 项单元测试通过，两条分支的翻译检查及文档构建通过。stable 完整汉化范围检查通过。本机无 Docker，集成和容器检查由本次源码提交对应的 GitHub CI 执行；查看该提交的 Checks 获取最终结果。
- **提交 / Source**：通过本记录的 Git 历史定位整理提交：`git log -3 --oneline -- session/HISTORY.md`。提交只更新维护分支，不创建新版本。
- **生产 / Production**：未操作生产服务，未改动已发行的 `v0.8.4` 镜像与附件。
- **下一步 / Next**：功能、上游版本或发行状态变化后，先更新本目录的状态与记录，再结束会话。

## 2026-11-22：完整维护手册

- `main` 提交：`0eaadb54e8288cb04dbd70b5640d1618d51802f6`；`stable` 提交：`eab8ad944b1f7ed58cec3d445439329a74ef1df0`。
- 增加两份中英文完整手册和 README／AGENTS 阅读入口，记录版本、架构差异、汉化、测试、构建、发布和恢复方法。
- 本地单元测试：main 325 项、stable 307 项通过；翻译与文档构建通过。
- main：[Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/45021102810)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/45021102798)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/45021102797) 均成功。
- stable：[Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/45021131335)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/45021131329)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/45021131342) 均成功。
- English: added bilingual maintenance manuals and verified both maintenance branches. Documentation changes were not republished into locked release assets.

## 2026-11-22：正式发行 v0.8.4-zh

- [Release](https://github.com/laity-cqf/headplane-zh-cn/releases/tag/v0.8.4-zh)，[完整发行验收](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/45014011501) 成功。
- 发行源码 `28b94da361b005b1d8bca7d42ac0f3c1f4192a07`；真实上游基础 `0.8.2`／`05e3ee33f6d3b347013654c69186791347be8bd9`。
- 镜像 `ghcr.io/laity-cqf/headplane-zh-cn:v0.8.4`；摘要 `sha256:9cee931c497ca816e731eb36491c2efee90baa5a1bfe5e5cefdc20dc01a21533`；amd64／arm64。
- 加入 Headscale 0.29 节点能力、随机端口、应用 Grants、网络／SSH 测试和草稿校验、SSH check／环境变量转发、手动认证审批及服务器生命周期／HA／客户端设置。
- 双语说明和文档快照已附发行页，Release 不可变，匿名拉取及真实 Headscale 运行验收通过。SSH 环境转发要求 Headscale 0.29.7+ 和目标 Tailscale 1.104.4+。
- English: published the final dual-architecture image with bilingual Headscale 0.29 controls and full release acceptance. Publication does not establish the current production deployment version.

## 历史基线

- `v0.8.3-zh`：JSON／HuJSON 的 ACL、Grants、混合写法及子网网关列表；上游基础仍为 0.8.2。
- `v0.8.2-zh`：原发布线完整中英汉化。最初验收记录包含已退役调试镜像和旧工作流名称，仅作为历史证据；当前以五个工作流和精确提交验收为准。
- 账号由 `CM-Chenqf` 改为 `laity-cqf`；新链接／镜像使用新命名空间，旧不可变附件中的来源和校验和保留。
- 网络直连排查由用户暂时搁置，不自动作为当前开发任务。DERP 路径本身不能证明 UDP 被禁，不承诺面板升级会修复打洞。

## 新记录模板

```text
日期／任务：
目标分支与实际变更：
相关文件／源码提交／PR：
验证命令、结果、CI；未执行项及原因：
发行状态：未发布／处理中／已发布；标签和摘要：
生产状态：未操作／实际授权执行范围：
未解决项与下一步：
```
