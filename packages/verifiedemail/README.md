# @corsair-dev/verifiedemail

Check VerifiedEmail credits, verify up to ten addresses and inspect existing lists and download jobs.

## Install

```bash
pnpm add @corsair-dev/verifiedemail
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.entitlements` | `verifiedemail.api.account.entitlements` | `read` | Check standard verification credits and automatic verification allowances. |
| `downloads.get` | `verifiedemail.api.downloads.get` | `read` | Read one download and its processing status. |
| `downloads.list` | `verifiedemail.api.downloads.list` | `read` | Page through downloads with offset, a limit of 1 to 10 and sorting. |
| `emails.verify` | `verifiedemail.api.emails.verify` | `read` | Verify one address using account credits. |
| `emails.verifyBatch` | `verifiedemail.api.emails.verifyBatch` | `destructive` | Verify two to ten addresses in one request. Uses credits per address and requires approval in the default cautious mode. |
| `lists.get` | `verifiedemail.api.lists.get` | `read` | Read one list and its processing status. |
| `lists.list` | `verifiedemail.api.lists.list` | `read` | Page through lists with offset, a limit of 1 to 10 and sorting. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/verifiedemail

## License

Apache-2.0
