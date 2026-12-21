# @corsair-dev/vonage

Read a Vonage account balance, search and rent numbers, configure SMS routing and send text messages.

## Install

```bash
pnpm add @corsair-dev/vonage
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.balance` | `vonage.api.account.balance` | `read` | Read the current balance and auto-reload setting. |
| `account.update` | `vonage.api.account.update` | `destructive` | Replace the inbound and receipt callback URLs. |
| `numbers.buy` | `vonage.api.numbers.buy` | `destructive` | Rent a number. Recurring charges apply. |
| `numbers.cancel` | `vonage.api.numbers.cancel` | `destructive` | Release a rented number. |
| `numbers.list` | `vonage.api.numbers.list` | `read` | List numbers owned by the account. |
| `numbers.search` | `vonage.api.numbers.search` | `read` | Find available numbers by country, type or pattern. |
| `numbers.update` | `vonage.api.numbers.update` | `destructive` | Change inbound routing for a number. |
| `sms.send` | `vonage.api.sms.send` | `destructive` | Send a text or Unicode SMS. Inspect the status of every part. |

## Auth

Copy the API key and secret from the Vonage dashboard.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/vonage

## License

Apache-2.0
