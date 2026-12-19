# 会话入口 / Session entry

## 当前状态

- **当前发行仍为 v0.8.4-zh**：误发 v0.8.10 的 Release／远端标签和五个容器清单已全部删除；latest／0.8 已恢复原 v0.8.4 摘要。清理验收 Release run 50470491912 成功，v0.8.4 及更早资产保留。修正后的 0.8.5 源码 CI 全通过，但 GitHub 永久保留旧不可变 v0.8.5-zh 标签并拒绝重建，尚未发布；已向维护者提出 v0.8.5-community 标签（显示／镜像仍 0.8.5）或暂缓发行的选项。main 开发通道，stable 暂停 publicationReady，无生产部署。以下历史状态由本条覆盖。

- **发行阻塞（2026-12-19）**：0.8.5 的 main／stable 新精确提交 Build／Translations／Docs 已全通过，但 GitHub 因旧版不可变发行占用过 `v0.8.5-zh` 而以 GH013 永久禁止重建该标签。尚未发布新 0.8.5；误发 0.8.10 Release 与远端标签已撤回，正在恢复默认镜像到 0.8.4 并清理其镜像。需维护者选择可用的新 Git 标签名；不关闭不可变保护或伪报发布成功。

- **最新指令（2026-12-19）**：维护者明确要求将误发 0.8.10 更正为 0.8.5，0.8.4 后连续编号。0.8.5 当前不存在，本次明确授权使用，旧不复用规则对本次不适用；保留原双语功能与 0.8.4 及更早资产。正在更正元数据并重新进行精确源码验收／发布，误发资产已做仓库外备份；下列 0.8.10 发行记录属于待撤回历史。无生产部署。

- 2026-12-19 最新发行：**v0.8.10-zh 已正式发布并设为 Latest**，保留原界面与中英切换。镜像 `ghcr.io/laity-cqf/headplane-zh-cn:v0.8.10`，双架构摘要 `sha256:34065f36624a5b75023772565d7e3978410ae8fbdd2c1c8ea6f191c221fd9d91`；`0.8`／`latest` 已前移。发行源码 stable `5deacefe924f1586a22923589be69cb322e0d7d7`，精确提交 Build／Translations／Docs 与 Release 50464497507 全部成功；327 单测、249 真实集成（14 适用范围跳过）、Go、Nix、双架构真实运行及匿名拉取通过。四个双语附件及校验和已核对，Release 已锁定。main 保持 development 不发布；上游自动同步与原型重构仍暂停，旧冻结记录仅为历史。v0.8.4 及更早发行保留，0.8.5～0.8.9 不可复用。未部署生产。

- 2026-12-19 发行授权：用户要求“如果全部通过了，那就发布一个新版本”。准备全新社区 v0.8.10-zh／镜像 v0.8.10，不复用撤回版本；main 保持 development、publicationReady=false，待 GitHub 全量检查后同步 stable 并按精确提交验收发行。不操作生产。

- 2026-12-19 后续功能任务：维护者选择正式上游 v0.8.3 为对比基准，保留现有 0.8.4 双语界面。main 本地已修复隐藏的 DNS／设置入口、常显客户端版本列，补 DNS 排序、外部记录权限、HuJSON 格式化、OIDC 管理链接和上游 Agent 修复；详细功能表见 ../docs/zh-CN/features/upstream-parity.md。327 单测、typecheck、lint、应用／文档／翻译、Go 测试及 Agent linux/amd64、arm64 交叉编译通过；真实 Headscale 集成因缺少容器运行时未验收。改动未提交、未推送、未发布、未操作 stable 或生产；已有 0.8.4 镜像不含本轮源码修改。以下冻结记录保留为原发行状态，本任务仅授权定向补齐，自动同步／原型重做／新发行继续暂停。

- 2026-12-19：按维护者要求，main 与 stable 的应用、测试、依赖和文档恢复为社区 v0.8.4-zh（提交 28b94da361b005b1d8bca7d42ac0f3c1f4192a07）；撤销此后的页面重构。真实上游仍为 Headplane 0.8.2，package.json 保持该版本。
- 当前保留版本为 v0.8.4-zh，镜像 ghcr.io/laity-cqf/headplane-zh-cn:v0.8.4；原多架构摘要 sha256:9cee931c497ca816e731eb36491c2efee90baa5a1bfe5e5cefdc20dc01a21533。
- v0.8.5-zh 至 v0.8.9-zh 的 GitHub Release 和远端标签已删除；v0.8.4-zh 已设为 Latest。后续 36 个容器清单及预览镜像已删除；latest／0.8 已恢复原 0.8.4 摘要，匿名验证通过。两分支 Build／Translations／Docs 已全部成功，原镜像双架构真实 Headscale 验证通过，详情见 HISTORY.md 顶部。
- 暂停新版本与上游自动同步，直到维护者明确要求恢复。不得重新引入 ui-mockups 页面重构，也不得重建或覆盖 v0.8.4 的镜像、标签和附件。
- 本机未提交改动已存入 Git stash 和仓库外备份；不重新套用失败重构的测试改动。ignored 的原型与生产资料保持本地，不上传。
- 本次不操作生产部署或数据卷。历史发布记录仅为历史，不代表仍可下载或当前版本。

## 定位

先读本页及 HISTORY.md 顶部，再按需读 MAINTENANCE.zh-CN.md 或英文版。0.8.4 的详细维护和发布流程见 ../.github/FORK_SETUP.zh-CN.md。

每次任务后更新本页和 HISTORY.md；长期规则同时更新两份维护手册。保留 LICENSE、上游来源和非官方说明。使用 package.json 所需 Node/pnpm；本机工具入口为用户 LOCALAPPDATA/headplane-tools/bin。
