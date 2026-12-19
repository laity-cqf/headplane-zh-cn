# 社区维护手册

## 当前维护决定（2026-12-19）

维护者最新明确授权：如果 0.8.10 也不可用，就继续向后顺延。0.8.5～0.8.10 曾用于已撤回的 GitHub 不可变发行，标签名永久保留，不能重建；本次选择未使用的 **v0.8.11-zh**（镜像 **v0.8.11**）。保留当前已验收功能、0.8.4 原界面及中英切换，真实上游基础仍为 0.8.2，定向移植 0.8.3 修复。main 保持 development／publicationReady=false；stable 仅在精确提交 Build／Translations／Docs 全通过后打标签发布，Release 还必须通过双架构真实 Headscale、匿名拉取和不可变附件验收。0.8.10 已完整撤回，旧备份仅供审计，不恢复旧标签或原型重构。保留 0.8.4 及更早发行物；不部署生产，不恢复自动上游同步。

## 撤回范围与保留项

本次明确授权例外：删除 v0.8.5 至 v0.8.9 对应的 Release、Git 标签、容器版本及附属清单，清理后期预览镜像，latest／0.8 恢复指向原 v0.8.4 镜像。保留 v0.8.4 及更早发行的镜像、标签和附件；不重新打包旧版，不改写提交历史。

长期仍仅保留 main、stable；main 的 channel=development 且不能发布。两分支 publicationReady=false，暂停 Upstream sync。五个工作流保留；一次性清理完成后移除临时清理入口。

## 常规操作

先读 session/README.md 和 HISTORY.md 最新条目，再检查 git status、worktree 和任务相关文件。保留未提交改动。不要提交 ydzw、ui-mockups、.workbuddy、.cache 或本机凭据。代码恢复不等于生产回滚；没有单独部署授权，不改服务和数据卷。

按 package.json 选 Node/pnpm。每次修改运行 pnpm test:unit；触及路由或服务端时运行真实 Headscale 集成测试，不能用假服务替代。没有 Go／Docker时记录未执行及原因，并核对 GitHub CI。Action 的预期失败用 ActionError。

0.8.4 的功能、部署、凭据存放、兼容矩阵、构建、翻译和发行恢复说明保留在 [.github/FORK_SETUP.zh-CN.md](../.github/FORK_SETUP.zh-CN.md)。其中未来升级／发行步骤目前暂停；只有维护者明确恢复时才使用。不可重建已删除的不可变发行标签；按维护者明确授权使用下一个未占用版本。

## 完成记录

更新会话入口和历史，写清实际提交、检查、镜像状态与未解决项。长期决定同步英文手册。保留许可证、上游署名与非官方声明。
