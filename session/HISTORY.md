# 维护记录 / Maintenance history

最新记录放在顶部。只记录实际完成和明确待办，使用 commit、PR 或 CI 链接定位细节，不复制代码或生产配置全文。重大记录提供英文摘要，完整维护规则见本目录手册。

Newest entries first. Record actual changes, validation, source references, release/deployment status and next steps. Do not include credentials or production configuration.

## 2026-12-19：按授权顺延并正式发布 v0.8.11-zh

- **授权与版本**：用户明确补充“如果也不可用了，就继续向后延续”。0.8.5～0.8.10 的不可变 Git 标签已退役并由 GitHub 永久保留，本次选择并成功创建下一个未使用版本 **v0.8.11-zh**（镜像 v0.8.11）；不重建旧标签、不恢复原型重构。
- **正式发行**：[v0.8.11-zh](https://github.com/laity-cqf/headplane-zh-cn/releases/tag/v0.8.11-zh) 已发布、锁定 immutable 并设为 Latest。标签固定到 stable `c49bc4aa5b3eb5096601e0b592b8f1d9e5d1cc1a`；普通正式镜像 `ghcr.io/laity-cqf/headplane-zh-cn:v0.8.11`，支持 linux/amd64、linux/arm64。
- **范围**：保留此前已验收的所有功能与原有双语界面；只修改社区发行版本、双语说明及当前维护决定。已用 git diff 确认 app／internal／runtime／tests／Dockerfile／依赖及 Nix 产品源码与先前已验收实现一致。真实上游仍为 Headplane 0.8.2，package.json 保持 0.8.2，保留定向移植的上游 0.8.3 修复。
- **精确提交验收**：main `9f9745793830a5491cba6d1ef0c37fe496fb719a` 的 [Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50471826514)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50471826469)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50471826402) 全通过；发行 stable 的 [Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50471830123)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50471830081)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50471830166) push 全通过后，才从干净 stable 用发行脚本创建并推送唯一新标签。
- **检查覆盖**：327 单测、17 仓库脚本测试、Go internal 测试、Nix flake、249 真实 Headscale 集成测试通过（14 项适用范围跳过）。两种架构均在 Headscale 0.27.0、0.27.1、0.28.0、0.29.0、0.29.1、0.29.7 检查启动、真实健康、中英登录、认证后设备页、无 YAML 时 DNS／设置／Agent 入口和无 Agent 时版本列。翻译 944 消息／120 UI 源文件／30 文档对完整通过；双语根路径及归档快照构建通过。
- **Release 完成**：[50472947579](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50472947579) 全成功，涵盖未占用版本检查、正式镜像上传、按摘要双架构复验、draft 全资产上传后发布锁定、最终双架构匿名拉取和真实运行验收。
- **摘要及附件**：新镜像摘要 `sha256:ed726b050cd2006c3154f223007df6124e18b3002c0d72a12d255fc9c8e26b9d`；v0.8.11、latest、0.8 已匿名验证为同一摘要并具备双架构。公开下载 docs-root.tar.gz、docs-archive.tar.gz、release-manifest.json、SHA256SUMS 四个附件并逐项核对 GitHub 资产摘要和 SHA256SUMS；清单源码／镜像正确，两份文档归档均有英文及中文功能对比页。本机下载使用 Node --use-system-ca 信任系统证书库，TLS 校验保持开启。
- **旧版保留与收尾**：v0.8.4 镜像仍为 `sha256:9cee931c497ca816e731eb36491c2efee90baa5a1bfe5e5cefdc20dc01a21533`，更早发行保留；v0.8.10 和 v0.8.5 镜像匿名查询均为 404。main 保持 development／publicationReady=false；自动上游同步和原型重构继续暂停。最终维护记录以 [skip ci] 提交同步 main／stable，不修改已锁定发行标签、镜像或附件。未部署生产，未改 Headscale 数据库及数据卷。
- **English**: Following the maintainer’s authorization to advance when a requested version is unavailable, published immutable community v0.8.11-zh from stable c49bc4aa5b3eb5096601e0b592b8f1d9e5d1cc1a after exact-source CI passed. All 327 unit tests, 17 automation tests, Go tests, Nix and 249 real Headscale integration tests passed, with 14 applicable skips. Release 50472947579 passed uploaded-digest and anonymous runtime acceptance on amd64/arm64. All four public assets and checksums match; aliases point to the new digest and the original 0.8.4 image is unchanged. The withdrawn 0.8.10 remains absent. No production deployment.

## 2026-12-19：授权顺延至未使用的社区 0.8.11

