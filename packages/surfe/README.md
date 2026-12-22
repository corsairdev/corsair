# @corsair-dev/surfe

Search and enrich people and companies, track enrichment jobs, and manage Surfe recommendations.

## Install

```bash
pnpm add @corsair-dev/surfe
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `companies.getEnrichment` | `surfe.api.companies.getEnrichment` | `read` | Retrieve company results and status for the requested enrichment job. |
| `companies.getLeadershipChanges` | `surfe.api.companies.getLeadershipChanges` | `destructive` | Find recent leadership changes at a company domain, with optional pagination and leadership filters. Changes count toward the people search quota. With search credits enabled, each request costs one credit per ten changes returned, rounded up. |
| `companies.search` | `surfe.api.companies.search` | `destructive` | Search companies by location, size, funding, hiring and other filters. Use the nextPageToken to continue. Search normally uses the plan allowance. With search credit charging enabled, each page consumes one credit per ten returned results, rounded up. |
| `companies.startEnrichment` | `surfe.api.companies.startEnrichment` | `destructive` | Submit company domains for asynchronous enrichment. Use the returned enrichmentID to retrieve results. Each submitted domain counts against your company quota. |
| `credits.getBalance` | `surfe.api.credits.getBalance` | `read` | Check totals for email, mobile, and search credits on the connected account. |
| `people.getEnrichment` | `surfe.api.people.getEnrichment` | `read` | Retrieve statuses and results from a submitted people enrichment job. |
| `people.getFilters` | `surfe.api.people.getFilters` | `read` | List the filter vocabularies accepted by People Search. |
| `people.search` | `surfe.api.people.search` | `destructive` | Search people by profile and company filters. Follow nextPageToken with the same search. Search normally uses the plan allowance. With search credit charging enabled, each page consumes one credit per ten returned results, rounded up. |
| `people.startEnrichment` | `surfe.api.people.startEnrichment` | `destructive` | Submit up to 10,000 people for asynchronous enrichment. Requested work emails cost one credit per match, personal emails two and mobile matches one mobile credit. Wait for the webhook or poll people.getEnrichment. |
| `people.startReverseLookup` | `surfe.api.people.startReverseLookup` | `destructive` | Submit email addresses for asynchronous reverse lookup. Charges apply to each matched result. Poll people.getEnrichment with the returned ID or provide an HTTPS webhook. |
| `recommendations.getProfile` | `surfe.api.recommendations.getProfile` | `read` | Retrieve the ideal customer profile filters stored for an external user. |
| `recommendations.list` | `surfe.api.recommendations.list` | `read` | Fetch the saved profile’s current recommendations for people and companies. Pass from and to to page through results. |
| `recommendations.saveProfile` | `surfe.api.recommendations.saveProfile` | `destructive` | Create or replace an ideal customer profile for an external user. Surfe refreshes matching recommendations on its scheduled cycle. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/surfe

## License

Apache-2.0
