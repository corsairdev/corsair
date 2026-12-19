# @corsair-dev/datacite

Find DataCite DOIs, inspect research metadata and usage counts, and trace relationships between prefixes, repositories and member organizations.

## Install

```bash
pnpm add @corsair-dev/datacite
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `clients.get` | `datacite.api.clients.get` | `read` | Read one repository and its public relationships. |
| `clients.search` | `datacite.api.clients.search` | `read` | Search repositories by name, provider, creation year or software. |
| `dois.get` | `datacite.api.dois.get` | `read` | Read a findable DOI, its creators, resource type, related identifiers, rights and usage counts. |
| `dois.search` | `datacite.api.dois.search` | `read` | Search published records with field expressions, resource types, dates, repositories or citation and usage thresholds. |
| `prefixes.clients` | `datacite.api.prefixes.clients` | `read` | Find prefix assignments for a repository or identify linked repositories by prefix. |
| `prefixes.get` | `datacite.api.prefixes.get` | `read` | Read one DOI prefix and its public relationships. |
| `prefixes.list` | `datacite.api.prefixes.list` | `read` | List DOI prefixes by creation year and repository assignment. |
| `prefixes.providers` | `datacite.api.prefixes.providers` | `read` | Find prefix assignments for a member or consortium or identify linked members by prefix. |
| `providers.get` | `datacite.api.providers.get` | `read` | Read one member or consortium and its public relationships. |
| `providers.search` | `datacite.api.providers.search` | `read` | Search member organizations by name, consortium or creation year. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/datacite

## License

Apache-2.0