- **最新授权**：用户先表示“那就用 0.8.10”，随后补充“如果也不可用了，就继续向后延续”。0.8.10 曾发布为 immutable 后被完整撤回，与 0.8.5 一样由 GitHub 永久保留标签名；遵照授权选择未使用的 v0.8.11-zh／镜像 v0.8.11，不再尝试重建旧标签。
- **预检查**：远端无 v0.8.11-zh；认证 GHCR 查询 v0.8.11 返回 MANIFEST_UNKNOWN 404。保留 main 与 stable 本地干净状态，产品代码与此前已验收功能一致，仅更新发行元数据、双语文档和当前维护规则。main 仍 development，不发布；stable 最终精确提交仍需 Build／Translations／Docs push 检查，Release 再验证不可变附件、双架构真实 Headscale 与匿名拉取。
- **历史与保留**：0.8.10 继续保持已撤回，不恢复原型重构；0.8.4 及更早发行保留，不操作生产。后续只记录实际完成的 CI、标签与发行结果。
- **English**: The maintainer authorized advancing when 0.8.10 is unavailable. Since deleted immutable tags remain permanently reserved, selected unused v0.8.11-zh/image v0.8.11. Existing accepted product functionality is retained; only release identity, bilingual docs and current maintenance rules change. Exact-source CI and full release verification remain required. No production deployment.

## 2026-12-19：0.8.5 标签被 GitHub 永久保留，误发 0.8.10 已全部撤回

- **代码验收**：更正为 0.8.5 的 main `5f09c792dc5c5c101f8368c293ac1815ae67a0e6` 及 stable `82063dd237efb468457d677a2ffedcebc39a878d` 均通过精确提交 Build／Translations／Docs；stable [Build 50468963208](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50468963208)、[Translations 50468963122](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50468963122)、[Docs 50468963154](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50468963154)。应用功能不变。
- **实际阻塞**：按脚本从干净 stable 创建本地 v0.8.5-zh 后，远端以 GH013 拒绝创建该 ref（Cannot create ref due to creations being restricted）。仓库用户规则集为空，管理员账号也受限；[GitHub 官方文档](https://docs.github.com/en/code-security/supply-chain-security/understanding-your-software-supply-chain/immutable-releases) 明确：删除不可变发行及标签后，原标签名称仍不可复用。未关闭不可变保护、未绕过保护、未发布新 0.8.5。请求维护者选择只改变 Git 标签拼写为 v0.8.5-community（显示及镜像仍 0.8.5），或暂缓发行。
- **误发撤回完成**：v0.8.10-zh GitHub Release 和远端标签已删除；gh release delete --cleanup-tag 第二步因转义标签 API 路径返回 422，随后核实 Release 已删而 ref 尚存，用限定的 git push origin :refs/tags/v0.8.10-zh 成功删除 ref。不是发行成功或新标签可复用的证据。
- **容器撤回**：[一次性 Release 50470491912](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50470491912) 成功，先按原始 index 字节将 latest／0.8 恢复到 0.8.4，再定向删除误发 0.8.10 的五个 index／架构／provenance 清单；检查无共享子摘要和其他标签。匿名确认 v0.8.10 为 404，latest／0.8／v0.8.4 均为原摘要 `sha256:9cee931c497ca816e731eb36491c2efee90baa5a1bfe5e5cefdc20dc01a21533`。临时清理脚本、四项测试和工作流入口随后移除，仍仅五工作流。
- **保留与状态**：0.8.4、0.8.3、0.8.2 的发行、标签、镜像及附件保留，0.8.4 为 Latest。仓库外完整备份位于 E:/code/headplane-backups/correct-version-0810-to-085-20261219。main 保持 development；stable publicationReady 暂时关闭，等待标签命名选择。未部署生产。
- **English**: Corrected 0.8.5 source passed exact-source CI, but GitHub permanently reserves the previously immutable v0.8.5-zh tag and rejected recreation with GH013. No new 0.8.5 was published and no protection was disabled. The mistaken 0.8.10 release/ref and all five container manifests were removed; latest/0.8 point to the original preserved 0.8.4 digest. Awaiting the maintainer’s choice of an alternate Git tag spelling, with image/display version still 0.8.5. No production deployment.

## 2026-12-19：按维护者要求更正为 0.8.5

- **明确指令**：维护者指出 0.8.4 后应发布 0.8.5，而非 0.8.10。本次明确授权覆盖旧“不复用撤回版本号”的一般规则，仅使用现在不存在的 0.8.5；撤回误发 0.8.10，保留 0.8.4 及更早资产。
- **范围**：保留已验收功能和原双语界面，仅更正发行版本、文档与维护规则。Git refs／误发源码／四个发行附件／Release 元数据／容器清单已备份至仓库外 E:/code/headplane-backups/correct-version-0810-to-085-20261219。已确认 v0.8.5 远端标签及容器标签均不存在。
- **执行**：main 保持 development 不发布；stable 的现有产品功能已经通过完整验收，更新版本元数据后仍等待新精确提交 Build／Translations／Docs，再撤回误发 GitHub Release／标签，按发行脚本发布 0.8.5。仅在新版本全部匿名运行通过、别名已移动后，定向删除旧 0.8.10 的五个容器清单。未部署生产。
- **English**: The maintainer explicitly selected 0.8.5 as the next version after 0.8.4 and requested correction of the mistaken 0.8.10. This overrides the old no-reuse rule for absent 0.8.5 only. Published source, refs, assets and manifests are backed up externally; exact-source CI and full release verification remain mandatory. No production deployment.

## 2026-12-19：正式发布社区功能补齐版 v0.8.10-zh

- **授权与结果**：按用户“全部通过后发布新版本”的要求，发布新的社区维护版 [v0.8.10-zh](https://github.com/laity-cqf/headplane-zh-cn/releases/tag/v0.8.10-zh)。GitHub Release 已发布并锁定 immutable，设为 Latest；普通正式镜像为 `ghcr.io/laity-cqf/headplane-zh-cn:v0.8.10`，支持 linux/amd64、linux/arm64。没有复用已撤回的 0.8.5～0.8.9，也没有操作生产。
- **源码与功能**：发行标签指向 stable `5deacefe924f1586a22923589be69cb322e0d7d7`。保持原有双语界面；修复隐藏的 DNS／设置入口与版本列，补 DNS 排序持久化、独立记录文件权限、HuJSON 格式化、OIDC 管理链接及 Agent 0.8.3 定向修复。真实上游基础仍为 Headplane 0.8.2；package.json 保留 0.8.2，不冒充上游 0.8.10。自动上游同步和原型重构继续暂停。
- **候选验收**：main `669314dad60d054fd63f2c1aeaad3efc8d498596` 的 [Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50462407085)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50462406975)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50462406972) 通过；stable 候选 `f6cb939e076c0c368355d967f3ebe8fab1c63ea5` 的 [Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50462411244)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50462411301)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50462411234) 通过后才开启 stable publicationReady。
- **精确发行提交验收**：同一 stable 源码的 [Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50463457745)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50463457771)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50463457792) push 全成功，才从干净 stable 用发行脚本创建并推送新标签。main 保持 development／publicationReady=false。
- **验证覆盖**：327 单测、17 仓库脚本测试、Go internal 测试、249 真实 Headscale 集成测试通过（14 项适用范围跳过）；Nix flake、双语根／归档文档、翻译检查通过。首轮 Nix 因新增 jsonc-parser 的依赖摘要过旧失败，已依据实际构建结果更新到 sha256-7ZMyXikRAEQhcZL+owZM1flP6xNE8Paq2ysFHJgQhU4=，没有跳过检查。容器在六个 Headscale 版本（0.27.0、0.27.1、0.28.0、0.29.0、0.29.1、0.29.7）及 amd64／arm64 检查真实健康、中英登录、认证后设备页，并增加无 YAML 时 DNS／设置／Agent 可访问及版本列可见检查。
- **发行验收**：[Release 50464497507](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50464497507) 全成功，包括按上传摘要双架构复验、完整 draft 附件上传后发布锁定，以及最终双架构匿名拉取和真实运行验证。
- **镜像与附件**：新多架构摘要 `sha256:34065f36624a5b75023772565d7e3978410ae8fbdd2c1c8ea6f191c221fd9d91`；v0.8.10、0.8、latest 均匿名核对为此摘要。下载并核对 docs-root.tar.gz、docs-archive.tar.gz、release-manifest.json、SHA256SUMS 四个资产及全部校验和，文档快照包含中英功能对比页；清单源码和镜像均匹配。原 v0.8.4 镜像仍为 `sha256:9cee931c497ca816e731eb36491c2efee90baa5a1bfe5e5cefdc20dc01a21533`。
- **完成状态**：产品与 CI 修改已推送 main／stable，发行已经完成。最终会话记录以 [skip ci] 文档提交同步两分支，不改变已锁定标签、镜像及附件。未部署生产、未改 Headscale 数据库或数据卷。
- **English**: Published immutable community maintenance release v0.8.10-zh from stable 5deacefe924f1586a22923589be69cb322e0d7d7 after exact-source Build, Translations and Docs succeeded. All 327 unit tests, 17 automation tests, Go tests, Nix and 249 real Headscale integration tests passed, with 14 applicable skips. Both image architectures passed the full real Headscale matrix, bilingual access, feature-entrance checks and final anonymous pulls. All four downloaded release assets and checksums match; the original v0.8.4 image is unchanged. No production deployment.

