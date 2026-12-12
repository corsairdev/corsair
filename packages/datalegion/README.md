# @corsair-dev/datalegion

Enrich, search, and discover people and companies with Data Legion.

## Install

```bash
pnpm add @corsair-dev/datalegion
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `companies.bulkEnrich` | `datalegion.api.companies.bulkEnrich` | `destructive` | Enrich one to 50 records in input order. Each matched item is billed independently in production. Inspect item-level errors before retrying individual records. |
| `companies.count` | `datalegion.api.companies.count` | `read` | Get a free rounded match count using exactly one of filters, sql, or es_query. Inspect total_status for the meaning of the count. |
| `companies.discover` | `datalegion.api.companies.discover` | `destructive` | Describe the records in natural language. The production call can consume credits per returned row, up to 100 per page. Use the same query with next_cursor for paging. |
| `companies.enrich` | `datalegion.api.companies.enrich` | `read` | Look up the best match for one company. A matched record uses one enrichment credit in production. No match returns 404. |
| `companies.reportIssue` | `datalegion.api.companies.reportIssue` | `write` | Send a company data correction to Data Legion. Provide a corrected value or comment, and name the field for a field-level or group-level report. |
| `companies.search` | `datalegion.api.companies.search` | `destructive` | Search using exactly one of filters, sql, or es_query. The production call can consume credits per returned row, up to 100 per page. For the next page reuse the input with next_cursor as cursor. |
| `credits.getBalance` | `datalegion.api.credits.getBalance` | `read` | Check remaining credits by contract. A null remaining balance on an unlimited contract is valid. |
| `people.bulkEnrich` | `datalegion.api.people.bulkEnrich` | `destructive` | Enrich one to 50 records in input order. Each matched item is billed independently in production. Inspect item-level errors before retrying individual records. |
| `people.bulkEnrichContacts` | `datalegion.api.people.bulkEnrichContacts` | `destructive` | Enrich up to 50 LinkedIn profiles with just emails, phones, or both. Each item is billed to the credit pools covering its requested groups. |
| `people.count` | `datalegion.api.people.count` | `read` | Get a free rounded match count using exactly one of filters, sql, or es_query. Inspect total_status for the meaning of the count. |
| `people.discover` | `datalegion.api.people.discover` | `destructive` | Describe the records in natural language. The production call can consume credits per returned row, up to 100 per page. Use the same query with next_cursor for paging. |
| `people.enrich` | `datalegion.api.people.enrich` | `read` | Look up the best match for one person. A matched record uses one enrichment credit in production. No match returns 404. |
| `people.reportIssue` | `datalegion.api.people.reportIssue` | `write` | Send a person data correction to Data Legion. Provide a corrected value or comment, and name the field for a field-level or group-level report. |
| `people.search` | `datalegion.api.people.search` | `destructive` | Search using exactly one of filters, sql, or es_query. The production call can consume credits per returned row, up to 100 per page. For the next page reuse the input with next_cursor as cursor. |
| `sandbox.companies.bulkEnrich` | `datalegion.api.sandbox.companies.bulkEnrich` | `read` | Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. Input validation uses the production request rules. |
| `sandbox.companies.count` | `datalegion.api.sandbox.companies.count` | `read` | Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. Input validation uses the production request rules. |
| `sandbox.companies.discover` | `datalegion.api.sandbox.companies.discover` | `read` | Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. The sandbox accepts only fixed example queries. |
| `sandbox.companies.enrich` | `datalegion.api.sandbox.companies.enrich` | `read` | Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. Input validation uses the production request rules. |
| `sandbox.companies.search` | `datalegion.api.sandbox.companies.search` | `read` | Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. Input validation uses the production request rules. |
| `sandbox.people.bulkEnrich` | `datalegion.api.sandbox.people.bulkEnrich` | `read` | Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. Input validation uses the production request rules. |
| `sandbox.people.count` | `datalegion.api.sandbox.people.count` | `read` | Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. Input validation uses the production request rules. |
| `sandbox.people.discover` | `datalegion.api.sandbox.people.discover` | `read` | Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. The sandbox accepts only fixed example queries. |
| `sandbox.people.enrich` | `datalegion.api.sandbox.people.enrich` | `read` | Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. Input validation uses the production request rules. |
| `sandbox.people.search` | `datalegion.api.sandbox.people.search` | `read` | Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. Input validation uses the production request rules. |
| `service.getHealth` | `datalegion.api.service.getHealth` | `read` | Check the current health of the Data Legion REST API. |
| `utility.clean` | `datalegion.api.utility.clean` | `read` | Normalize named email, name, phone, or address fields. This operation does not use credits. |
| `utility.hashEmail` | `datalegion.api.utility.hashEmail` | `read` | Normalize and hash an email address as SHA-256, SHA-1, and MD5 for matching. This operation does not use credits. |
| `utility.validate` | `datalegion.api.utility.validate` | `read` | Check supplied field formats and see errors, warnings, and suggestions. Email validation checks the domain and does not check the mailbox. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/datalegion

## License

Apache-2.0
