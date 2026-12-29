# @corsair-dev/recruitcrm

Find open positions, create candidate records and submit job applications through Recruit CRM.

## Install

```bash
pnpm add @corsair-dev/recruitcrm
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `candidates.apply` | `recruitcrm.api.candidates.apply` | `destructive` | Move a candidate into the Applied stage for a job. This can trigger recruiting workflows. |
| `candidates.create` | `recruitcrm.api.candidates.create` | `destructive` | Create a candidate from an authorized submission. Retain the returned slug to apply. |
| `jobs.list` | `recruitcrm.api.jobs.list` | `read` | List jobs including archived and closed positions. |
| `jobs.search` | `recruitcrm.api.jobs.search` | `read` | Search by status ID and optional company name. Use 0 for closed jobs and 1 for open jobs. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/recruitcrm

## License

Apache-2.0
