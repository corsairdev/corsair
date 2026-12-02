# IPinfo.io plugin for Corsair

Use the IPinfo.io plugin to look up public IP address data through tier-aware,
runtime-validated endpoints. The package uses the documented Bearer token
header, validates every input and response with Zod, and does not persist lookup
results.

## Setup

Install `@corsair-dev/ipinfoio`, configure a tenant's IPinfo API token as the
plugin's `api_key`, and include `ipinfoio()` in your Corsair setup. A token can
also be passed with the plugin's `key` option for a single-tenant integration.
The token is sent only in `Authorization: Bearer <token>`; it is never added to
a URL or query string.

## Operations

| Corsair operation | Method and route | Access and response |
| --- | --- | --- |
| `lite.lookup` | `GET https://api.ipinfo.io/lite/{ip}` | Lite: country, continent, ASN, and documented bogon/anycast signals. Available to all IPinfo users. |
| `lite.field` | `GET https://api.ipinfo.io/lite/{ip}/{field}` | Lite: a documented field returned as plaintext. |
| `lite.batch` | `POST https://api.ipinfo.io/batch/lite` | Lite: JSON array of 1–1000 IPs; JSON object keyed by input IP. |
| `core.lookup` | `GET https://api.ipinfo.io/lookup/{ip}` | Core response contract: geolocation, ASN, and network flags. Paid Core token required. |
| `plus.lookup` | `GET https://api.ipinfo.io/lookup/{ip}` | Plus response contract: Core data plus Plus geography, carrier, privacy, and venue fields. Paid Plus token required. |
| `max.lookup` | `GET https://api.ipinfo.io/lookup/{ip}` | Max response contract: Plus data plus residential-proxy signals and full place fields. Paid Max token required. |

For all single-IP lookups, omit `ip` or pass `ip: "me"` to look up the address
of the request. Otherwise provide a valid IPv4 or IPv6 address. IPv6 path values
are encoded safely by the plugin.

### Tier-specific contracts

IPinfo's updated API uses one `/lookup/{ip}` path for Core, Plus, and Max; the
token's plan determines which shape is returned. Corsair exposes three
operations so each response is validated against only its documented tier
contract. Use the operation that matches the connected token. A response
containing fields outside the selected tier's strict contract fails validation
rather than silently dropping Plus/Max-only data; the operation name does not
grant product access. Lite uses a different `/lite` route and schema; a Lite
token does not grant `/lookup` access.

| Data | Lite | Core | Plus | Max |
| --- | --- | --- | --- | --- |
| Country/continent and ASN name/domain | Yes | Yes | Yes | Yes |
| City-level geography, coordinates, timezone, postal code | No | Yes | Yes | Yes |
| DMA, geoname, accuracy radius, change dates | No | No | Yes | Yes |
| Carrier details and detailed VPN/proxy/Tor/relay signals | No | No | Yes | Yes |
| Place name/category | No | No | Yes (opt-in) | Yes (opt-in) |
| Place SSID and venue coordinates | No | No | No | Yes (opt-in) |
| Residential-proxy activity fields | No | No | No | Yes |

Fields omitted by IPinfo for a particular IP or opt-in product remain optional
within their documented response objects. The OpenAPI contract requires the
Max `geo`, `as`, and `anonymous` objects, while their nested fields are
optional. Max `anonymous.last_seen` and `anonymous.percent_days_seen` use a
rolling seven-day observation window.

## Quotas, pagination, and errors

- IPinfo Lite is documented as unlimited and has no daily or monthly quota.
- Core, Plus, and Max use the account's monthly request allowance. IPinfo
  documents HTTP 429 when a paid plan's monthly limit is exceeded; if
  metered-billing overages are enabled, usage may continue.
- Batch Lite accepts at most 1,000 inputs. It has no continuation token or page
  cursor. The API's batch endpoint counts the individual input URLs, not a
  separate batch request; Lite itself is unlimited.
- The plugin extracts and preserves `Retry-After` and rate-limit metadata, but
  does not add retries for 429 because IPinfo documents quota exhaustion as a
  429 cause. All operations are read-only and marked `read`.
- Logs include only the selected tier, Lite field name, or batch count. They do
  not include IP addresses, result payloads, tokens, or request URLs. Provider
  errors are sanitized to remove echoed data while preserving HTTP status and
  retry metadata.

## Scope and exclusions

The current package implements the updated self-serve Lite/Core/Plus/Max lookup
contracts and Lite batch/field operations. It intentionally excludes:

- IPinfo's `/me` token-information route because its documented response
  contains the token itself.
- Generic `/batch` and `/batch/legacy` URL-pattern batches: one batch may mix
  tiers, arbitrary field responses, objects, strings, and nulls, so it has no
  single strict response contract. The Lite-only `/batch/lite` route is
  supported.
- Paid `/lookup/{ip}/{field}` projections: the field set is tier-dependent and
  projected values can be plaintext or nested JSON; the full tier-specific
  `/lookup/{ip}` responses remain available through Core, Plus, and Max.
- The standalone `/places/{ip}` route is not implemented separately; the
  self-serve Places fields are available through `plus.lookup` and `max.lookup`
  according to the response tier. This package does not claim that the
  standalone route is independently enabled for every token.
- Custom/enterprise-only endpoints such as Privacy, Privacy Extended,
  Residential Proxy, ASN, Company, Carrier, Abuse, Ranges, Hosted Domains, and
  WHOIS APIs. Where self-serve tiers include those data fields, they are exposed
  through their tier-specific `/lookup` response instead. Max
  residential-proxy fields are available in `max.lookup`; the standalone
  `/resproxy/{ip}` route is excluded.
- Legacy `ipinfo.io` response routes and database downloads, CLI, MCP, map, and
  IP summarization tools. These are separate legacy or non-lookup workflows.

No OAuth or webhook flow is exposed; the documented lookup APIs use an API
token and publish no inbound webhook contract in this scope.

## Official references

- [Developer resource and authentication](https://ipinfo.io/developers)
- [OpenAPI specification](https://ipinfo.io/developers/openapi.yaml)
- [IPinfo Lite API](https://ipinfo.io/developers/lite-api)
- [IPinfo Core API](https://ipinfo.io/developers/core-api)
- [IPinfo Plus API](https://ipinfo.io/developers/plus-api)
- [IPinfo Max API](https://ipinfo.io/developers/max-api)
- [Batch enrichment API](https://ipinfo.io/developers/batch-enrichment-api)
- [IPinfo API overview and tier comparison](https://ipinfo.io/developers/ipinfo-api)
