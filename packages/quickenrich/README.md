# @corsair-dev/quickenrich

Search and enrich companies and contacts, check asynchronous bulk email verification and look up search filter values.

## Install

```bash
pnpm add @corsair-dev/quickenrich
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `companies.search` | `quickenrich.api.companies.search` | `destructive` | Filter-based company search. At least one filter is required. `company_url` supports include only (exclude is rejected). Constrained dimensions (`country_code`, `region_code`, `number_of_employees`, `revenue`, `services`, `industry`) must use exact lookup values. `region_code` is the abbreviation from GET /api/lookups/region-codes, not the full state name. Charges 1 credit per company returned on the page (unless the account has an unlimited Contact Finder subscription). Offset `page` pagination is limited to the first 10,000 results. To continue, pass `meta.next_cursor` as `cursor` (page is ignored when cursor is set). Free plans are limited to the first 5 pages and cannot use `cursor`. |
| `contacts.reveal` | `quickenrich.api.contacts.reveal` | `destructive` | Unlock email/phone for a contact from a prior search. Provide one of: `document_id`, `emp_id`, `employee_linkedin`, or (`first_name` + `last_name` + `company_url`). Consumes credits when reveal succeeds. |
| `contacts.search` | `quickenrich.api.contacts.search` | `read` | Filter-based contact search. Email and phone values are masked (`has_email` / `has_phone`); use `/reveal` to unlock contact details. At least one filter is required: a non-empty include/exclude dimension, `has_email`, or `has_phone`. Constrained dimensions (`country_code`, `region_code`, `industry_linkedin`, `number_of_employees`, `revenue`, `services`) must use exact values from the Lookups endpoints. `region_code` is the abbreviation from GET /api/lookups/region-codes, not the full state name. Max 100 values per include/exclude list. Offset `page` pagination is limited to the first 10,000 results. To continue, pass `meta.next_cursor` as `cursor` (page is ignored when cursor is set). |
| `employees.enrich` | `quickenrich.api.employees.enrich` | `destructive` | Search by LinkedIn URL and/or company + name. Returns one employee record, including email_verification_date. Consumes 1 credit when a real email is returned. Bounceban verification on the fly is available to GTM Unlimited through POST /api/employees/bulk-find-verify. |
| `employees.enrichPhone` | `quickenrich.api.employees.enrichPhone` | `destructive` | Same lookup rules as /search. Returns phone fields (and limited identity/company fields). Consumes 1 credit when a phone is returned. |
| `employees.getBulkVerification` | `quickenrich.api.employees.getBulkVerification` | `read` | Check a Bulk Find and Verify task with the task_id from the submit response. GTM Unlimited only. data.status can be pending, completed, or failed. data.total_rows is the number of people submitted. When status is completed, data.results is the rows as JSON, 100 per page by default. Each record has status found or not_found, then email_status (deliverable, risky, unknown, or null). The verification date stays in email_verification_date. When status is failed, data.error_message explains why and no credits are used. One credit is used for each real email in the finished result. |
| `employees.reverseEmail` | `quickenrich.api.employees.reverseEmail` | `destructive` | Lookup one employee by exact email. Consumes 1 credit when a real email is present on the returned record. |
| `employees.searchDomain` | `quickenrich.api.employees.searchDomain` | `destructive` | Search by normalized company URL. Returns up to 20 contacts per page. Charging: With `title`, 1 credit per contact on the current page that has email or phone. Without `title`, flat 1 credit when the page has results. |
| `employees.startBulkVerification` | `quickenrich.api.employees.startBulkVerification` | `destructive` | Submit up to 10,000 people in one JSON request and start a bulk email find and verify task. All emails are validated from Bounceban before you receive them. This is only available in the GTM Unlimited subscription. Because Bounceban tests each email on the fly, response times are longer, however the data is much cleaner. reverify and include_risky apply to the whole task. reverify left off returns the cached emails, while reverify=1 reverifies every stored email. Risky and unknown emails are left off the result unless include_risky=1. If a previously valid email is now risky, the last verified date is included in the results. The response data.task_id is a unique 32-character id. The lookup runs after the call returns. Each person in the finished results has status found or not_found. Use GET /api/employees/bulk-verify/{task_id} to check progress. Task status can be pending, completed, or failed. This call allows 5 tasks in progress at one time. |
| `lookups.companyServices` | `quickenrich.api.lookups.companyServices` | `read` | Without `q`, returns top services by popularity (`value` + `count`). With `q`, autocomplete search. No API key required. |
| `lookups.countries` | `quickenrich.api.lookups.countries` | `read` | ISO 2-letter country codes for Contact/Company Finder filters. No API key required. |
| `lookups.employeeBands` | `quickenrich.api.lookups.employeeBands` | `read` | Return the allowed employee-count range strings for company and contact filter requests. |
| `lookups.employeeRanges` | `quickenrich.api.lookups.employeeRanges` | `read` | Allowed values for `number_of_employees`. Alias: `/api/lookups/employee-bands`. No API key required. |
| `lookups.industries` | `quickenrich.api.lookups.industries` | `read` | Allowed values for Contact Finder `industry_linkedin`. No API key required. |
| `lookups.press` | `quickenrich.api.lookups.press` | `read` | Return press category names for company and contact filters. |
| `lookups.regions` | `quickenrich.api.lookups.regions` | `read` | Allowed region/state values for Contact Finder and Company Finder `region_code` filters. Each item has `region_code` (the abbreviation to send, from `statesregions.state_abbrev` where `include = 1`) and `full_state` (the display name). No API key required. |
| `lookups.revenueRanges` | `quickenrich.api.lookups.revenueRanges` | `read` | Allowed values for `revenue`. No API key required. |
| `lookups.technologies` | `quickenrich.api.lookups.technologies` | `read` | Return technology names usable in company and contact filter searches. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/quickenrich

## License

Apache-2.0
