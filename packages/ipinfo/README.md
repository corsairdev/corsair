# @corsair-dev/ipinfo

IPinfo API plugin for Corsair for IP geolocation, ASN intelligence, batch enrichment, hosted domains, IP ranges, residential proxy detection, and token quota lookups.

## Install

```bash
pnpm add @corsair-dev/ipinfo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getQuota` | `ipinfo.api.account.getQuota` | `read` | Check daily and monthly API request counts, quota limits, remaining requests, and enabled plan features for the configured token |
| `asn.get` | `ipinfo.api.asn.get` | `read` | Retrieve Autonomous System details including organization, RIR registry, IPv4 and IPv6 prefixes, peers, upstreams, and downstreams |
| `domains.getRanges` | `ipinfo.api.domains.getRanges` | `read` | List all IPv4 and IPv6 CIDR ranges assigned to or operated by a company domain |
| `domains.listHosted` | `ipinfo.api.domains.listHosted` | `read` | List domain names hosted on an IP address (reverse IP lookup) with zero-based pagination |
| `ip.batch` | `ipinfo.api.ip.batch` | `read` | Enrich between 1 and 1,000 IP addresses or IPinfo URL patterns in a single batch request across lookup, lite, or legacy tiers |
| `ip.getResidentialProxy` | `ipinfo.api.ip.getResidentialProxy` | `read` | Check whether an IP address is part of a residential, mobile, or datacenter proxy pool with service name and 7-day activity percentage |
| `ip.lookup` | `ipinfo.api.ip.lookup` | `read` | Look up geolocation, hostname, ASN, and plan-enabled metadata for an IPv4/IPv6 address or the caller IP on ipinfo.io |
| `ip.lookupCore` | `ipinfo.api.ip.lookupCore` | `read` | Look up enriched geolocation, ASN, mobile carrier, anonymity, and place data on api.ipinfo.io (Core, Plus, or Max plans) |
| `ip.lookupLite` | `ipinfo.api.ip.lookupLite` | `read` | Look up country, continent, and ASN data for an IP address or the caller IP using the free unlimited IPinfo Lite API |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ipinfo

## License

Apache-2.0
