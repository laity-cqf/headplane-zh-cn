# 0.8 发布线的 DNS {#dns-on-the-08-release-line}

DNS 页包括 Tailnet 基础域名、全局 DNS 服务器、分域 DNS、自定义记录、搜索域及 Magic DNS。切换英文与简体中文不会改变配置键和实际值。

## 前提条件 {#requirements}

有网络读取权限的账号始终可见 DNS 菜单。Headplane 无法读取 Headscale YAML 时，页面说明如何挂载文件，并将 `headscale.config_path` 设置为该文件在 **Headplane 内部**的路径。配置挂载后重启 Headplane；API 密钥不能提供本地文件的读取能力。

查看设置需要可读的 YAML；修改服务器设置需要文件可写且有网络写入权限。Headscale 的 `dns.extra_records_path` 指定的 JSON 文件单独可写时，即使主 YAML 只读也可以编辑记录。该记录文件也需挂载到 Headplane；两容器路径不同时设置 `headscale.dns_records_path`。为兼容已有部署，仍支持在可写 YAML 中编辑内联记录。

参阅 [Docker](/zh-CN/install/docker#network-management)与[原生集成](/zh-CN/install/native-mode#network-management)。

## DNS 服务器和搜索域 {#nameservers-and-search-domains}

使用上移／下移按钮调整全局 DNS 服务器、各分域服务器列表及搜索域的顺序。排序会保存到 Headscale YAML，不再只是本地拖动预览。Magic DNS 的 Tailnet 域名固定在首位，不参与排序。

排序前，服务器会比较提交时的列表与当前列表。其他标签页修改过的旧列表会被拒绝，避免覆盖新改动。同一 Headplane 进程内的 DNS 操作按顺序执行。Headscale 没有跨进程原子配置接口：不要同时从外部修改 YAML，外部编辑后重新加载 Headplane。

启用本地 DNS 覆盖时，必须至少保留一个全局服务器。系统会拒绝删除最后一个全局服务器，或在空列表上启用覆盖。如需清空全局服务器，先关闭覆盖。

## 应用更改 {#applying-changes}

YAML 修改沿用现有集成钩子。Docker 集成会重启 Headscale；没有适用的重启集成时，请手动完整重启 Headscale，SIGHUP 不会应用启动时 DNS 设置。外部 JSON 记录由 Headscale 监听文件变化，无需为修改 YAML 而重启。更改后检查服务健康状态和客户端 DNS。
