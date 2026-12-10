# @corsair-dev/aviato

Enrich people and companies, search Aviato’s data, and manage access to existing data exports.

## Install

```bash
pnpm add @corsair-dev/aviato
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `billing.getBalance` | `aviato.api.billing.getBalance` | `read` | Get the credit balance for the team. |
| `companies.enrich` | `aviato.api.companies.enrich` | `read` | Get enriched details on a company. Aviato charges for full lookups that return data and does not publish a unit rate. Preview is free. A lookup that fails the require test returns 404 without charging a credit. |
| `companies.enrichBulk` | `aviato.api.companies.enrichBulk` | `read` | Get enriched details on multiple companies. Each successful lookup returns the same company object as `/company/enrich`. At most 100 billable lookups in one call at the team’s rate. Lookups without a matching result are uncharged. Aviato does not publish the unit rate for this endpoint. |
| `companies.getFinancials` | `aviato.api.companies.getFinancials` | `read` | Get a company's financial information, including the estimated annual revenue range. Returns 404 without charging when no category data is available. |
| `companies.getLegal` | `aviato.api.companies.getLegal` | `read` | Get a company's legal identifiers and registered name. Returns 404 without charging when no category data is available. |
| `companies.getSocialMetrics` | `aviato.api.companies.getSocialMetrics` | `read` | Get a company's social audience counts and growth metrics. Returns 404 without charging when no category data is available. |
| `companies.getWebTraffic` | `aviato.api.companies.getWebTraffic` | `read` | Get a company's web traffic history, sources, and visitor geography. Returns 404 without charging when no category data is available. |
| `companies.listAcquisitions` | `aviato.api.companies.listAcquisitions` | `read` | Get the companies that have been acquired by the specified company. |
| `companies.listEmployees` | `aviato.api.companies.listEmployees` | `read` | Get the employees of the specified company. |
| `companies.listFounders` | `aviato.api.companies.listFounders` | `read` | Get the founders of the specified company. |
| `companies.listFundingRounds` | `aviato.api.companies.listFundingRounds` | `read` | Get the funding rounds of the specified company. |
| `companies.listFundInvestments` | `aviato.api.companies.listFundInvestments` | `read` | Get the individual funds that a company has invested in. For example, Sequoia Capital may have a "Growth Fund". |
| `companies.listFunds` | `aviato.api.companies.listFunds` | `read` | Gets the funds that a company has raised. |
| `companies.listInvestments` | `aviato.api.companies.listInvestments` | `read` | Get a list of the investments made into the specified company. |
| `companies.listOutboundInvestments` | `aviato.api.companies.listOutboundInvestments` | `read` | Gets the outbound investments that a company has made. |
| `companies.search` | `aviato.api.companies.search` | `read` | Search using the Aviato DSL. There is no application clause-count cap. Filter nesting is capped at 100 groups; excessive nesting returns 400. Backend query limits, request-size limits, and runtime/resource limits can still constrain searches. A customer may run at most 15 searches concurrently, shared across all API keys, person GET/POST search and company search. Excess concurrency returns 429 with Retry-After. Admission failures return 503 rather than bypassing the limit. Enrichment rate limits are unchanged. Request up to 250 matches at a time. Offset plus limit must be at most 10,000. Searches can consume credits. Aviato does not publish a unit rate. |
| `exports.getChunkLink` | `aviato.api.exports.getChunkLink` | `destructive` | Get the download link for a specific chunk. Set expiry in minutes. Corsair removes credential parameters from presigned links. |
| `exports.getLinks` | `aviato.api.exports.getLinks` | `destructive` | Get a download link for each chunk in the export. Set expiry in minutes. Corsair removes credential parameters from presigned links. |
| `exports.list` | `aviato.api.exports.list` | `read` | Fetch all available exports. |
| `exports.listChunks` | `aviato.api.exports.listChunks` | `read` | Fetch all chunks in a given export. |
| `geocoder.search` | `aviato.api.geocoder.search` | `read` | Allows you to search for a specific location, and returns a list of potential geocoded matches. If you are performing a people/company search, we highly recommend using the Geocoded ID of the location you intend to search for, and filtering by "locationIDList" contains {geocoded_id}. |
| `people.enrich` | `aviato.api.people.enrich` | `read` | Get enriched details on a person. Aviato charges for full lookups that return data and does not publish a unit rate. Preview is free. A lookup that fails the require test returns 404 without charging a credit. |
| `people.enrichBulk` | `aviato.api.people.enrichBulk` | `read` | Get enriched details on multiple people at once. Max 20 at a time. At most 20 billable lookups in one call at the team’s rate. Lookups without a matching result are uncharged. Aviato does not publish the unit rate for this endpoint. |
| `people.getAdEmailHashes` | `aviato.api.people.getAdEmailHashes` | `read` | Get a person's personal email addresses hashed for ad-platform audience matching (customer lists, matched audiences, conversion APIs). Returns the same emails as `/person/email-hash`. Each platform expects emails normalized in its own way before hashing, and a hash of a differently normalized address can never match, so this endpoint normalizes each email the way each requested platform specifies and returns the hashes in the encoding that platform expects, ready to upload as-is. Hashes that come out identical after normalization are returned once. One charge per lookup that returns at least one hash, however many platforms are requested. |
| `people.getContactInfo` | `aviato.api.people.getContactInfo` | `read` | Pull a person's contact info. Aviato charges only for lookups that return data. The unit rate is unpublished. |
| `people.getContactInfoBulk` | `aviato.api.people.getContactInfoBulk` | `read` | Get email contact information for multiple people at once. Max 100 at a time. Only charges credits for people with contact data found. At most 100 billable lookups in one call at the team’s rate. Lookups without a matching result are uncharged. Aviato does not publish the unit rate for this endpoint. |
| `people.getEmail` | `aviato.api.people.getEmail` | `read` | Get a person's email addresses. Aviato charges only for lookups that return data. The unit rate is unpublished. |
| `people.getEmailHash` | `aviato.api.people.getEmailHash` | `read` | Get SHA-256 hashed personal email addresses for a person. Returns only personal emails, hashed for privacy-safe matching. |
| `people.getPhone` | `aviato.api.people.getPhone` | `read` | Get a person's phone numbers. Aviato charges only for lookups that return data. The unit rate is unpublished. |
| `people.listCompanyInvestments` | `aviato.api.people.listCompanyInvestments` | `read` | Get the companies that a person has invested in, along with investment info. |
| `people.listFoundedCompanies` | `aviato.api.people.listFoundedCompanies` | `read` | Get the companies that a person has founded. |
| `people.listFundInvestments` | `aviato.api.people.listFundInvestments` | `read` | Get the funds that a person has invested in. |
| `people.listVestings` | `aviato.api.people.listVestings` | `read` | Get the vestings of a person. |
| `people.search` | `aviato.api.people.search` | `read` | Search for people using the Aviato DSL. See the [DSL documentation](https://docs.data.aviato.co/aviato-dsl/aviato-dsl-v-1). There is no application clause-count cap. Filter nesting is capped at 100 groups; excessive nesting returns 400. Backend query limits, request-size limits, and runtime/resource limits can still constrain searches. A customer may run at most 15 searches concurrently, shared across all API keys, person GET/POST search and company search. Excess concurrency returns 429 with Retry-After. Admission failures return 503 rather than bypassing the limit. Enrichment rate limits are unchanged. Request up to 250 matches at a time. Offset plus limit must be at most 10,000. Searches can consume credits. Aviato does not publish a unit rate. |
| `people.searchSimple` | `aviato.api.people.searchSimple` | `read` | Search for people using simple query parameters. The resulting DSL has no application clause-count cap. Filter nesting is capped at 100 groups; excessive nesting returns 400. Backend query limits, request-size limits, and runtime/resource limits can still constrain searches. Shares the customer's 15 concurrent-search budget with person POST search and company search across all API keys. Excess concurrency returns 429 with Retry-After; admission failures return 503. At most 100 results per call. With enrich enabled, the maximum is 100 person credits. |

## Auth

Store the account API key before the first call, or pass it to `aviato({key})` for the default tenant. Credential prompts require a configured Corsair connect link.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/aviato

## License

Apache-2.0