## 2026-12-19：开始验收社区维护版 0.8.10

- **授权**：用户要求全部通过后发布一个新版本，选择未使用的 v0.8.10-zh／镜像 v0.8.10；不复用撤回的 0.8.5～0.8.9，不覆盖 0.8.4。只定向补齐功能，保留原双语界面，不恢复自动上游同步或部署生产。
- **候选**：main 保持 development、publicationReady=false；已加入双语发行说明，Build 工作流明确运行 Go internal 单测，DNS 页显示排序与验证操作结果。先提交并推送 main，获取真实 Headscale／容器／Nix 验收，随后更新 stable。
- **本地**：此前 327 单测、应用／文档／翻译及 Go 测试与双架构交叉编译通过；本次发布脚本 17 项通过，类型检查通过。后续以精确 stable 提交的 Build／Translations／Docs push 和 Release 实际结果为准。
- **English**: The maintainer authorized publishing one new maintenance version after all checks pass. Preparing v0.8.10-zh without reusing withdrawn versions or replacing historical assets; main remains non-publishing development. Real Headscale, container and Nix acceptance will run on GitHub before stable is accepted and tagged.

## 2026-12-19：按正式上游 0.8.3 补齐功能并恢复入口可见性

- **授权与基准**：维护者明确选择“正式版 v0.8.3 为基准，补齐功能并保留当前界面”。通过 gh 核对上游最新正式版为 v0.8.3 / 8b9b679e793c40404fe9d3604bb792fab2a2e69c，main 为 b02f2342404060d0e6819248c4d6d800a2517051。保留社区 0.8.4 页面和双语界面，package.json 的真实上游基础仍为 0.8.2，仅定向移植；不做整线升级，不恢复自动同步，不发布。
- **截图根因**：DNS、设置及设备版本信息本已有实现；菜单受 Headscale YAML 可读性判断隐藏，版本列受 Agent 启用条件隐藏。现在有权限者始终可见 DNS／设置，缺配置时展示挂载及 headscale.config_path 指引；设置里的密钥、审批、Agent 不再被无 YAML 的状态挡住。版本／系统列保持显示，未取得真实信息时为未知，并提供 Agent 设置入口；不猜测设备数据。
- **补齐**：DNS 全局／分域服务器和搜索域上移下移持久化（快照冲突检查、同进程串行写入、只读和权限限制）；外部 JSON 记录文件独立写权限；防止启用 DNS 覆盖时删除最后一个全局服务器；HuJSON 草稿格式化保留注释及未知字段、不自动保存，稳定编辑器扩展；修正尾逗号扫描误改字符串内逗号；oidc.manage_url 提供用户管理链接。Agent 补齐连续失败和自身节点密钥、首轮同步等待状态及读设备权限检查。
- **上游 0.8.3 修复**：定向移植 49570ec9 的 Agent 私有 CA 及无地址节点处理，保留系统证书根。配置/schema、Go 源码和集成 harness 同步更新；双语文档、更新日志、config.example.yaml、选定翻译指纹及维护手册已更新。完整功能表见 docs/zh-CN/features/upstream-parity.md；没有引入 main 的 UI 重做、JWT 代理登录、运行时 base_path 或最新 Tailscale 版本提示。
- **验证通过**：Node 24.11.1、pnpm 10.4.0；327 项单测（新增 20 项，含文件落盘、排序冲突、权限、外部记录及双语导航渲染）、pnpm run typecheck、lint、应用构建、VitePress 文档构建、翻译检查（944 消息／120 UI 源文件／30 文档对）、定向格式与 diff 检查。lint 仅原有 app/utils/live-data.tsx 未使用参数警告。
- **Go 验证**：下载 go.dev 列出的 Go 1.27.3 Windows 压缩包并核对 SHA256，仅存 ignored .cache/feature-parity-go。internal 全部 Go 测试通过，Agent 的 linux/amd64 与 linux/arm64 交叉编译通过，gofmt 检查通过。原上游私有 CA 测试在 Windows 原生证书池先失败；验证时通过 SSL_CERT_FILE、SSL_CERT_DIR 与 x509sslcertoverrideplatform=1 使用 Node 公共 CA 根文件后通过，生产代码未绕过 TLS 校验。Linux 实际运行仍需 CI。
- **验收限制**：已实际运行 pnpm test:integration；因为本机无 Docker／容器运行时，14 个文件报告 249 失败、14 跳过，根因为 Could not find a working container runtime strategy，不能视为真实 Headscale 验收。没有假 Headscale，没有登录后浏览器交互或生产运行验收；本次未提交、推送、创建版本、发布镜像、操作 stable 或部署生产。现有 v0.8.4 镜像不包含这些工作区修改。
- **English**: Preserved the original bilingual interface and used published upstream v0.8.3 as the selected baseline. Fixed configuration-hidden navigation and Agent-hidden version columns, added DNS ordering, separate record-file editing, comment-preserving formatting, OIDC management links and upstream Agent fixes. All 327 unit tests, types, lint, application/docs/localization checks, internal Go tests and Linux amd64/arm64 Agent cross-builds passed. Real Headscale integration was attempted but blocked by the missing container runtime. Source changes remain local and unreleased; no stable or production changes.

