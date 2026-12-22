# @corsair-dev/haveibeenpwned

Look up authorized accounts, review breaches and verify or remove monitored domains with Have I Been Pwned.

## Install

```bash
pnpm add @corsair-dev/haveibeenpwned
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.listBreaches` | `haveibeenpwned.api.accounts.listBreaches` | `read` | Get all breaches for an account |
| `accounts.listPastes` | `haveibeenpwned.api.accounts.listPastes` | `read` | Get all pastes for an account |
| `accounts.searchRange` | `haveibeenpwned.api.accounts.searchRange` | `read` | Get all breached account hashes for a range |
| `breaches.get` | `haveibeenpwned.api.breaches.get` | `read` | Get a single breach by name |
| `breaches.getLatest` | `haveibeenpwned.api.breaches.getLatest` | `read` | Get the most recently added breach |
| `breaches.list` | `haveibeenpwned.api.breaches.list` | `read` | Get all breaches in the system |
| `dataClasses.list` | `haveibeenpwned.api.dataClasses.list` | `read` | Get all data classes in the system |
| `dataClasses.listDescriptions` | `haveibeenpwned.api.dataClasses.listDescriptions` | `read` | Get all data classes with descriptions |
| `domains.list` | `haveibeenpwned.api.domains.list` | `read` | Get all subscribed domains for API key |
| `domains.listBreaches` | `haveibeenpwned.api.domains.listBreaches` | `read` | List breaches for addresses in a verified domain |
| `domains.remove` | `haveibeenpwned.api.domains.remove` | `destructive` | Stop monitoring a domain |
| `domains.sendEmail` | `haveibeenpwned.api.domains.sendEmail` | `destructive` | Send a domain verification approval email |
| `domains.verifyDns` | `haveibeenpwned.api.domains.verifyDns` | `destructive` | Verify a DNS token for a domain |
| `domains.verifyMeta` | `haveibeenpwned.api.domains.verifyMeta` | `destructive` | Verify a home page meta tag |
| `subscription.getStatus` | `haveibeenpwned.api.subscription.getStatus` | `read` | Get current subscription status |

## Auth

Subscription key from Have I Been Pwned → API Key.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/haveibeenpwned

## License

Apache-2.0
