# @corsair-dev/visualping

Manage Visualping monitors, change history, notifications, labels and saved settings.

## Install

```bash
pnpm add @corsair-dev/visualping
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `visualping.api.account.get` | `read` | Find the current account, organization and available workspaces. |
| `jobs.bulkCreate` | `visualping.api.jobs.bulkCreate` | `destructive` | Create multiple monitors with shared settings. |
| `jobs.bulkCreateFromPreset` | `visualping.api.jobs.bulkCreateFromPreset` | `destructive` | Create up to 1,000 monitors from a business preset. |
| `jobs.create` | `visualping.api.jobs.create` | `destructive` | Schedule a monitor with optional webhook notifications. |
| `jobs.createFromPreset` | `visualping.api.jobs.createFromPreset` | `destructive` | Create a business monitor from a preset. |
| `jobs.delete` | `visualping.api.jobs.delete` | `destructive` | Remove a monitor and stop future checks. |
| `jobs.get` | `visualping.api.jobs.get` | `read` | Read one monitor with its check history and change summaries. |
| `jobs.launch` | `visualping.api.jobs.launch` | `destructive` | Estimate credits or launch immediate checks with dryRun set to false. |
| `jobs.list` | `visualping.api.jobs.list` | `read` | List monitors by workspace, status, keyword or label. |
| `jobs.update` | `visualping.api.jobs.update` | `destructive` | Edit monitoring rules, pause a monitor or update notification delivery. |
| `labels.assign` | `visualping.api.labels.assign` | `write` | Add or remove labels on multiple monitors. |
| `labels.create` | `visualping.api.labels.create` | `write` | Create organization labels using temporary negative IDs. |
| `labels.delete` | `visualping.api.labels.delete` | `destructive` | Delete one organization label. |
| `labels.list` | `visualping.api.labels.list` | `read` | Find labels and optional job counts for the organization. |
| `labels.update` | `visualping.api.labels.update` | `write` | Rename or recolor existing organization labels. |
| `presets.create` | `visualping.api.presets.create` | `write` | Save reusable monitor settings. |
| `presets.delete` | `visualping.api.presets.delete` | `destructive` | Delete a saved preset. |
| `presets.list` | `visualping.api.presets.list` | `read` | List saved monitor settings for an organization. |
| `presets.toggleDefault` | `visualping.api.presets.toggleDefault` | `write` | Toggle the default preset for a workspace. |
| `reports.activity` | `visualping.api.reports.activity` | `read` | Read recent checks with comboId set to the negative workspace ID. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/visualping

## License

Apache-2.0