## 2026-12-19：回退至 0.8.4 并撤回后续版本

- **授权与范围**：维护者明确要求撤销失败的页面重构，产品代码恢复至 v0.8.4-zh，停止后续版本；本次允许删除指定的 0.8.5～0.8.9 发布资产。
- **代码**：main、stable 恢复标签 28b94da361b005b1d8bca7d42ac0f3c1f4192a07 的应用、测试、依赖、文档与五工作流。保留提交历史，另作恢复提交；main 保持 development，两分支关闭 publicationReady。
- **备份**：原有 6 项本机改动保存在 Git stash；完整 refs／stash bundle、会话原文及发布清单位于仓库外 E:/code/headplane-backups/rollback-0.8.4-20261219-141324。ignored 原型与生产目录保持原位，不上传。
- **已完成发布撤回**：删除 v0.8.5-zh 至 v0.8.9-zh 的 GitHub Releases 和远端标签；原 v0.8.4-zh 恢复为 Latest，保留其标签、附件和镜像原件；更早版本保留。Upstream sync 已暂停。
- **容器清理完成**：一次性 Release 清理运行 https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50453554283 成功，删除 36 个明确选定的后续镜像／平台／provenance 清单（含后期 preview）。匿名 manifest 核对 v0.8.5～v0.8.9 均为 404；latest、0.8 与 v0.8.4 均为原摘要，保留双架构。临时清理入口与脚本随最终记录提交移除。
- **本地验证**：307 项单测、17 项仓库脚本测试、typecheck、lint、应用构建、VitePress 文档构建通过；翻译仅复核 README 对、根 CHANGELOG 对和其 docs 软链接对的选定指纹。集成命令已尝试，但初始化因缺少 go（spawnSync go ENOENT）失败；本机也没有 Docker，真实运行由 GitHub 验收。原 Go 源码恢复发行标签原文，没有新 Go 修改；本机提交仅跳过缺少工具的 gofmt，产品原文恢复后以普通 pnpm lint 与定向文档格式检查代替自动修复钩子，避免再次改写发行原文；最终纯会话文档提交使用正常钩子。
- **提交与远端验证**：main 的首个恢复提交 d9269450760ba4abb9080f911ad4e38e134ed778 已推送。首轮 Docs／Translations 因提交格式化改动原文档、软链接及未暂存中文 README 失败；最终提交恢复原文档／软链接并补齐中文，重新运行检查。恢复源码 main 705992e80273f4f0416ee2c77a3321c4610c79d4 的 [Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50453922863)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50453922946)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50453922910) 和 stable 4d24537a6b12d2e27631a16a261fa208c28e3267 的 [Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50453923130)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50453923191)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50453923169) push 检查全部成功。原镜像 [Release verify](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50453696894) 的 amd64／arm64 匿名拉取、真实 Headscale、健康状态和中英文访问均成功。最终补记仅更新 session 两份状态文档，使用 [skip ci] 避免为纯验收记录重复容器构建；不改变已验收产品代码或发行物。
- **长期决定**：当前产品停留 0.8.4；恢复原界面和语言切换。无新指示不继续原型重构、不自动升级、不新发版本。两份手册已同步。
- **部署**：未操作生产、Headscale 数据库或数据卷。
- **English**: Restored both branches to the original community 0.8.4 product, withdrew 0.8.5–0.8.9 GitHub releases and tags, selected 0.8.4 as Latest, and suspended upstream automation. Local changes and Git objects are backed up outside the repository. All 36 selected later container artifacts were deleted and the original image aliases were verified anonymously. Local checks passed except integration startup blocked by missing Go/Docker; Both exact rollback commits passed Build, Translations and Docs push checks, including CI integration and container acceptance. The original 0.8.4 image also passed anonymous amd64/arm64 real Headscale runtime verification. No production deployment.

