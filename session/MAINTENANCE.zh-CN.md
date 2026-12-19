# 社区维护手册

## 当前维护决定（2026-12-19）

维护者已停止页面重构，将 main 与 stable 的产品代码统一恢复至 v0.8.4-zh。保持该版本，不跟进上游升级，也不准备新版本，除非维护者明确提出新要求。AGENTS.md 与本节取代历史记录中独立社区 UI、固定中文和继续重构的计划。恢复 0.8.4 原有页面、英文／简体中文界面和兼容矩阵。

社区版本为 0.8.4，上游 Headplane 为 0.8.2；不要改 package.json 伪造上游版本。发行源码为 28b94da361b005b1d8bca7d42ac0f3c1f4192a07，镜像原摘要为 sha256:9cee931c497ca816e731eb36491c2efee90baa5a1bfe5e5cefdc20dc01a21533。

本日后续授权仅限现有双语界面的功能补齐：可定向移植上游正式版缺项及已核对的独立功能，并修复配置条件隐藏入口的问题。保持 0.8.4 页面结构与现有发行物；不代表恢复原型重构、整线升级、自动同步或新版本发布。功能对比记录见 docs/zh-CN/features/upstream-parity.md；未发布源码改动不能视为已经进入 v0.8.4 镜像。

维护者进一步授权：本轮功能补齐的全部检查通过后发布一个新社区维护版 v0.8.10-zh（镜像 v0.8.10），跳过已撤回的 0.8.5～0.8.9。允许提交／推送 main、将同一变更纳入 stable、在精确 stable 提交上通过 Build／Translations／Docs 后打新标签并执行 Release；仍不部署生产、不恢复自动上游同步或原型重构。main 保持 development，只有验收 stable 才可 publicationReady=true。

## 撤回范围与保留项

本次明确授权例外：删除 v0.8.5 至 v0.8.9 对应的 Release、Git 标签、容器版本及附属清单，清理后期预览镜像，latest／0.8 恢复指向原 v0.8.4 镜像。保留 v0.8.4 及更早发行的镜像、标签和附件；不重新打包旧版，不改写提交历史。

长期仍仅保留 main、stable；main 的 channel=development 且不能发布。两分支 publicationReady=false，暂停 Upstream sync。五个工作流保留；一次性清理完成后移除临时清理入口。

## 常规操作

先读 session/README.md 和 HISTORY.md 最新条目，再检查 git status、worktree 和任务相关文件。保留未提交改动。不要提交 ydzw、ui-mockups、.workbuddy、.cache 或本机凭据。代码恢复不等于生产回滚；没有单独部署授权，不改服务和数据卷。

按 package.json 选 Node/pnpm。每次修改运行 pnpm test:unit；触及路由或服务端时运行真实 Headscale 集成测试，不能用假服务替代。没有 Go／Docker时记录未执行及原因，并核对 GitHub CI。Action 的预期失败用 ActionError。

0.8.4 的功能、部署、凭据存放、兼容矩阵、构建、翻译和发行恢复说明保留在 [.github/FORK_SETUP.zh-CN.md](../.github/FORK_SETUP.zh-CN.md)。其中未来升级／发行步骤目前暂停；只有维护者明确恢复时才使用。不得再用已经撤回的版本号发布。

## 完成记录

更新会话入口和历史，写清实际提交、检查、镜像状态与未解决项。长期决定同步英文手册。保留许可证、上游署名与非官方声明。
