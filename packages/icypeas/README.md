# @corsair-dev/icypeas

Icypeas searches and verifies email addresses, finds phone numbers, enriches companies and retrieves bulk results (21 operations).

## Install

```bash
pnpm add @corsair-dev/icypeas
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getSubscription` | `icypeas.api.account.getSubscription` | `read` | Subscription & credits. |
| `bulkJobs.listProgress` | `icypeas.api.bulkJobs.listProgress` | `read` | Bulk search progress. |
| `bulkJobs.start` | `icypeas.api.bulkJobs.start` | `destructive` | Start a new bulk search from the API. |
| `companies.count` | `icypeas.api.companies.count` | `read` | Count matching companies (free). |
| `companies.find` | `icypeas.api.companies.find` | `read` | Fetch matching companies. |
| `companies.scrape` | `icypeas.api.companies.scrape` | `read` | Scrape one company from Icypeas. |
| `companyUrls.find` | `icypeas.api.companyUrls.find` | `read` | Find one company URL. |
| `emails.reverseLookup` | `icypeas.api.emails.reverseLookup` | `read` | Look up one email from Icypeas. |
| `emails.reverseLookupMany` | `icypeas.api.emails.reverseLookupMany` | `read` | Look up to 50 emails. |
| `emails.search` | `icypeas.api.emails.search` | `read` | Email search from Icypeas. |
| `emails.searchByDomain` | `icypeas.api.emails.searchByDomain` | `read` | Domain search from Icypeas. |
| `emails.verify` | `icypeas.api.emails.verify` | `read` | Email verification from Icypeas. |
| `people.count` | `icypeas.api.people.count` | `read` | Count matching people (free). |
| `people.find` | `icypeas.api.people.find` | `read` | Fetch matching people. |
| `phones.search` | `icypeas.api.phones.search` | `read` | Find the phone number of one person. |
| `phones.searchMany` | `icypeas.api.phones.searchMany` | `read` | Find the phone numbers of up to 50 people. |
| `profiles.scrape` | `icypeas.api.profiles.scrape` | `read` | Scrape one profile from Icypeas. |
| `profileUrls.find` | `icypeas.api.profileUrls.find` | `read` | Find one profile URL. |
| `results.list` | `icypeas.api.results.list` | `read` | Get results from single or bulk searches. |
| `scrapes.lookupMany` | `icypeas.api.scrapes.lookupMany` | `read` | Scrape up to 50 companies / Scrape up to 50 profiles. |
| `urls.findMany` | `icypeas.api.urls.findMany` | `read` | Find up to 50 company URLs / Find up to 50 profile URLs. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/icypeas

## License

Apache-2.0
