# @corsair-dev/printnode

Inspect connected computers and printers, submit and cancel print jobs and track printer and scale readings.

## Install

```bash
pnpm add @corsair-dev/printnode
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.me` | `printnode.api.account.me` | `read` | Read the authenticated account and printing limits. |
| `computers.delete` | `printnode.api.computers.delete` | `destructive` | Remove one registered computer. |
| `computers.get` | `printnode.api.computers.get` | `read` | Retrieve one computer as a collection. |
| `computers.list` | `printnode.api.computers.list` | `read` | List computers. |
| `jobs.cancel` | `printnode.api.jobs.cancel` | `destructive` | Cancel a queued print job. |
| `jobs.cancelForPrinter` | `printnode.api.jobs.cancelForPrinter` | `destructive` | Cancel a queued print job for a printer. |
| `jobs.create` | `printnode.api.jobs.create` | `destructive` | Send a print job to a printer. |
| `jobs.get` | `printnode.api.jobs.get` | `read` | Retrieve one job as a collection. |
| `jobs.getForPrinter` | `printnode.api.jobs.getForPrinter` | `read` | Retrieve one job for a printer as a collection. |
| `jobs.getStates` | `printnode.api.jobs.getStates` | `read` | Read the state history of a print job. |
| `jobs.list` | `printnode.api.jobs.list` | `read` | List jobs. |
| `jobs.listForPrinter` | `printnode.api.jobs.listForPrinter` | `read` | List jobs for a printer. |
| `jobs.states` | `printnode.api.jobs.states` | `read` | Read state histories grouped by print job. |
| `printers.get` | `printnode.api.printers.get` | `read` | Retrieve one printer as a collection. |
| `printers.getForComputer` | `printnode.api.printers.getForComputer` | `read` | Retrieve one printer for a computer as a collection. |
| `printers.list` | `printnode.api.printers.list` | `read` | List printers. |
| `printers.listForComputer` | `printnode.api.printers.listForComputer` | `read` | List printers for a computer. |
| `scales.byName` | `printnode.api.scales.byName` | `read` | Read measurements by device name. |
| `scales.get` | `printnode.api.scales.get` | `read` | Read one numbered device. |
| `scales.list` | `printnode.api.scales.list` | `read` | Read all scale measurements for a computer. |
| `webhooks.delete` | `printnode.api.webhooks.delete` | `destructive` | Remove a webhook subscription. |
| `webhooks.list` | `printnode.api.webhooks.list` | `read` | List webhook subscriptions and delivery counters. |

## Auth

Store the PrintNode API key for each connected account.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/printnode

## License

Apache-2.0
