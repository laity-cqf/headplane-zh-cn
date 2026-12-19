# 会话入口 / Session entry

## 当前状态

- **最新正式版：v0.8.11-zh（2026-12-19）**。[GitHub Release](https://github.com/laity-cqf/headplane-zh-cn/releases/tag/v0.8.11-zh) 已发布、锁定并设为 Latest。镜像 `ghcr.io/laity-cqf/headplane-zh-cn:v0.8.11`，支持 linux/amd64、linux/arm64；`latest`／`0.8` 已前移。
- **摘要**：`sha256:ed726b050cd2006c3154f223007df6124e18b3002c0d72a12d255fc9c8e26b9d`。发行源码为 stable `c49bc4aa5b3eb5096601e0b592b8f1d9e5d1cc1a`；Build／Translations／Docs 精确提交 push 与 [Release 50472947579](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50472947579) 均成功。四个公开双语附件与全部校验和已核对。
- **产品与来源**：保留社区 0.8.4 原有页面和英文／简体中文切换，补齐 DNS／设置入口、客户端版本列、DNS 排序、独立记录文件权限、HuJSON 格式化、OIDC 管理链接及 Agent 修复。真实上游基础是 Headplane 0.8.2，package.json 保持 0.8.2，并定向移植 0.8.3 修复；详见 ../docs/zh-CN/features/upstream-parity.md。
- **验收**：327 单测、17 仓库脚本测试、Go、Nix 和 249 真实集成通过（14 项适用范围跳过），两个架构均通过六个 Headscale 版本的健康、中英登录和认证后功能入口检查，最终匿名拉取与运行验收成功。
- **版本决定**：维护者明确授权不可用时顺延。已撤回的不可变 Git 标签 0.8.5～0.8.10 不能重建，因此使用未占用 0.8.11。误发 0.8.10 的 Release、远端标签和五个容器清单已完整删除；0.8.5 镜像也不存在。此前命名尝试及撤回细节保留在 HISTORY.md。
- **保留与暂停**：v0.8.4 及更早发行资产保持不变；原 0.8.4 镜像摘要 `sha256:9cee931c497ca816e731eb36491c2efee90baa5a1bfe5e5cefdc20dc01a21533`。main 保持 development、不发布；只接受 stable 精确提交验收后的正式发行。自动上游同步和原型重构仍暂停，五工作流保留。
- **本机与生产**：工作区原本的改动备份、ignored 原型和生产资料保留，不重新套用失败重构测试。误发版本审计备份在 E:/code/headplane-backups/correct-version-0810-to-085-20261219；早先回退备份在 E:/code/headplane-backups/rollback-0.8.4-20261219-141324。本次未部署生产，未改 Headscale 数据库或数据卷。

## 定位

先读本页及 HISTORY.md 顶部，再按需读 MAINTENANCE.zh-CN.md 或英文版。操作流程见 ../.github/FORK_SETUP.zh-CN.md，当前授权和暂停事项以本页与维护手册为准。

每次任务后更新本页和 HISTORY.md；长期规则同步两份维护手册。保留本地改动、LICENSE、上游来源与非官方声明。按 package.json 使用 Node/pnpm；本机工具入口为用户 LOCALAPPDATA/headplane-tools/bin。不可重建 GitHub 已退役的不可变发行标签，也不可覆盖仍存在的正式镜像完整标签。
