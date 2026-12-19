# @corsair-dev/crossref

Look up scholarly works and DOI agencies, search journals, members and funders, and explore publication types, licenses and prefixes.

## Install

```bash
pnpm add @corsair-dev/crossref
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `funders.get` | `crossref.api.funders.get` | `read` | Retrieve a funding organization with its alternate names and hierarchy. |
| `funders.search` | `crossref.api.funders.search` | `read` | Search the Funder Registry by name or limit results with a location filter. |
| `funders.works` | `crossref.api.funders.works` | `read` | Find works acknowledging a funder, with work filters, sorting and pagination. |
| `journals.get` | `crossref.api.journals.get` | `read` | Retrieve a journal by print or electronic ISSN. |
| `journals.search` | `crossref.api.journals.search` | `read` | Search journal titles and see publishers, ISSNs and deposit totals. |
| `journals.works` | `crossref.api.journals.works` | `read` | Find works in one journal, with work filters, sorting and pagination. |
| `licenses.list` | `crossref.api.licenses.list` | `read` | Find license URLs deposited with works and the number of works linked to each license. |
| `members.get` | `crossref.api.members.get` | `read` | Retrieve a depositing member and its metadata coverage. |
| `members.search` | `crossref.api.members.search` | `read` | Search depositing organizations by name. Filter by prefix or other member criteria. |
| `members.works` | `crossref.api.members.works` | `read` | Find works deposited by a member, with work filters, sorting and pagination. |
| `prefixes.get` | `crossref.api.prefixes.get` | `read` | Retrieve the member associated with a DOI prefix. |
| `prefixes.works` | `crossref.api.prefixes.works` | `read` | Find works registered under a DOI prefix, with work filters, sorting and pagination. |
| `types.get` | `crossref.api.types.get` | `read` | Retrieve a work type and its display label. |
| `types.list` | `crossref.api.types.list` | `read` | Browse Crossref publication types and their machine-readable IDs. |
| `types.works` | `crossref.api.types.works` | `read` | Find works of a specific publication type, with work filters, sorting and pagination. |
| `works.agency` | `crossref.api.works.agency` | `read` | Identify the DOI registration agency before choosing a metadata service. |
| `works.get` | `crossref.api.works.get` | `read` | Look up a DOI for its publication dates, titles, contributors, references, licenses and citation counts. |
| `works.search` | `crossref.api.works.search` | `read` | Search works by citation, title, author or affiliation. Filter, facet and sort the results or count matches with zero rows. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/crossref

## License

Apache-2.0
