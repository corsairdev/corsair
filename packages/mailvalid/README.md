# @corsair-dev/mailvalid

Verify email addresses with MailValid, run bulk jobs and receive signed job notifications.

## Install

```bash
pnpm add @corsair-dev/mailvalid
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.credits` | `mailvalid.api.account.credits` | `read` | Read remaining and lifetime credits for free. |
| `emails.verify` | `mailvalid.api.emails.verify` | `read` | Verify one address for up to one credit. Unknown results cost nothing. |
| `jobs.cancel` | `mailvalid.api.jobs.cancel` | `destructive` | Stop an unfinished job. Completed checks stay billed and unused reservations are released. Requires approval in the default cautious mode. |
| `jobs.get` | `mailvalid.api.jobs.get` | `read` | Poll a job and page through results. Set limit up to 1,000 and increase offset until the page is empty. |
| `jobs.list` | `mailvalid.api.jobs.list` | `read` | Page through jobs and their credit usage. Follow has_more to the next page. |
| `jobs.submit` | `mailvalid.api.jobs.submit` | `destructive` | Submit a job and reserve one credit per unique address. Requires approval in the default cautious mode. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mailvalid

## License

Apache-2.0