## 2026-12-19：提交社区前端代码至 main

- **范围**：在开发分支 `main` 提交社区定稿原型对应的前端、服务端功能、翻译、双语文档和维护规则；不创建版本标签、不发布镜像。stable 的 v0.8.9-zh 正式版保持不变。
- **纳入**：`app/` 实现、`docs/features/`、README／CHANGELOG、`AGENTS.md` 与维护手册、上游同步检查逻辑、翻译复核指纹，以及 `.gitignore`／`.dockerignore`／格式工具的仓库级排除规则。
- **排除**：所有改动的测试源码（`tests/` 和 `.github/scripts/sync-upstream.test.cjs`）以及 `session/UI-REVIEW-2026-12-18.md` 页面验收材料。`.cache/`、`.workbuddy/`、`ui-mockups/` 等本机目录均由忽略规则排除，未提交。
- **本地验证**：Node 24.11.1、pnpm 10.4.0；`pnpm test:unit` 330 项、同步脚本 6 项、`pnpm run typecheck`、`pnpm run lint`、`pnpm run build`、`pnpm i18n:check` 和 `pnpm docs:build` 均通过。Headscale 集成测试留待 GitHub Build 工作流执行。
- **提交状态**：提交并推送到 GitHub `main`。本条记录所在提交包含本次代码和项目文档；未触碰本机生产资料，未部署生产。
- **English**: Committed and pushed the prototype-based community frontend, related server behavior, localization and project documentation to the development `main` branch. Test source files and local visual-review material were excluded as requested. Unit, sync-script, type, lint, application, localization and docs checks passed; GitHub Build runs the real Headscale integration suite. No release or production deployment.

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

