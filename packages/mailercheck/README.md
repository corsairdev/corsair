# @corsair-dev/mailercheck

Verify individual emails and manage MailerCheck lists, credits and paginated results.

## Install

```bash
pnpm add @corsair-dev/mailercheck
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `mailercheck.api.account.get` | `read` | Read account details |
| `account.getCredits` | `mailercheck.api.account.getCredits` | `read` | Read the remaining credit balance |
| `account.getUser` | `mailercheck.api.account.getUser` | `read` | Read the user associated with the token |
| `email.getResult` | `mailercheck.api.email.getResult` | `read` | Poll a queued verification |
| `email.submit` | `mailercheck.api.email.submit` | `read` | Queue one verification using a credit |
| `email.verify` | `mailercheck.api.email.verify` | `read` | Verify one address using a credit |
| `lists.create` | `mailercheck.api.lists.create` | `write` | Create a list from email addresses without starting verification |
| `lists.delete` | `mailercheck.api.lists.delete` | `destructive` | Permanently delete a list |
| `lists.get` | `mailercheck.api.lists.get` | `read` | Get list details and verification statistics |
| `lists.getResults` | `mailercheck.api.lists.getResults` | `read` | Page through results with an optional verification filter |
| `lists.list` | `mailercheck.api.lists.list` | `read` | Page through account lists |
| `lists.upload` | `mailercheck.api.lists.upload` | `write` | Upload a CSV or TXT list without starting verification |
| `lists.verify` | `mailercheck.api.lists.verify` | `destructive` | Start bulk verification and spend credits for the list |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mailercheck

## License

Apache-2.0
