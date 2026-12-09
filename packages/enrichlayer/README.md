# @corsair-dev/enrichlayer

Enrich profiles, search companies and people, find contact details, and inspect job listings.

## Install

```bash
pnpm add @corsair-dev/enrichlayer
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `companies.findLogos` | `enrichlayer.api.companies.findLogos` | `read` | Search companies by name or domain and get matches with logo URLs. Enrich Layer reports the charge in X-EnrichLayer-Credit-Cost. The public OpenAPI does not list a fixed credit cost for this operation. |
| `companies.get` | `enrichlayer.api.companies.get` | `read` | Cost: 1 credit / successful request, plus 1 credit with `use_cache=if-recent`, the default for new accounts. Get structured data of a Company Profile. |
| `companies.getPicture` | `enrichlayer.api.companies.getPicture` | `read` | Cost: 0 credit / successful request. Get the profile picture of a company. Returns profile pictures from cached company profiles. |
| `companies.resolve` | `enrichlayer.api.companies.resolve` | `read` | Cost: 2 credits / successful request. Resolve a Company Profile from company name, domain name, and location. Credits are charged on any 200 response, including when no matching company is found and the result contains a null value. |
| `companies.resolveId` | `enrichlayer.api.companies.resolveId` | `read` | Cost: 0 credit / successful request. Look up the vanity ID of a company by its numeric ID. |
| `companies.search` | `enrichlayer.api.companies.search` | `read` | Cost: 3 credits / Company URL. Search for companies that meet a set of criteria within our exhaustive dataset of company profiles. This API endpoint can return at most 10,000,000 results per search. Each search expression for a parameter is limited to a maximum of 255 characters. Search expressions follow the Boolean Search Syntax. A standard page costs up to 300 credits at 100 results. A fresh or enriched page is limited to 10 results and costs up to 60 credits. |
| `credits.get` | `enrichlayer.api.credits.get` | `read` | Cost: 0 credit / successful request. Get your current credit balance. |
| `emails.checkDisposable` | `enrichlayer.api.emails.checkDisposable` | `read` | Cost: 0 credit / successful request. Check whether an email address belongs to a disposable email service. |
| `emails.findCandidates` | `enrichlayer.api.emails.findCandidates` | `read` | Find work email candidates for a person. Provide `full_name`, `first_name` or `last_name` together with `domain`. Enrich Layer reports the charge in X-EnrichLayer-Credit-Cost. The public OpenAPI does not list a fixed credit cost for this operation. |
| `emails.findPersonal` | `enrichlayer.api.emails.findPersonal` | `read` | Cost: 1 credit / email returned. Find personal email addresses associated with a given social media profile. This operation caps each call at 10 results and 10 credits. |
| `emails.validate` | `enrichlayer.api.emails.validate` | `read` | Validate deliverability of an email address; when the domain resolves to a known company, a company enrichment summary is attached. Consumer mailboxes (isConsumer: true) get company: null. Enrich Layer reports the charge in X-EnrichLayer-Credit-Cost. The public OpenAPI does not list a fixed credit cost for this operation. |
| `employees.count` | `enrichlayer.api.employees.count` | `read` | Cost: 1 credit / successful request. Get the total number of employees of a company. Returns employee counts from various sources. |
| `employees.findByRole` | `enrichlayer.api.employees.findByRole` | `read` | Cost: 3 credits / successful request. Returns the profile of a person who most closely matches a specified role in a company. For instance, it can identify the "CTO" of "Apple". The endpoint returns a single result that represents the closest match. Credits are charged on any 200 response, including when no matching profile is found. For a detailed comparison, see the [Employee Search Endpoint](#company-api-employee-search-endpoint) or the [Person Search Endpoint](#search-api-person-search-endpoint). |
| `employees.list` | `enrichlayer.api.employees.list` | `read` | Cost: 3 credits / employee returned. Get a list of employees of a Company. Each call is capped at 100 results or 1,962 credits with title filtering, locality, sorting, and numeric ID resolution. Fresh or enriched pages are capped at 10 results. |
| `employees.search` | `enrichlayer.api.employees.search` | `read` | Cost: 10 credits / successful request. Search employees of a target company by their job title. This API endpoint is syntactic sugar for the `role_search` parameter under the [Employee Listing Endpoint](#company-api-employee-listing-endpoint). For a detailed comparison, see the [Role Lookup Endpoint](#people-api-role-lookup-endpoint) or the [Person Search Endpoint](#search-api-person-search-endpoint). At most 100 results per call, costing up to 312 credits with locality and numeric ID resolution. Enriched pages are capped at 10 results. |
| `jobs.count` | `enrichlayer.api.jobs.count` | `read` | Cost: 2 credits / successful request. Count the number of jobs posted by a company. |
| `jobs.get` | `enrichlayer.api.jobs.get` | `read` | Cost: 2 credits / successful request. Get structured data of a Job Profile. |
| `jobs.list` | `enrichlayer.api.jobs.list` | `read` | Cost: 2 credits / successful request. List jobs posted by a company. |
| `people.get` | `enrichlayer.api.people.get` | `read` | Cost: 1 credit / successful request, plus 1 credit with `use_cache=if-recent`, the default for new accounts. Get structured data of a Person Profile. |
| `people.getPicture` | `enrichlayer.api.people.getPicture` | `read` | Cost: 0 credit / successful request. Get the profile picture of a person. Returns profile pictures from cached people profiles. |
| `people.resolve` | `enrichlayer.api.people.resolve` | `read` | Cost: 2 credits / successful request. Look up a person with a name and company information. Credits are charged by default even when no match is found; use `similarity_checks=skip` to avoid charges on null results. |
| `people.resolveByEmail` | `enrichlayer.api.people.resolveByEmail` | `read` | Cost: 3 credits / successful request. Resolve a person profile from an email address. Works with both personal and work email addresses. Credits are charged by default (`lookup_depth=deep`) even when no match is found; use `lookup_depth=superficial` to avoid charges on null results. |
| `people.resolveByPhone` | `enrichlayer.api.people.resolveByPhone` | `read` | Cost: 3 credits / successful request. No credits are charged when no social media profiles are found. Find social media profiles from a contact phone number. |
| `people.search` | `enrichlayer.api.people.search` | `read` | Cost: 3 credits / Profile URL. Search for people who meet a set of criteria within our exhaustive dataset of people profiles. This API endpoint can return at most 10,000,000 results per search. Each search expression for a parameter is limited to a maximum of 255 characters. Search expressions follow the Boolean Search Syntax. A standard page costs up to 300 credits at 100 results. A fresh or enriched page is limited to 10 results and costs up to 60 credits. |
| `phones.findPersonal` | `enrichlayer.api.phones.findPersonal` | `read` | Cost: 1 credit / contact number returned. Find personal phone numbers associated with a given social media profile. This operation caps each call at 10 results and 10 credits. |
| `schools.get` | `enrichlayer.api.schools.get` | `read` | Cost: 1 credit / successful request. Get structured data of a School Profile. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/enrichlayer

## License

Apache-2.0