- **范围**：继续在 main（HEAD `9bfe3549`）和 stable worktree（HEAD `903da514`）对照 `ui-mockups/`。保留两分支服务端、权限和 `ui-mockups/` 原型；本轮未提交、推送、打标签、发布或部署。
- **修正**：复核发现并修复 3 处确定的结构差异：设备表补齐状态列并常显可用的 SSH 操作；设备注册入口从设备列表移到认证密钥页；`/ssh/:id` 纳入管理页外壳并在页面内容区显示离线/错误状态。原有注册、路由、策略和 SSH 连接服务端逻辑保留。
- **逐页视觉验证**：16 个非总览页面（设备列表/详情、用户、认证密钥、ACL、子网路由、DNS、设置及其子页、成员接入、登录、关联、SSH、异常状态）在每分支分别截取桌面/深色桌面/手机/深色手机，共 64 张；main、stable 两分支合计 128 张，无脚本错误和页面级横向溢出。总览另有上一轮 11 组场景截图。每分支另完成 39 项交互检查，覆盖 ACL 八标签、注册抽屉、DNS 对话框、空数据和只读页。
- **检查**：两分支 typecheck、lint、build 通过；main 330、stable 322 项单测通过；文档构建、翻译检查及本轮 9 个源码文件的 oxfmt 检查通过。全仓 format check 仍报告仓库范围的格式问题，未批量格式化无关文件。
- **集成限制**：两分支 `pnpm test:integration` 均在测试初始化阶段因当前环境找不到 `go` 命令退出；本机也没有 Docker/Podman 可执行文件，因此未启动真实 Headscale。登录、权限、写入及 SSH 实连尚未验收。固定数据视觉预览不替代此项验证。
- **材料与下一步**：逐页结果和限制见 [UI 对照记录](./UI-REVIEW-2026-12-18.md)，本机截图画廊为 `.cache/ui-alignment-preview/gallery.html`。等具备 Go 与容器运行时后再跑真实集成；目前不提交、不发布。
- **English**: Completed visual review of 16 non-overview pages on both branches (64 screenshots per branch) and 39 interaction checks per branch. Fixed three confirmed layout differences: machine status/SSH actions, registration placement, and the SSH app shell. Typecheck, lint, app/docs builds, unit tests, translations and scoped formatting passed. Integration could not start because Go and Docker/Podman are unavailable. No commit or release.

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
- 已确认总览的 `mx-auto max-w-6xl` 将正文限制为 1152px，而原型 `.main` 使用剩余宽度及左右 30px 内边距。该限制同时存在于发布前的 main 和 0.8.8，不能归因于稳定线移植。Logo、卡片阴影与圆角、在线统计强调色、快捷入口及健康信息也未完整还原原型。
- DNS 和设置导航由权限及 `configAvailable` 条件控制，截图本身不能确定用户服务器配置。原型的演示导航、说明条和静态样例数值不能直接作为真实业务页面验收值。用户已要求中文，语言开关移除符合该要求。
- 纠正此前“已按原型完成”的表述。已完成的功能、构建与运行测试不能证明视觉一致，之前缺少登录后总览同视口的视觉验收。

## 2026-12-18：管理界面重构正式发布 v0.8.8-zh

