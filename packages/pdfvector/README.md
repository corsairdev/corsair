# @corsair-dev/pdfvector

Parse documents, ask questions, extract structured data, and find scholarly publications and grants with PDF Vector.

## Install

```bash
pnpm add @corsair-dev/pdfvector
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `academic.fetch` | `pdfvector.api.academic.fetch` | `read` | Fetch metadata for up to 100 publications by mixed IDs. The entire batch costs 2 credits. |
| `academic.findCitations` | `pdfvector.api.academic.findCitations` | `read` | Find academic citations for each sentence in a paragraph. PDF Vector charges 2 credits per sentence. The input is capped at 800 characters, with an upper bound of 1,600 credits if each character is a separate sentence. |
| `academic.paperGraph` | `pdfvector.api.academic.paperGraph` | `read` | Fetch the papers that cite a publication and the publications it references. Each side is capped at 100 results, for a maximum cost of 4 credits per request. |
| `academic.parse` | `pdfvector.api.academic.parse` | `destructive` | Resolve an academic paper URL or identifier to a public PDF URL, parse the PDF, and return markdown using the same model tiers as document.parse. When the first copy cannot be downloaded (for example a publisher that blocks automated downloads), other open-access copies are tried: arXiv, PubMed Central, and repository copies listed by OpenAlex; pdfURL in the response is the copy that was parsed. Returns NOT_FOUND when the paper cannot be found or no public PDF is available. PDF Vector charges up to 8 credits per page at the highest model tier, up to 2,000 pages and 16,000 credits per call. |
| `academic.search` | `pdfvector.api.academic.search` | `read` | Search for academic publications across multiple databases with relevance ranking. Costs 2 credits per request, also when no papers match. If every provider fails, it returns HTTP 503 and charges nothing. |
| `academic.searchGrants` | `pdfvector.api.academic.searchGrants` | `read` | Search for research grants and funding opportunities across multiple databases (Grants.gov, NIH RePORTER, CORDIS, UKRI) with unified results, relevance ranking, and filtering by deadline and funding amount. Costs 2 credits per request. |
| `academic.similarPapers` | `pdfvector.api.academic.similarPapers` | `read` | Find papers similar to a seed paper using citation network analysis. Returns papers ranked by similarity with optional graph edge data for visualization. Costs 3 credits per request. |
| `bankStatements.ask` | `pdfvector.api.bankStatements.ask` | `destructive` | Parse a bank statement and answer a question about its content using AI. PDF Vector charges up to 18 credits per page at the highest model tier. Supply the bank statement using exactly one of url or base64. |
| `bankStatements.extract` | `pdfvector.api.bankStatements.extract` | `destructive` | Parse a bank statement and extract structured data matching a provided JSON Schema using AI. PDF Vector charges up to 18 credits per page at the highest model tier. Supply the bank statement using exactly one of url or base64. |
| `bankStatements.parse` | `pdfvector.api.bankStatements.parse` | `destructive` | Extract text and structured data from a bank statement. PDF Vector charges up to 10 credits per page at the highest model tier. Supply the bank statement using exactly one of url or base64. |
| `documents.ask` | `pdfvector.api.documents.ask` | `destructive` | Parse a document and answer a question about its content using AI. PDF Vector charges up to 16 credits per page at the highest model tier. Supply the document using exactly one of url or base64. This route supports up to 2,000 pages and at most 32,000 credits per call. A model limit error may include data.suggestedModel with the tier to try next. |
| `documents.extract` | `pdfvector.api.documents.extract` | `destructive` | Parse a document and extract structured data matching a provided JSON Schema using AI. PDF Vector charges up to 16 credits per page at the highest model tier. Supply the document using exactly one of url or base64. This route supports up to 2,000 pages and at most 32,000 credits per call. A model limit error may include data.suggestedModel with the tier to try next. |
| `documents.parse` | `pdfvector.api.documents.parse` | `destructive` | Extract text and page count from a document. PDF Vector charges up to 8 credits per page at the highest model tier. Supply the document using exactly one of url or base64. This route supports up to 2,000 pages and at most 16,000 credits per call. A model limit error may include data.suggestedModel with the tier to try next. |
| `identity.ask` | `pdfvector.api.identity.ask` | `destructive` | Parse an identity document and answer a question about its content using AI. PDF Vector charges up to 18 credits per page at the highest model tier. Supply the identity document using exactly one of url or base64. |
| `identity.extract` | `pdfvector.api.identity.extract` | `destructive` | Parse an identity document and extract structured data matching a provided JSON Schema using AI. PDF Vector charges up to 18 credits per page at the highest model tier. Supply the identity document using exactly one of url or base64. |
| `identity.parse` | `pdfvector.api.identity.parse` | `destructive` | Extract text and structured data from an identity document. PDF Vector charges up to 10 credits per page at the highest model tier. Supply the identity document using exactly one of url or base64. |
| `invoices.ask` | `pdfvector.api.invoices.ask` | `destructive` | Parse an invoice and answer a question about its content using AI. PDF Vector charges up to 18 credits per page at the highest model tier. Supply the invoice using exactly one of url or base64. |
| `invoices.extract` | `pdfvector.api.invoices.extract` | `destructive` | Parse an invoice and extract structured data matching a provided JSON Schema using AI. PDF Vector charges up to 18 credits per page at the highest model tier. Supply the invoice using exactly one of url or base64. |
| `invoices.parse` | `pdfvector.api.invoices.parse` | `destructive` | Extract text and structured data from an invoice. PDF Vector charges up to 10 credits per page at the highest model tier. Supply the invoice using exactly one of url or base64. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/pdfvector

## License

Apache-2.0
