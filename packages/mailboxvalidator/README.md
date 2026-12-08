# @corsair-dev/mailboxvalidator

Validate an email address and check for disposable or free email providers.

## Install

```bash
pnpm add @corsair-dev/mailboxvalidator
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `emails.checkDisposable` | `mailboxvalidator.api.emails.checkDisposable` | `read` | Check whether an address uses a disposable email provider. |
| `emails.checkFree` | `mailboxvalidator.api.emails.checkFree` | `read` | Check whether an address uses a free email provider. |
| `emails.validate` | `mailboxvalidator.api.emails.validate` | `read` | Validate the syntax, service, and risk of an email address. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mailboxvalidator

## License

Apache-2.0
