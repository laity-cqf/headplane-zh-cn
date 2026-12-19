# DNS on the 0.8 release line

The DNS page includes the tailnet base domain, global nameservers, split DNS, records, search domains and Magic DNS. Configuration keys and values stay unchanged when switching between English and Simplified Chinese.

## Requirements

DNS stays in the navigation for accounts with network-read permission. If Headplane cannot read the Headscale YAML, the page explains how to mount it and set `headscale.config_path` to its path **inside Headplane**. Restart Headplane after configuring the mount. An API key does not provide access to this local file.

Viewing settings requires a readable YAML file. Editing server settings requires a writable file and network-write permission. A separately writable JSON file configured through Headscale's `dns.extra_records_path` can be edited even if the main YAML is read-only. Mount that records file inside Headplane too, and set `headscale.dns_records_path` if the two containers use different paths. Inline records remain editable with a writable YAML for compatibility with existing deployments.

See [Docker](/install/docker#network-management) and [native integration](/install/native-mode#network-management).

## Nameservers and search domains

Use the up/down buttons to change the order of global nameservers, each split DNS list, or search domains. The order is saved to Headscale's YAML; it is no longer a local drag preview. Magic DNS's tailnet domain stays first and cannot be reordered.

The server checks the submitted list against its current list before changing order. A stale list is rejected so it cannot overwrite a later edit from another tab. DNS actions in one Headplane process run sequentially. Headscale has no atomic cross-process configuration API: avoid editing the YAML concurrently outside Headplane, and reload Headplane after external edits.

When local DNS override is enabled, keep at least one global nameserver. Headplane refuses to remove the last one or enable the override with an empty list. Turn off the override first if you need to remove all global nameservers.

## Applying changes

YAML edits use the existing integration hooks. The Docker integration restarts Headscale. With no suitable restart integration, fully restart Headscale manually; SIGHUP does not apply startup DNS settings. External JSON records follow Headscale's file-watching behavior and do not require a YAML restart. Check service health and client DNS after a change.
