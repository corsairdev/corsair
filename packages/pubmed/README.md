# PubMed for Corsair

Find PubMed citations, read abstracts and follow links to related research using NCBI E-utilities.

```sh
pnpm add corsair @corsair-dev/pubmed
```

Use `pubmed()` without credentials to search [PubMed](https://pubmed.ncbi.nlm.nih.gov/) through the [NCBI E-utilities](https://www.ncbi.nlm.nih.gov/sites/books/NBK25499/). Search returns PMIDs in `esearchresult.idlist`. Pass those IDs to `articles.summarize` for metadata or `articles.fetch` for XML. Use `articles.exportText` with `rettype: "abstract"` to read abstracts when available.

Page searches with retstart and retmax. Split queries by publication date beyond 10,000 matches. Batch up to 200 IDs per fetch. To reuse a set, pass the WebEnv and QueryKey from `history.post` as WebEnv and query_key. ESearch returns these as webenv and querykey.

Follow [NCBI usage limits](https://www.ncbi.nlm.nih.gov/sites/books/NBK25497/). Requests identify Corsair with its tool name and team address. Workers sharing a temporary directory and OS user share a limit below three requests per second. Coordinate hosts with the same public IP through a single egress queue. Run jobs over 100 requests on weekends or between 9 pm and 5 am US Eastern time.

Credit the National Library of Medicine and display the [NCBI disclaimer and copyright notice](https://www.ncbi.nlm.nih.gov/home/about/policies/) wherever results appear. Abstracts may be copyrighted by publishers. NCBI does not endorse Corsair.

## Examples

**Search PubMed for sleep research**

```ts
await corsair.pubmed.api.articles.search({"term": "sleep", "retmax": 2})
```

**Create a temporary set of citations**

```ts
await corsair.pubmed.api.history.post({"ids": [19393038, 30242208, 29453458]})
```