- 用户已明确授权提交、推送并按 0.8.7 流程正式发布 0.8.8，取代此前“暂不提交”的要求。重构已适配到 stable 的上游 Headplane 0.8.3 原生服务端和工具链。保留原型与 main 本地重构工作区，未操作生产。
- 正式源码为 `903da514205fd0c5c53360c0590301349047c314`，Git 标签 `v0.8.8-zh`。已发布并锁定 [GitHub Release](https://github.com/laity-cqf/headplane-zh-cn/releases/tag/v0.8.8-zh)，包含源码 ZIP/tar.gz 入口、双语根目录和归档文档、镜像清单及 SHA256SUMS。
- 正式镜像为 `ghcr.io/laity-cqf/headplane-zh-cn:v0.8.8`，支持 amd64 和 arm64，摘要 `sha256:f78f5e274b06fc8aa5fb1ef888b134e7eacacfca5326c2d316ac29fef19c79e1`。latest 和 0.8 已指向同一摘要。v0.8.7 和原镜像摘要保留。
- 同一源码的 [Build](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50242219437)、[Translations](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50242218297)、[Docs](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50242218654) 和 [Release](https://github.com/laity-cqf/headplane-zh-cn/actions/runs/50243726427) 全部成功。320 单测、18 项发行脚本测试、288 项集成测试通过，16 项按适用范围跳过。双架构覆盖稳定线全部七个 Headscale 版本的运行、健康、登录后访问及匿名拉取验收。发行附件已下载并独立核对校验和。
- 本次还修正了直接依赖声明及集成测试上下文、注释和请求编码。main 的发行验收工具已同步为按 interfaceLocale 检查界面语言，提交 d6622a58、9bfe3549 均已推送，9bfe3549 的完整 CI 通过。main 的应用重构和本地记录仍保留未提交状态。
- **English**　Published immutable v0.8.8-zh from stable `903da514205fd0c5c53360c0590301349047c314`. All exact-source workflows and both architectures' real Headscale and anonymous pull checks passed. Public documentation assets, checksums, image platforms and moving aliases were independently verified. No production deployment.

## 2026-12-18：交付 Linux amd64 离线测试镜像

- 根据用户选择，从 `main` 的 `83bac2dc` 加未提交工作区构建 `headplane:preview-20261218-01`，保留现有应用及原型。用户在自己的 Docker 服务器上测试，收到明确反馈后再提交代码。本次未暂存、提交、打标签、推送、修改 stable 或发布到仓库。
- 本地包位于 `.cache/preview-20261218-01/headplane-preview-20261218-01-linux-amd64.zip`，同目录下 `dist/` 提供 tar、校验文件、启动脚本及中文说明。镜像 tar 的 SHA-256 为 `b8b2e3163f7eddefbc56701b16fc6b671d7f67f46cc011d2c3d352b50eab3d46`。示例使用回环端口 13000，独立数据卷和用户指定的真实 Headscale。
- 本机没有 Docker，使用 Node 24.11.1、pnpm 10.4.0、Go 1.27.3 交叉编译和项目的 DERP 补丁，按最终镜像配置在 distroless Node.js 24 基础层上组装。330 项单测、应用构建、crane validate、镜像导出、二进制架构、脚本语法、ZIP 和文件摘要校验通过。提取的应用可在本地 Node 24 独立启动，Chrome 验证桌面及移动中文登录和预览版本标识，五个管理路由跳转、WASM 校验及静态资源加载通过。未实际执行 docker load 和容器启动，真实 Headscale 登录与业务验证待服务器测试。
- **English**　Prepared an offline Linux amd64 preview for server testing. The archive and extracted app were verified locally. Docker runtime and authenticated checks are pending. Wait for the user's test results before committing.

## 2026-12-18：优化 main 前端，管理界面固定使用简体中文

- **范围**　按用户要求保留现有页面结构、登录页双栏、配色和 `ui-mockups/` 原型文件。移除登录及管理页语言开关，Web 请求使用简体中文，保留既有语言资源和文档。设备列表仍在前端分页，提供 10、20、50、100 和全部，默认 20。恢复 Git 和 Docker 对 `.workbuddy/` 的忽略。
- **总览**　链接由 React Router 解析部署路径。健康状态来自应用布局，按网段汇总已批准子网，认证密钥与密钥页共用权限范围及版本兼容逻辑，统计失败时不显示为零。
- **策略**　子网路由页按权限获取策略，仅返回相关条目和必要的编辑数据。客户端提交单条修改，服务端检查原策略摘要，保留其他规则和 HuJSON 注释，拒绝有损编辑。访问控制页也提交摘要，保留冲突草稿。同一服务实例内串行处理策略写入。Headscale 缺少条件写入，其他实例或外部工具仍可能在检查与写入之间修改策略。旧版 ACL 表单兼容不带摘要的保存。
- **验证**　Node 24.11.1、pnpm 10.4.0。修正 Windows 下 cn 的 glob 引号。330 项单测、17 项仓库脚本测试、类型检查、lint、应用与文档构建及翻译检查通过。Chrome 使用英文浏览器首选项和旧英文偏好，1440 与 390 像素下登录页显示中文且无横向溢出，空密钥提示为中文，五个受保护路由重定向到 `/admin/login`。开发版容器检查预期英文与中文浏览器均显示中文，稳定版仍要求双语。变更文件格式检查通过，工作区另有 424 个既有 CRLF 文件，在临时副本按 LF 检查均通过，未批量修改源文件。全量集成在 Windows 执行 `build.sh` 时失败，三组路由集成测试因缺少容器运行时未能启动，未验收真实 Headscale 和登录后页面。未提交、推送或发布，未修改 stable。
- **English**　Kept the existing layout and pinned the development web UI to Simplified Chinese. Scoped subnet data by permission, protected approver edits, and corrected dashboard metrics, links and pagination. Local checks passed. Container tests and signed-in browser checks remain outstanding.

## 2026-12-18：复核完整前端重构

- **范围 / Scope**：审查 main `83bac2dc` 工作区中现有重构和 `ui-mockups/` 定稿，保持应用代码、原型和 stable 工作区原样。本次仅记录审查结果，无提交或发行。
- **发现 / Findings**：子网路由 loader 仅要求 `read_machines` 却返回完整策略。自动批准者从载入的快照提交整份策略，会覆盖其他会话的更新，并静默丢失 HuJSON 注释。总览绝对链接跳出默认 `/admin`，认证密钥统计使用管理 API 密钥数据，健康标签固定为正常。
- **原型 / Prototype**：分组侧栏、设备统计和分页、ACL 分标签、子网路由独立入口、认证密钥双标签及设置二级导航已见实现。Chrome 对照 1440px 桌面登录页，应用仍在左侧显示表单并保留右侧动画，原型为居中卡片。390px 下登录页无横向溢出，实际浅／深色值与原型配色一致。设备列表实现前端 10／25／50／100 分页，原型规定 10／20／50／100／全部。
- **验证 / Verification**：325 项单测、应用构建、文档构建、lint、格式与 diff 检查通过。Windows 的 `pretypecheck` glob 无匹配，改用 `cn build --content app` 后重新生成路由类型和运行 `tsc --noEmit` 通过。翻译检查报告 101 项，含新增／变更复核、旧例外和中文技术名。真实 Headscale 权限套件因无容器运行时在初始化失败。隔离的本机应用确认未登录访问四个管理路由时重定向登录，已登录页面和真实 Headscale 场景未验收。
- **English**：Reviewed the current main workspace against the finalized prototype. Release readiness is blocked by policy read authorization, whole-policy save conflicts, overview routes and localization. Local builds and unit tests passed. Browser verification covered signed-out routes and the login layout. No release was made.

## 2026-12-18：main 按 ui-mockups 原型重构 UI（未提交）

- **范围 / Scope**：用户要求以 `ui-mockups/` 敲定的 v2 "Slate & Indigo" 原型为准重做 UI。按用户明确选择，先完整备份再撤销 main 上原有 27 改+4 新增未提交改动（备份在 `.cache/ui-backup-20261218/`，含 `tracked.patch` 与 4 个未跟踪文件），从干净 `main HEAD`（`83bac2dc`）重做。保留全部服务端逻辑（loader/action/权限/i18n），只改 UI 层。
- **改动 / Changes**：
  - 设计系统：`app/tokens.css` 全量替换为原型配色（浅 `#f7f9fc`/`#4f46e5`、深 `#0d1220`/`#8b93ff`）；`app/tailwind.css` 圆角上调贴近原型。
  - 外壳：新增 `app/layout/sidebar.tsx`（概览/网络/访问与安全/系统分组侧栏 + 移动抽屉）；`app/layout/app.tsx` 改全宽侧栏布局并在 access 增加 authKeys；`app/layout/header.tsx` 去掉顶部 tabs、改由侧栏承载导航。
  - 路由/导航：`app/routes.ts` 新增 `/overview`、`/subnet-routes`；`app/i18n/en.ts`、`zh-CN.ts` 补总览/子网路由文案与导航键。
  - 新页：`app/routes/overview.tsx`（健康条+4统计卡+需关注+快捷入口，数据取现有 nodes/users/apiKeys API）；`app/routes/subnet-routes.tsx`（网关汇总+自动批准者，复用 `groupSubnetRoutes` 与 `parsePolicy`，路由审批仍引导到设备详情）。
  - 工具配置：`.oxfmtrc.json`、`.oxlintrc.json` 将未被跟踪的 `ui-mockups/**` 加入 ignorePatterns，避免原型 HTML 的语法/格式干扰仓库校验。
  - 结构性补齐（用户确认原型定稿后追加）：新增通用 `app/components/stat-card.tsx`；设备列表加 4 统计卡 + 前端分页（每页 10/25/50/100）；ACL 从 7 标签改为原型 8 标签（访问/授权/SSH/标签别名/高级策略/编辑文件/预览更改/预览规则），给 `rules-editor.tsx` 加 `only` 参数按分区渲染并共享同一 policy 草稿，子网路由标签移除（已独立成菜单），加 4 统计卡；设置二级导航改为原型卡片化 sticky subnav；认证密钥页加"注册设备密钥/生成预认证密钥"两标签（服务器地址、接入命令、生成入口）。设备详情/DNS/用户/SSH/登录/关联/错误页核对后确认结构已对齐原型，仅随全局 token 生效。
  - 4 处残余差异补齐（用户要求全部按原型定稿）：① 自动批准者编辑移到子网路由页（该页新增 `action = aclAction` + `clientAction = toastClientAction`，复用 `AutoApproverDialog`/`RowActions`，支持增/改/删并保存整份 policy；ACL 的标签别名标签不再显示自动批准者）；② ACL 授权规则加前端分页（10/20/50/全部，范围文本 + 上一页/下一页，`Section` 增加 `footer` 槽）；③ 认证密钥"注册设备密钥"标签加“注册设备（粘贴注册密钥）”弹窗 `dialogs/register-device.tsx`（复用 `/machines` action 的 register intent，按 `write_machines` 权限 `canRegister` 显示）；④ 设备页移除"添加/注册设备"入口并删除 `machines/dialogs/new.tsx`。
- **验证 / Verification**：`tsc --noEmit`、`pnpm run build`、`pnpm run lint`（0 error）、`oxfmt --check`、`pnpm test:unit` 38 文件 325 项全通过。真实浏览器（系统 Chrome + Playwright）截图核对登录页：浅色 accent `#4f46e5`、canvas `#f7f9fc`，深色 accent `#8b93ff`，与原型逐值一致；dev server 探测 `/admin/overview`、`/admin/subnet-routes`、`/admin/machines`、`/admin/acls` 均返回 302（未认证重定向，路由注册正确）。主布局页需认证与 Headscale，未做端到端渲染；开发服务、临时配置与截图已清理。
- **未解决 / Next**：未提交、未合并、未发布、未操作生产。新路由 `/overview`（ui_access）、`/subnet-routes`（read_machines + 新增 save/check intent）的权限需在有 Docker 时跑集成 `permissions.test.ts` 复核。
- **English**：Rebuilt main's UI from the clean HEAD against the finalized ui-mockups prototype: v2 Slate & Indigo tokens, grouped sidebar shell, full-width layout, two new pages, plus structural parity (device stats/pagination, ACL 8 tabs/stats, settings card subnav, auth-key two tabs), preserving all server logic. Typecheck, build, lint, format and 325 unit tests pass; browser screenshots confirm the tokens. No commit, release or production action.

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
