# @corsair-dev/secedgar

Look up US public companies, list and read their filings, search the text of filings since 2001, and get the figures they report.

## Install

```bash
pnpm add @corsair-dev/secedgar
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `companies.find` | `secedgar.api.companies.find` | `read` | Find a listed company by its ticker or by words in its name, and get its CIK, which the other operations need. It covers only companies with a ticker today: companies that left the exchange, private companies, most funds and people are missing. filings.search finds those by name, and its results give the CIK. |
| `companies.get` | `secedgar.api.companies.get` | `read` | Read what the SEC knows about a company or person: names, tickers, exchange, industry, address and fiscal year. fiscalYearEnd is month and day, such as 0926. formerNames has earlier names. When a new parent company took over, such as Alphabet for Google, the older filings stay under the old CIK. Filings are in filings.list. |
| `facts.compare` | `secedgar.api.facts.compare` | `read` | Read one figure for every company that reported it for about the same period. Companies that report it under another concept or in another unit are missing, so this is not a full list or a ranking of all. val is in full, in the unit uom. start and end are those of each company. |
| `facts.getAll` | `secedgar.api.facts.getAll` | `read` | Read all figures a company has ever reported. This is several megabytes for a large company, so prefer facts.getConcept. Take the period from start and end, not from fy and fp: those are of the report the value was printed in, which also repeats earlier years. A balance has only an end. The same period can come back in several reports: among rows with the same start and end, take the one filed last. Check start, because a quarterly report also gives the year so far. frame is missing on some periods, so do not filter by it. Values are in full, in the unit that is the name of the list. |
| `facts.getConcept` | `secedgar.api.facts.getConcept` | `read` | Read every value a company has reported for one figure, such as net income by quarter and year. Take the period from start and end, not from fy and fp: those are of the report the value was printed in, which also repeats earlier years. A balance has only an end. The same period can come back in several reports: among rows with the same start and end, take the one filed last. Check start, because a quarterly report also gives the year so far. frame is missing on some periods, so do not filter by it. Values are in full, not in thousands, in the unit that is the name of the list, such as USD, shares or USD/shares. |
| `facts.listConcepts` | `secedgar.api.facts.listConcepts` | `read` | List the figures a company has reported, with their labels and units but without values. A concept can have ended years ago, when the company or the rules moved to another one: look at the last end in facts.getConcept. |
| `filings.getDocument` | `secedgar.api.filings.getDocument` | `read` | Download one file of a filing, such as the main document or an exhibit. |
| `filings.list` | `secedgar.api.filings.list` | `read` | List the filings of one company, newest first, with links to their main documents. Covers at least a year or the last 1,000 filings. Older ones are in the files named in older_files, and total counts all filings that match in the file that was read, also those on later pages. size is in bytes. |
| `filings.listDocuments` | `secedgar.api.filings.listDocuments` | `read` | List the files of one filing: the main document, exhibits, data files and pictures. size is in bytes, and empty for some files. |
| `filings.search` | `secedgar.api.filings.search` | `read` | Search the full text of filings and their exhibits since 2001. Returns 100 documents a page, and counts by company, form, industry and state. A total with value 10000 and relation gte means 10,000 or more. An empty reply has a note with what to check. |

## Auth

No account is needed. Add your own name or company and email address, which the SEC asks of every caller.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/secedgar

## License

Apache-2.0
