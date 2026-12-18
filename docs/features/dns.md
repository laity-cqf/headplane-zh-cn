# DNS on the 0.8 release line

The web interface uses Simplified Chinese. The DNS page includes the tailnet base domain, nameservers, split DNS, DNS records, search domains and Magic DNS. Existing values and configuration keys are not translated.

## Requirements

Reading requires a readable Headscale configuration and the original network-read permission. Changes require a writable configuration and network-write permission. Keep the [Docker](/install/docker#network-management) or [native integration](/install/native-mode#network-management) configuration for this release line. A read-only or restricted page remains non-editable.

## Names and records

Renaming the tailnet can interrupt existing device access. A nameserver accepts an IPv4 or IPv6 address; split DNS additionally uses the configured domain suffix. Duplicate nameserver and record notices follow the interface language without discarding an open form. DNS records keep the original A/AAAA types and IP values; use a valid address for the selected type. External record files still follow the original mounted paths and restart behavior.

## Search domains and Magic DNS

The tailnet domain appears first when Magic DNS is enabled. Use the up/down controls to change nameserver priority within its global or split-DNS group, or to reorder search domains. Changes persist to the mounted Headscale YAML and use the existing integration hook. Read-only accounts cannot reorder entries. Stale entries and boundary moves are rejected; refresh and try again.

## Applying changes

Changes use the existing Headscale configuration and integration hooks. The 0.8 release line does not gain main's newer restart workflow or DNS validation rules. Check the Headscale service after making changes. English and Chinese send the same action IDs, domain names, IP addresses and record types.
