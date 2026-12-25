# @corsair-dev/secedgar

Look up US public companies, list and read their filings, search the text of filings since 2001, and get the figures they report.

## Install

```bash
pnpm add @corsair-dev/secedgar
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `companies.find` | `secedgar.api.companies.find` | `read` | Find a listed company by its ticker or by words in its name, and get its CIK, which the other operations need. |
| `companies.get` | `secedgar.api.companies.get` | `read` | Read what the SEC knows about a company or person: names, tickers, exchange, industry, address and fiscal year. Filings are in filings.list. |
| `facts.compare` | `secedgar.api.facts.compare` | `read` | Read one figure for every company that reported it for the same period. |
| `facts.getAll` | `secedgar.api.facts.getAll` | `read` | Read all figures a company has ever reported. This is several megabytes for a large company, so prefer facts.getConcept. |
| `facts.getConcept` | `secedgar.api.facts.getConcept` | `read` | Read every value a company has reported for one figure, such as net income by quarter and year. |
| `facts.listConcepts` | `secedgar.api.facts.listConcepts` | `read` | List the figures a company has reported, with their labels and units but without values. |
| `filings.getDocument` | `secedgar.api.filings.getDocument` | `read` | Download one file of a filing, such as the main document or an exhibit. |
| `filings.list` | `secedgar.api.filings.list` | `read` | List the filings of one company, newest first, with links to their main documents. Covers at least a year or the last 1,000 filings. Older ones are in the files named in older_files. |
| `filings.listDocuments` | `secedgar.api.filings.listDocuments` | `read` | List the files of one filing: the main document, exhibits, data files and pictures. |
| `filings.search` | `secedgar.api.filings.search` | `read` | Search the full text of filings and their exhibits since 2001. Returns 100 documents a page, and counts by company, form, industry and state. |

## Auth

No account is needed. Add your own name or company and email address, which the SEC asks of every caller.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/secedgar

## License

Apache-2.0
