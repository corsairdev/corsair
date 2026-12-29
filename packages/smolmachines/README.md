# @corsair-dev/smolmachines

Monitor Smol Machines cloud usage, machines, jobs, sessions and portable checkpoints.

## Install

```bash
pnpm add @corsair-dev/smolmachines
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `smolmachines.api.account.get` | `read` | Check the account plan, resource limits and current costs. |
| `account.plans` | `smolmachines.api.account.plans` | `read` | Compare available plans without changing the subscription. |
| `account.usage` | `smolmachines.api.account.usage` | `read` | Read resource totals for the current usage period. |
| `checkpoints.get` | `smolmachines.api.checkpoints.get` | `read` | Check one portable checkpoint without returning its download link. |
| `checkpoints.list` | `smolmachines.api.checkpoints.list` | `read` | List portable checkpoint metadata. |
| `checkpoints.restoreStatus` | `smolmachines.api.checkpoints.restoreStatus` | `read` | Check the machine assigned to a restore request. |
| `jobs.get` | `smolmachines.api.jobs.get` | `read` | Check the latest state and exit code of a job. |
| `jobs.list` | `smolmachines.api.jobs.list` | `read` | List job states on a machine. |
| `machines.checkpoints` | `smolmachines.api.machines.checkpoints` | `read` | List checkpoints for one machine. |
| `machines.deletion` | `smolmachines.api.machines.deletion` | `read` | Check whether a previous deletion has completed. |
| `machines.get` | `smolmachines.api.machines.get` | `read` | Check the status and resources of a single machine. |
| `machines.list` | `smolmachines.api.machines.list` | `read` | List machines by name or matching labels. |
| `machines.metrics` | `smolmachines.api.machines.metrics` | `read` | Read a current CPU and memory snapshot. |
| `machines.sessions` | `smolmachines.api.machines.sessions` | `read` | List session identifiers and statuses without environment data. |
| `machines.usage` | `smolmachines.api.machines.usage` | `read` | Read a machine’s metered usage and cost. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/smolmachines

## License

Apache-2.0
