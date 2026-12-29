# @corsair-dev/tenable

Review Tenable Vulnerability Management assets, recorded findings, remediation advice, scan history, policies, networks and asset tags.

## Install

```bash
pnpm add @corsair-dev/tenable
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assets.affected` | `tenable.api.assets.affected` | `read` | List assets with finding counts |
| `assets.get` | `tenable.api.assets.get` | `read` | Read asset status |
| `assets.list` | `tenable.api.assets.list` | `read` | List assets in inventory |
| `assets.recent` | `tenable.api.assets.recent` | `read` | List recently observed assets |
| `assets.tags` | `tenable.api.assets.tags` | `read` | List tags assigned to an asset |
| `findings.assetRemediation` | `tenable.api.findings.assetRemediation` | `read` | Read recommended remediation for one asset finding |
| `findings.byAsset` | `tenable.api.findings.byAsset` | `read` | List findings for an asset |
| `findings.list` | `tenable.api.findings.list` | `read` | List recorded vulnerabilities |
| `findings.remediation` | `tenable.api.findings.remediation` | `read` | Read recommended remediation for a plugin |
| `folders.list` | `tenable.api.folders.list` | `read` | List folders |
| `networks.list` | `tenable.api.networks.list` | `read` | List networks |
| `policies.list` | `tenable.api.policies.list` | `read` | List policies |
| `scans.details` | `tenable.api.scans.details` | `read` | Read current or historical scan findings |
| `scans.history` | `tenable.api.scans.history` | `read` | List previous scan runs |
| `scans.list` | `tenable.api.scans.list` | `read` | List configured scans |
| `scans.status` | `tenable.api.scans.status` | `read` | Check latest scan status |
| `tags.categories` | `tenable.api.tags.categories` | `read` | List tags categories |
| `tags.values` | `tenable.api.tags.values` | `read` | List tags values |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/tenable

## License

Apache-2.0
