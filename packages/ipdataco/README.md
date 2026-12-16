# @corsair-dev/ipdataco

IPdata.co plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/ipdataco
```

## Authentication and privacy

Keyed operations use an IPdata.co API key, sent only in the documented `api-key` query parameter. Configure the key in Corsair's account credentials or the plugin's `key` option. `free.lookup` calls the separate `ipdata.free` host without credentials. Errors retain safe HTTP status and `Retry-After` metadata, but never include request bodies, API keys, IP paths, provider error bodies or echoed messages. Event payloads are empty; queried IPs and lookup responses are never logged.

## Operations

| Operation | Method and route | Access and response notes |
| --- | --- | --- |
| `ip.lookup` | `GET /v1/{ip}/` | Keyed API. Optional `fields` selects documented response fields. `region: 'eu'` uses the documented EU host. Available fields depend on the plan. |
| `asn.lookup` | `GET /v1/{asn}/` | Keyed advanced ASN API. Use `AS` followed by the ASN digits. Paid-plan access is required per the status-code guide. EU host selection is supported. |
| `free.lookup` | `GET https://ipdata.free/{ip?}` | No key. Compact schema (`ip`, `country`, `asn`, `org`, plus optional city fields); omitting `ip` looks up the caller's address. |

## Provider contract notes

- The provider's OpenAPI response schemas are empty objects, so the keyed response schemas follow IPdata.co's published response-field tables and samples. Two samples disagree with their field descriptions: keyed `count` is numeric in the geolocation table but string-valued in the bulk sample, and advanced ASN `num_ips` is described as numeric but string-valued in its sample. Both schemas accept the two documented types.
- IPdata.co's Quick Start calls use unversioned paths such as `/{ip}`, while its official API Reference OpenAPI describes `/v1/{ip}/` and `/v1/{asn}/`. The keyed operations follow the explicit OpenAPI routes. The documented EU endpoint is supported as a host choice, although the OpenAPI server list only lists the global host.
- The `ipdata.free` host is a separate keyless product, not the keyed API's full response schema. Its docs state 1,000 city-level lookups per day per calling address, then unlimited country and ASN data; the compact fields may be absent after the city-level allowance or when unknown. It resets after 24 hours and documents `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset` and `X-Quota-Status` response headers. Corsair currently returns the JSON body rather than those headers, and tenants sharing one Corsair egress address share the city-level quota. Commercial use requires attribution. No separate `/lite` route is documented, so none is guessed.
- Current pricing lists Startup at 50,000 requests/day, Business at 100,000/day, and Enterprise as custom; company data and OSINT blocklists start at Startup, while VPN detection, reputation scores, commercial blocklists and Extended ASN API start at Business. The API status guide says ASN data is available on paid plans, which is less specific than pricing. Older docs conflict on free API-key quota (1,500/day in the FAQ and 20,000/day in a status-code entry); the plugin does not enforce those legacy keyed-tier numbers. The current agent guide lists 10/50/100 requests per second for Free/Startup/Business. Consult current pricing and feature entitlements before use.
- The provider documents quota and paid-feature restrictions as HTTP 403. Its API Reference does not specify a 429 retry policy. The client preserves `Retry-After` if the server sends it but does not retry automatically.
- Bulk lookup is excluded: the guide documents `POST /bulk` with a raw JSON array of IPs (up to 100, each counted against quota), while the API Reference OpenAPI documents `POST /v1/bulk` with a `{ resources }` body that may contain IPs or ASNs. The conflicting route and body are not combined or guessed.
- Field-specific subresource routes are not exposed because `ip.lookup` already supports the documented `fields` selector and validates the same response-field contracts. JSONP, the CLI's file-based batch processing, and webhook support are out of scope.

## Official references

- [Documentation index](https://docs.ipdata.co/llms.txt)
- [API Reference / OpenAPI index](https://docs.ipdata.co/reference/)
- [Authentication](https://docs.ipdata.co/reference/authentication)
- [Quick Start](https://docs.ipdata.co/docs/getting-started.md)
- [IP geolocation fields](https://docs.ipdata.co/docs/geolocation.md)
- [All response fields](https://docs.ipdata.co/docs/all-response-fields.md)
- [Field filtering](https://docs.ipdata.co/docs/filtering-response-fields.md)
- [Advanced ASN API](https://docs.ipdata.co/docs/asn-api.md)
- [Bulk lookup guide](https://docs.ipdata.co/docs/bulk-lookup.md)
- [API status codes](https://docs.ipdata.co/docs/api-status-codes.md)
- [ipdata.free response and quota contract](https://ipdata.co/free)
- [Pricing and plan entitlements](https://ipdata.co/pricing)
- [IPdata guidance for agent clients](https://ipdata.co/agents)

## License

Apache-2.0
