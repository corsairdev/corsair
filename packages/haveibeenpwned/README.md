# @corsair-dev/haveibeenpwned

Check your subscription, review the public breach catalogue and look up an authorized account with Have I Been Pwned.

## Install

```bash
pnpm add @corsair-dev/haveibeenpwned
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.breaches` | `haveibeenpwned.api.accounts.breaches` | `read` | Get all breaches for an account |
| `accounts.pastes` | `haveibeenpwned.api.accounts.pastes` | `read` | Get all pastes for an account |
| `breaches.get` | `haveibeenpwned.api.breaches.get` | `read` | Get a single breach by name |
| `breaches.latest` | `haveibeenpwned.api.breaches.latest` | `read` | Get the most recently added breach |
| `breaches.list` | `haveibeenpwned.api.breaches.list` | `read` | Get all breaches in the system |
| `dataClasses.descriptions` | `haveibeenpwned.api.dataClasses.descriptions` | `read` | Get all data classes with descriptions |
| `dataClasses.list` | `haveibeenpwned.api.dataClasses.list` | `read` | Get all data classes in the system |
| `domains.list` | `haveibeenpwned.api.domains.list` | `read` | Get all subscribed domains for API key |
| `subscription.status` | `haveibeenpwned.api.subscription.status` | `read` | Get current subscription status |

## Auth

Subscription key from Have I Been Pwned → API Key.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/haveibeenpwned

## License

Apache-2.0
