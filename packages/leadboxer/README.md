# @corsair-dev/leadboxer

List LeadBoxer datasets and enrich organizations, IP addresses and professional contacts.

## Install

```bash
pnpm add @corsair-dev/leadboxer
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `companies.byDomain` | `leadboxer.api.companies.byDomain` | `read` | Look up a bare domain for 10 credits per call. |
| `companies.byIp` | `leadboxer.api.companies.byIp` | `read` | Look up an IPv4 or IPv6 address for up to 20 credits. |
| `contacts.byEmail` | `leadboxer.api.contacts.byEmail` | `read` | Get a professional profile for 50 credits per match. Unmatched addresses return HTTP 404 at no charge. |
| `datasets.list` | `leadboxer.api.datasets.list` | `read` | List all datasets for this account, oldest first, without spending credits. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/leadboxer

## License

Apache-2.0
