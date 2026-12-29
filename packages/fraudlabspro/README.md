# @corsair-dev/fraudlabspro

FraudLabs Pro plugin for Corsair - screen orders and users for fraud, retrieve screening results, submit order, payment and user feedback, and run SMS OTP verification.

## Install

```bash
pnpm add @corsair-dev/fraudlabspro
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `orders.feedback` | `fraudlabspro.api.orders.feedback` | `write` | Update an order transaction review status to APPROVE, REJECT, REJECT_BLACKLIST, or IGNORE |
| `orders.getResult` | `fraudlabspro.api.orders.getResult` | `read` | Retrieve an existing order screening transaction result by FraudLabs Pro transaction ID or merchant order ID |
| `orders.screen` | `fraudlabspro.api.orders.screen` | `write` | Screen an order transaction for payment fraud and create a scored FraudLabs Pro transaction record |
| `payments.feedback` | `fraudlabspro.api.payments.feedback` | `write` | Report the final payment gateway status and message for an order to improve fraud scoring |
| `users.feedback` | `fraudlabspro.api.users.feedback` | `write` | Update a user screening transaction status to APPROVE, REJECT, or REJECT_BLACKLIST with a reason (Medium plan and above) |
| `users.getResult` | `fraudlabspro.api.users.getResult` | `read` | Retrieve an existing user screening transaction result by user transaction ID (Medium plan and above) |
| `users.screen` | `fraudlabspro.api.users.screen` | `write` | Screen a user account event for account takeover fraud and create a scored user transaction record (Medium plan and above) |
| `verification.getResult` | `fraudlabspro.api.verification.getResult` | `read` | Verify whether a submitted OTP matches an active SMS verification transaction |
| `verification.send` | `fraudlabspro.api.verification.send` | `destructive` | Send an SMS one-time passcode verification message to a recipient phone number and consume SMS credits |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fraudlabspro

## License

Apache-2.0
