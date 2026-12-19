# 会话入口 / Session entry

## 当前状态

- 2026-12-19：按维护者要求，main 与 stable 的应用、测试、依赖和文档恢复为社区 v0.8.4-zh（提交 28b94da361b005b1d8bca7d42ac0f3c1f4192a07）；撤销此后的页面重构。真实上游仍为 Headplane 0.8.2，package.json 保持该版本。
- 当前保留版本为 v0.8.4-zh，镜像 ghcr.io/laity-cqf/headplane-zh-cn:v0.8.4；原多架构摘要 sha256:9cee931c497ca816e731eb36491c2efee90baa5a1bfe5e5cefdc20dc01a21533。
- v0.8.5-zh 至 v0.8.9-zh 的 GitHub Release 和远端标签已删除；v0.8.4-zh 已设为 Latest。后续 36 个容器清单及预览镜像已删除；latest／0.8 已恢复原 0.8.4 摘要，匿名验证通过。两分支 Build／Translations／Docs 已全部成功，原镜像双架构真实 Headscale 验证通过，详情见 HISTORY.md 顶部。
- 暂停新版本与上游自动同步，直到维护者明确要求恢复。不得重新引入 ui-mockups 页面重构，也不得重建或覆盖 v0.8.4 的镜像、标签和附件。
- 本机未提交改动已存入 Git stash 和仓库外备份；不重新套用失败重构的测试改动。ignored 的原型与生产资料保持本地，不上传。
- 本次不操作生产部署或数据卷。历史发布记录仅为历史，不代表仍可下载或当前版本。

## 定位

先读本页及 HISTORY.md 顶部，再按需读 MAINTENANCE.zh-CN.md 或英文版。0.8.4 的详细维护和发布流程见 ../.github/FORK_SETUP.zh-CN.md。

每次任务后更新本页和 HISTORY.md；长期规则同时更新两份维护手册。保留 LICENSE、上游来源和非官方说明。使用 package.json 所需 Node/pnpm；本机工具入口为用户 LOCALAPPDATA/headplane-tools/bin。
