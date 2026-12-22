# @corsair-dev/dropleads

Search for leads and companies, enrich profiles, find work email and phone numbers, and verify email addresses.

## Install

```bash
pnpm add @corsair-dev/dropleads
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `companies.count` | `dropleads.api.companies.count` | `read` | Get the total number of companies matching filters. Does not consume credits. |
| `companies.enrich` | `dropleads.api.companies.enrich` | `destructive` | Get full company records by domain or company name. DropLeads charges credits per match. Submit at most 50 domains and names in total. |
| `companies.preview` | `dropleads.api.companies.preview` | `read` | Preview a small sample of companies matching filters. No credits charged. |
| `companies.search` | `dropleads.api.companies.search` | `destructive` | Search for companies using filters. The public reference describes charges for returned companies. |
| `credits.getBalance` | `dropleads.api.credits.getBalance` | `read` | Get the current credit balance from the unified V2 credits table. |
| `emails.find` | `dropleads.api.emails.find` | `destructive` | Find a work email for a person given their name and company information. Required fields: `first_name`, `last_name`, and at least one of `company_domain` or `company_name`. Credits: 1 credit per successful lookup. No credits charged when status is `not_found`. |
| `emails.verify` | `dropleads.api.emails.verify` | `destructive` | Verify the deliverability of a single email address. Required fields: `email` Credits: 0.1 credits for `valid` or `invalid` results. No credits charged for `catch_all` or `unknown`. |
| `people.bulkEnrich` | `dropleads.api.people.bulkEnrich` | `destructive` | Enrich up to 10 people in a single request. Each match is verified individually. Deducts 0.2 credits per verified lead. |
| `people.count` | `dropleads.api.people.count` | `read` | Get the total number of contacts matching filters. Does not consume credits. |
| `people.enrich` | `dropleads.api.people.enrich` | `destructive` | Enrich a single person. Runs email verification and returns the record only if the email is verified. Deducts 0.2 credits per verified lead. At least one identifier is required: `id` (lead ID from search), LinkedIn URL alone, email + organization, or name + organization/domain. |
| `people.estimateExportCost` | `dropleads.api.people.estimateExportCost` | `read` | Check the credit cost before saving/exporting leads by count or by explicit lead IDs. Does not consume credits. |
| `people.search` | `dropleads.api.people.search` | `read` | Search for contacts using filters. Returns masked data (no email/phone revealed). Does not consume credits. |
| `people.simpleBulkEnrich` | `dropleads.api.people.simpleBulkEnrich` | `destructive` | Enrich up to 10 people without email verification. Deducts 0.2 credits per lead. Each item in `details` accepts `id` (lead ID from search) as the fastest identifier, or LinkedIn URL, email + organization, or name + organization/domain. |
| `people.simpleEnrich` | `dropleads.api.people.simpleEnrich` | `destructive` | Enrich a single person without email verification - returns the match directly. Deducts 0.2 credits per lead. At least one identifier is required: `id` (lead ID from search), LinkedIn URL alone, email + organization, or name + organization/domain. |
| `phones.findMobile` | `dropleads.api.phones.findMobile` | `destructive` | Find a mobile phone number for a person using their LinkedIn profile URL. Required fields: `linkedin_url` Credits: 3 credits per successful lookup. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dropleads

## License

Apache-2.0
