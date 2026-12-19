# @corsair-dev/ror

Resolve ROR IDs, search research organizations, match author affiliations, and track institutional relationships and registry changes.

## Install

```bash
pnpm add @corsair-dev/ror
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `affiliations.match` | `ror.api.affiliations.match` | `read` | Match a free-text author affiliation against active organizations. ROR marks a likely match with chosen when available. |
| `organizations.advanced` | `ror.api.organizations.advanced` | `read` | Run a fielded ROR query with boolean operators, date ranges or domain and link criteria. |
| `organizations.changes` | `ror.api.organizations.changes` | `read` | Find records created or modified during an inclusive date interval. Include inactive records to find status changes. |
| `organizations.get` | `ror.api.organizations.get` | `read` | Retrieve an organization by ROR ID, including its names, external IDs, locations, status and relationships. |
| `organizations.list` | `ror.api.organizations.list` | `read` | Browse a page of registry records and inspect counts by organization type and geography. |
| `organizations.related` | `ror.api.organizations.related` | `read` | Find records that link to a ROR ID, including predecessors, successors and organizational hierarchies. |
| `organizations.search` | `ror.api.organizations.search` | `read` | Find organizations by name, acronym or external identifier. Restrict results by geography, type or status. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ror

## License

Apache-2.0
