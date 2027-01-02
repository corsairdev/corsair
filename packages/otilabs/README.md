# @corsair-dev/otilabs

OTI Labs plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/otilabs
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.usage` | `otilabs.api.account.usage` | `read` | Get the lookups left on the OTI Labs key and its daily usage. Uses no lookup. |
| `domain.dns` | `otilabs.api.domain.dns` | `read` | Get a domain's A, AAAA, MX, TXT, NS, CAA and SOA records, with the network that announces each address. Uses one lookup. |
| `domain.emailSecurity` | `otilabs.api.domain.emailSecurity` | `read` | Get a domain's SPF and DMARC records, the DMARC policy that applies, and DKIM keys found on common selectors. Uses one lookup. |
| `domain.lookup` | `otilabs.api.domain.lookup` | `read` | Get a domain's WHOIS registration, DNS records, SSL certificate, subdomains and email security (SPF, DMARC, DKIM) in one call. Uses one lookup. |
| `domain.ssl` | `otilabs.api.domain.ssl` | `read` | Read the SSL/TLS certificate a domain serves on port 443: issuer, subject, validity dates, days until expiry and alternative names. Uses one lookup. |
| `domain.subdomains` | `otilabs.api.domain.subdomains` | `read` | Find a domain's subdomains and which of them resolve now, with their IP address and network. Uses one lookup. |
| `domain.whois` | `otilabs.api.domain.whois` | `read` | Get a domain's registration from RDAP or WHOIS: registrar, created, updated and expiry dates, nameservers, status, DNSSEC and the registrar's abuse contact. Uses one lookup. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/otilabs

## License

Apache-2.0
