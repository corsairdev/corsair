# @corsair-dev/openalex

Search scholarly works, researchers, institutions, journals and research funding in OpenAlex.

## Install

```bash
pnpm add @corsair-dev/openalex
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `authors.get` | `openalex.api.authors.get` | `read` | Retrieve one record by its short OpenAlex ID. |
| `authors.list` | `openalex.api.authors.list` | `read` | Search authors with filters and sorting. Use page or cursor for pagination. |
| `awards.get` | `openalex.api.awards.get` | `read` | Retrieve one record by its short OpenAlex ID. |
| `awards.list` | `openalex.api.awards.list` | `read` | Search awards with filters and sorting. Use page or cursor for pagination. |
| `funders.get` | `openalex.api.funders.get` | `read` | Retrieve one record by its short OpenAlex ID. |
| `funders.list` | `openalex.api.funders.list` | `read` | Search funders with filters and sorting. Use page or cursor for pagination. |
| `institutions.get` | `openalex.api.institutions.get` | `read` | Retrieve one record by its short OpenAlex ID. |
| `institutions.list` | `openalex.api.institutions.list` | `read` | Search institutions with filters and sorting. Use page or cursor for pagination. |
| `publishers.get` | `openalex.api.publishers.get` | `read` | Retrieve one record by its short OpenAlex ID. |
| `publishers.list` | `openalex.api.publishers.list` | `read` | Search publishers with filters and sorting. Use page or cursor for pagination. |
| `sources.get` | `openalex.api.sources.get` | `read` | Retrieve one record by its short OpenAlex ID. |
| `sources.list` | `openalex.api.sources.list` | `read` | Search sources with filters and sorting. Use page or cursor for pagination. |
| `topics.get` | `openalex.api.topics.get` | `read` | Retrieve one record by its short OpenAlex ID. |
| `topics.list` | `openalex.api.topics.list` | `read` | Search topics with filters and sorting. Use page or cursor for pagination. |
| `works.get` | `openalex.api.works.get` | `read` | Retrieve one record by its short OpenAlex ID. |
| `works.list` | `openalex.api.works.list` | `read` | Search works with filters and sorting. Pass select to get only the fields you need. Use page or cursor for pagination. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/openalex

## License

Apache-2.0
