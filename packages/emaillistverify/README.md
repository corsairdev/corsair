# @corsair-dev/emaillistverify

Verify addresses, find contacts and manage EmailListVerify bulk jobs and recurring checks.

## Install

```bash
pnpm add @corsair-dev/emaillistverify
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getCredits` | `emaillistverify.api.account.getCredits` | `read` | Read on-demand and subscription credit balances |
| `contacts.find` | `emaillistverify.api.contacts.find` | `read` | Find candidate addresses for five credits with a name or ten for domain only |
| `domains.checkBlocklists` | `emaillistverify.api.domains.checkBlocklists` | `read` | Check sender reputation for up to ten credits |
| `domains.checkDisposable` | `emaillistverify.api.domains.checkDisposable` | `read` | Check a domain for disposable addresses for one credit |
| `email.getDetails` | `emaillistverify.api.email.getDetails` | `read` | Get deliverability and mailbox metadata for one credit |
| `email.verify` | `emaillistverify.api.email.verify` | `read` | Get a deliverability verdict for one credit |
| `jobs.create` | `emaillistverify.api.jobs.create` | `read` | Queue verification of one address for one credit |
| `jobs.get` | `emaillistverify.api.jobs.get` | `read` | Poll a single-address job for its verdict |
| `lists.delete` | `emaillistverify.api.lists.delete` | `destructive` | Permanently delete a verified list |
| `lists.download` | `emaillistverify.api.lists.download` | `read` | Download the default CSV result columns for a completed list |
| `lists.getProgress` | `emaillistverify.api.lists.getProgress` | `read` | Poll verification progress and credits charged |
| `lists.reverify` | `emaillistverify.api.lists.reverify` | `destructive` | Start Deep Scan for up to three credits per unresolved address |
| `lists.upload` | `emaillistverify.api.lists.upload` | `destructive` | Verify a CSV or TXT list for one credit per unique valid address plus up to three per Deep Scan retry |
| `schedules.delete` | `emaillistverify.api.schedules.delete` | `destructive` | Permanently remove a recurring verification schedule |
| `schedules.get` | `emaillistverify.api.schedules.get` | `read` | Get one verification schedule |
| `schedules.list` | `emaillistverify.api.schedules.list` | `read` | List recurring verification schedules without webhook URLs |
| `schedules.listRuns` | `emaillistverify.api.schedules.listRuns` | `read` | Read run history and credit charges |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

Create an EmailListVerify account. Use the customer API to set webhookUrl on a scheduled list verification. Save the numeric schedule ID and the one-time webhookSecret returned on creation, first setup or rotation. Scheduled runs consume credits. Only event, schedule and run identifiers and timestamps are retained. Inbox placement callbacks lack documented authentication and are excluded. [Provider setup](https://api.emaillistverify.com/api-doc-json). Store one subscription per Corsair account with `keys.set_webhook_id` (string) and `keys.set_webhook_secret`. For named accounts enable `multiTenancy` and `multiAccount`. Bind each receiver route to a tenant and Corsair account row ID in server configuration. Pass the original UTF-8 body to `processWebhook` with `query.tenantId`, `options.accountId` and `options.accountRequired: true`. The schedule ID is separate from the account row ID. Reject duplicate signature headers before SDK normalization. Register callbacks at `webhookHooks.schedules.completed.after`, `webhookHooks.schedules.skipped.after`, `webhookHooks.schedules.failed.after` and `webhookHooks.schedules.test.after`. The provider uses `scheduled_verification.*` for payload event types. Never log the SDK’s raw body.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/emaillistverify

## License

Apache-2.0
