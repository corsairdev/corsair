# @corsair-dev/screenshotbase

Check Screenshotbase quota, queue website captures and retrieve hosted results.

## Install

```bash
pnpm add @corsair-dev/screenshotbase
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.quota` | `screenshotbase.api.account.quota` | `read` | Check monthly usage and remaining quota. |
| `devices.list` | `screenshotbase.api.devices.list` | `read` | Find supported device IDs and viewport sizes. |
| `jobs.createHosted` | `screenshotbase.api.jobs.createHosted` | `destructive` | Spend quota to capture a public URL asynchronously and host the result publicly. |
| `jobs.get` | `screenshotbase.api.jobs.get` | `read` | Check job status, quota and result availability. |
| `jobs.list` | `screenshotbase.api.jobs.list` | `read` | List jobs newest first. Use the last job ID as the next before cursor. |
| `jobs.result` | `screenshotbase.api.jobs.result` | `read` | Retrieve public file metadata for a completed hosted JSON capture. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/screenshotbase

## License

Apache-2.0
