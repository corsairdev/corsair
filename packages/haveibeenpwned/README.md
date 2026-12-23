# @corsair-dev/haveibeenpwned

Look up authorized accounts, review breaches and verify or remove monitored domains with Have I Been Pwned.

## Install

```bash
pnpm add @corsair-dev/haveibeenpwned
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.listBreaches` | `haveibeenpwned.api.accounts.listBreaches` | `read` | Find breaches affecting an email address. Available on Core, Pro and High RPM subscriptions. |
| `accounts.listPastes` | `haveibeenpwned.api.accounts.listPastes` | `read` | List pastes containing an email address. Available on Core, Pro, and High RPM subscriptions. |
| `accounts.searchRange` | `haveibeenpwned.api.accounts.searchRange` | `read` | Look up breaches using the first six characters of an account hash. Available on Pro and High RPM subscriptions. |
| `breaches.get` | `haveibeenpwned.api.breaches.get` | `read` | Returns the full breach model for a single breach identified by its stable Name value. |
| `breaches.getLatest` | `haveibeenpwned.api.breaches.getLatest` | `read` | Returns the most recently added breach based on AddedDate. |
| `breaches.list` | `haveibeenpwned.api.breaches.list` | `read` | Returns the full breach catalogue. |
| `dataClasses.list` | `haveibeenpwned.api.dataClasses.list` | `read` | Returns the names of data classes seen across breaches in the system. |
| `dataClasses.listDescriptions` | `haveibeenpwned.api.dataClasses.listDescriptions` | `read` | Returns the data classes seen across breaches in the system, including a description and two Iconify identifiers for each class. |
| `domains.generateDnsToken` | `haveibeenpwned.api.domains.generateDnsToken` | `read` | Generate a DNS verification token for a domain |
| `domains.generateMetaTag` | `haveibeenpwned.api.domains.generateMetaTag` | `read` | Generate a home page verification meta tag |
| `domains.list` | `haveibeenpwned.api.domains.list` | `read` | List the domains monitored by this subscription. Available on Core and Pro subscriptions. |
| `domains.listBreaches` | `haveibeenpwned.api.domains.listBreaches` | `read` | Find breached accounts on a verified domain. Available on Core and Pro subscriptions. |
| `domains.remove` | `haveibeenpwned.api.domains.remove` | `destructive` | Stop monitoring a domain. |
| `domains.sendEmail` | `haveibeenpwned.api.domains.sendEmail` | `destructive` | Send a domain verification email to an approved mailbox. Available on Pro subscriptions. |
| `domains.verifyDns` | `haveibeenpwned.api.domains.verifyDns` | `write` | Verify domain control using the published DNS record. Available on Pro subscriptions. |
| `domains.verifyMeta` | `haveibeenpwned.api.domains.verifyMeta` | `write` | Checks the public HTTPS home page for a matching tag in its HTML head. |
| `exposures.byEmail` | `haveibeenpwned.api.exposures.byEmail` | `read` | Get all stealer log domains for an email address on a verified domain with an eligible subscription. |
| `exposures.byEmailDomain` | `haveibeenpwned.api.exposures.byEmailDomain` | `read` | Get all stealer log email aliases for an email domain on a verified domain with an eligible subscription. |
| `exposures.byWebsiteDomain` | `haveibeenpwned.api.exposures.byWebsiteDomain` | `read` | Get all stealer log email addresses for a website domain on a verified domain with an eligible subscription. |
| `subscription.getStatus` | `haveibeenpwned.api.subscription.getStatus` | `read` | Check the current subscription and its usage limits. Available on Core, Pro, and High RPM subscriptions. |

## Auth

Subscription key from Have I Been Pwned → API Key.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/haveibeenpwned

## License

Apache-2.0
