# @corsair-dev/haveibeenpwned

Look up authorized accounts, review breaches and verify or remove monitored domains with Have I Been Pwned.

## Install

```bash
pnpm add @corsair-dev/haveibeenpwned
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.breaches` | `haveibeenpwned.api.accounts.breaches` | `read` | Get all breaches for an account |
| `accounts.pastes` | `haveibeenpwned.api.accounts.pastes` | `read` | Get all pastes for an account |
| `accounts.range` | `haveibeenpwned.api.accounts.range` | `read` | Get all breached account hashes for a range |
| `breaches.get` | `haveibeenpwned.api.breaches.get` | `read` | Get a single breach by name |
| `breaches.latest` | `haveibeenpwned.api.breaches.latest` | `read` | Get the most recently added breach |
| `breaches.list` | `haveibeenpwned.api.breaches.list` | `read` | Get all breaches in the system |
| `dataClasses.descriptions` | `haveibeenpwned.api.dataClasses.descriptions` | `read` | Get all data classes with descriptions |
| `dataClasses.list` | `haveibeenpwned.api.dataClasses.list` | `read` | Get all data classes in the system |
| `domains.breaches` | `haveibeenpwned.api.domains.breaches` | `read` | List breaches for addresses in a verified domain |
| `domains.list` | `haveibeenpwned.api.domains.list` | `read` | Get all subscribed domains for API key |
| `domains.remove` | `haveibeenpwned.api.domains.remove` | `destructive` | Stop monitoring a domain |
| `domains.sendEmail` | `haveibeenpwned.api.domains.sendEmail` | `destructive` | Send a domain verification approval email |
| `domains.verifyDns` | `haveibeenpwned.api.domains.verifyDns` | `write` | Verify a DNS token for a domain |
| `domains.verifyMeta` | `haveibeenpwned.api.domains.verifyMeta` | `write` | Verify a home page meta tag |
| `subscription.status` | `haveibeenpwned.api.subscription.status` | `read` | Get current subscription status |

## Auth

Subscription key from Have I Been Pwned → API Key.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/haveibeenpwned

## License

Apache-2.0
