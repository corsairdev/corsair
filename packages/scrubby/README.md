# @corsair-dev/scrubby

Validate an email, submit quick or deep verification batches, and check results by batch identifier.

## Install

```bash
pnpm add @corsair-dev/scrubby
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `batches.getResults` | `scrubby.api.batches.getResults` | `read` | Check results for a batch using its `identifier`. Poll every 30-60 seconds. When `status` is `completed`, all results are final, so stop polling. |
| `batches.submit` | `scrubby.api.batches.submit` | `destructive` | Send a list of emails. The API queues them and returns an `identifier`. Next: save the `identifier`, wait `retry_after_seconds`, then call POST /fetch_bulk_results. |
| `deepBatches.getResults` | `scrubby.api.deepBatches.getResults` | `read` | Poll for results using the `identifier` from step 1. Results are returned in three time windows: `results_24` (24 hrs), `results_48` (48 hrs), and `results_72` (72 hrs). When `status` is `completed`, all windows are final, so stop polling. |
| `deepBatches.submit` | `scrubby.api.deepBatches.submit` | `destructive` | Submit a list of emails for deep verification. More thorough than quick bulk. Next: save the `identifier`, wait `retry_after_seconds` (up to 86400s), then call POST /fetch_bulk_results/deep to poll for results. |
| `emails.validate` | `scrubby.api.emails.validate` | `destructive` | Send one email, get the result back immediately. No polling. Server timeout is 100 seconds. If it times out, you get a 408, and the credit is deducted. within 24 hours of the initial request, resending the same request is free and returns the same verification. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/scrubby

## License

Apache-2.0
