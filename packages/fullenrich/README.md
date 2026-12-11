# @corsair-dev/fullenrich

Find work emails, personal emails and mobile phones for contacts, look up who is behind an email, and search and look up people and companies through the FullEnrich API.

## Install

```bash
pnpm add @corsair-dev/fullenrich
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getCredits` | `fullenrich.api.account.getCredits` | `read` | This endpoint returns the number of credits you can currently spend with the API key used for the request. If a consumption limit is set on that key, the balance is capped by the credits remaining under the limit. |
| `account.verifyKey` | `fullenrich.api.account.verifyKey` | `read` | This endpoint checks if your API key is valid. |
| `companies.lookup` | `fullenrich.api.companies.lookup` | `read` | Look up a single company using its identifiers (domain, or professional network URL/ID). Returns the best matching company. |
| `companies.search` | `fullenrich.api.companies.search` | `read` | Search for companies based on various filters. Values within one filter combine with OR (a result matches any of them); different filters combine with AND (a result matches every filter given). |
| `contacts.cancelEnrichment` | `fullenrich.api.contacts.cancelEnrichment` | `destructive` | Stop a contact enrichment that is in progress. Contacts that are not finished are canceled. Results found before the cancel stay available with the Get Enrichment Result endpoint. |
| `contacts.enrich` | `fullenrich.api.contacts.enrich` | `read` | Start an asynchronous enrichment of 1 to 100 contacts; the answer is its enrichment_id. Each contact needs linkedin_url, or first_name and last_name with domain or company_name (silentFail skips a contact without them instead of failing the request). Credits are charged per field found: 1 for a work email, 3 for a personal email, 10 for a mobile phone. Read the result with contacts.getEnrichment, or have FullEnrich post it to the webhookUrl and contactWebhookUrl set in the plugin options. |
| `contacts.getEnrichment` | `fullenrich.api.contacts.getEnrichment` | `read` | Use this endpoint to retrieve the result from an enrich. |
| `contacts.getReverseLookup` | `fullenrich.api.contacts.getReverseLookup` | `read` | Use this endpoint to retrieve the result from a reverse email lookup. |
| `contacts.reverseLookup` | `fullenrich.api.contacts.reverseLookup` | `read` | Start an asynchronous reverse lookup of 1 to 100 emails; the answer is its enrichment_id. Each profile found costs 1 credit. Read the result with contacts.getReverseLookup, or have FullEnrich post it to the webhookUrl and contactWebhookUrl set in the plugin options. |
| `people.lookup` | `fullenrich.api.people.lookup` | `read` | Look up a single person using their identifiers (professional network URL/ID, or full name combined with a company identifier). Returns the best matching person. |
| `people.search` | `fullenrich.api.people.search` | `read` | Search for people based on various filters. Values within one filter combine with OR (a result matches any of them); different filters combine with AND (a result matches every filter given). |
| `subAccounts.create` | `fullenrich.api.subAccounts.create` | `write` | Create a sub-account in the workspace associated with the API key. This workspace-level management request must not include the Sub-Account-ID header. |
| `subAccounts.get` | `fullenrich.api.subAccounts.get` | `read` | Retrieve a sub-account by ID, including an archived sub-account. This workspace-level management request must not include the Sub-Account-ID header. |
| `subAccounts.list` | `fullenrich.api.subAccounts.list` | `read` | List sub-accounts in the workspace associated with the API key. Archived sub-accounts are excluded by default. This workspace-level management request must not include the Sub-Account-ID header. |
| `subAccounts.update` | `fullenrich.api.subAccounts.update` | `write` | Rename, archive, or restore a sub-account. Provide at least one of name or archived. This workspace-level management request must not include the Sub-Account-ID header. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fullenrich

## License

Apache-2.0
