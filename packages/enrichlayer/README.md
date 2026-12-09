# @corsair-dev/enrichlayer

Enrich profiles, search companies and people, find contact details, and inspect job listings.

## Install

```bash
pnpm add @corsair-dev/enrichlayer
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `companies.findByName` | `enrichlayer.api.companies.findByName` | `read` | Search companies by name and get their domain, industry, size, and location. The response includes creditCost from X-EnrichLayer-Credit-Cost when supplied. The public reference does not publish a fixed price for this route. |
| `companies.findLogos` | `enrichlayer.api.companies.findLogos` | `read` | Search companies by name or domain and get matches with logo URLs. The response includes creditCost from X-EnrichLayer-Credit-Cost when supplied. The public reference does not publish a fixed price for this route. |
| `companies.get` | `enrichlayer.api.companies.get` | `read` | Cost: 1 credit / successful request, plus 1 credit with `use_cache=if-recent`, the default for new accounts. Get structured data of a Company Profile. Up to 15 credits with live_fetch=force and all five paid add-ons, plus 1 credit when the recent-cache charge applies. |
| `companies.getPicture` | `enrichlayer.api.companies.getPicture` | `read` | Cost: 0 credit / successful request. Get the profile picture of a company. Returns profile pictures from cached company profiles. |
| `companies.resolve` | `enrichlayer.api.companies.resolve` | `read` | Cost: 2 credits / successful request. Resolve a Company Profile from company name, domain name, and location. Credits are charged on any 200 response, including when no matching company is found and the result contains a null value. Enriching the matched profile adds 1 credit. |
| `companies.resolveId` | `enrichlayer.api.companies.resolveId` | `read` | Cost: 0 credit / successful request. Look up the vanity ID of a company by its numeric ID. |
| `companies.search` | `enrichlayer.api.companies.search` | `read` | Cost: 3 credits / Company URL. Search for companies that meet a set of criteria within Enrich Layer’s dataset of company profiles. This API endpoint can return at most 10,000,000 results per search. Each search expression for a parameter is limited to a maximum of 255 characters. Search expressions follow the Boolean Search Syntax. A standard page costs up to 300 credits at 100 results. A fresh or enriched page is limited to 10 results and costs up to 60 credits. |
| `credits.get` | `enrichlayer.api.credits.get` | `read` | Cost: 0 credit / successful request. Get your current credit balance. |
| `emails.checkDisposable` | `enrichlayer.api.emails.checkDisposable` | `read` | Cost: 0 credit / successful request. Check whether an email address belongs to a disposable email service. |
| `emails.findCandidates` | `enrichlayer.api.emails.findCandidates` | `read` | Find work email candidates for a person. Provide `full_name`, `first_name` or `last_name` together with `domain`. The response includes creditCost from X-EnrichLayer-Credit-Cost when supplied. The public reference does not publish a fixed price for this route. |
| `emails.findPersonal` | `enrichlayer.api.emails.findPersonal` | `read` | Cost: 1 credit / email returned. Find personal email addresses associated with a given social media profile. At most 10 results per call. Precise validation adds 1 credit per email, bringing the per-call maximum to 20 credits. |
| `emails.validate` | `enrichlayer.api.emails.validate` | `read` | Validate deliverability of an email address; when the domain resolves to a known company, a company enrichment summary is attached. Consumer mailboxes (isConsumer: true) get company: null. The response includes creditCost from X-EnrichLayer-Credit-Cost when supplied. The public reference does not publish a fixed price for this route. |
| `employees.count` | `enrichlayer.api.employees.count` | `read` | Cost: 1 credit / successful request. Get the total number of employees of a company. Returns employee counts from various sources. Up to 8 credits with a historical at_date, an estimated count, and use_cache=if-recent. |
| `employees.findByRole` | `enrichlayer.api.employees.findByRole` | `read` | Cost: 3 credits / successful request. Returns the profile of a person who most closely matches a specified role in a company. For instance, it can identify the "CTO" of "Apple". The endpoint returns a single result that represents the closest match. Credits are charged on any 200 response, including when no matching profile is found. For a detailed comparison, see the Employee Search Endpoint or the Person Search Endpoint. Enriching the matched profile adds 1 credit. |
| `employees.list` | `enrichlayer.api.employees.list` | `read` | Cost: 3 credits / employee returned. Get a list of employees of a Company. At most 100 results or 1,962 credits with title filtering, locality, sorting, and numeric ID resolution. Fresh or enriched pages are capped at 10 results. |
| `employees.search` | `enrichlayer.api.employees.search` | `read` | Find employees at a company using a Boolean keyword expression. The vendor response may include next_page, but this search does not document a continuation parameter. Use employees.list for paginated employee lists. At most 100 results or 312 credits with locality and numeric ID resolution. Enriched pages are capped at 10 results. |
| `jobs.count` | `enrichlayer.api.jobs.count` | `read` | Cost: 2 credits / successful request. Count the number of jobs posted by a company. |
| `jobs.get` | `enrichlayer.api.jobs.get` | `read` | Cost: 2 credits / successful request. Get structured data of a Job Profile. |
| `jobs.list` | `enrichlayer.api.jobs.list` | `read` | Cost: 2 credits / successful request. List jobs posted by a company. |
| `people.get` | `enrichlayer.api.people.get` | `read` | Cost: 1 credit / successful request, plus 1 credit with `use_cache=if-recent`, the default for new accounts. Get structured data of a Person Profile. Up to 14 fixed credits with live_fetch=force and four fixed add-ons, plus 1 credit when the recent-cache charge applies and 1 per personal email or phone number returned. The vendor gives no cap on those results. |
| `people.getPicture` | `enrichlayer.api.people.getPicture` | `read` | Cost: 0 credit / successful request. Get the profile picture of a person. Returns profile pictures from cached people profiles. |
| `people.identify` | `enrichlayer.api.people.identify` | `read` | Look up a person by any identifier: an email address, a profile username or URL, or a Facebook, Twitter/X, or GitHub username or profile URL. One of them is required; if several are given, only the first in this order is used: github, email, profile, facebook, twitter. The response includes creditCost from X-EnrichLayer-Credit-Cost when supplied. The public reference does not publish a fixed price for this route. |
| `people.resolve` | `enrichlayer.api.people.resolve` | `read` | Cost: 2 credits / successful request. Look up a person with a name and company information. Credits are charged by default even when no match is found; use `similarity_checks=skip` to avoid charges on null results. Enriching the matched profile adds 1 credit. |
| `people.resolveByEmail` | `enrichlayer.api.people.resolveByEmail` | `read` | Cost: 3 credits / successful request. Resolve a person profile from an email address. Works with both personal and work email addresses. Credits are charged by default (`lookup_depth=deep`) even when no match is found; use `lookup_depth=superficial` to avoid charges on null results. Enriching the matched profile adds 1 credit. |
| `people.resolveByPhone` | `enrichlayer.api.people.resolveByPhone` | `read` | Cost: 3 credits / successful request. No credits are charged when no social media profiles are found. Find social media profiles from a contact phone number. |
| `people.search` | `enrichlayer.api.people.search` | `read` | Cost: 3 credits / Profile URL. Search for people who meet a set of criteria within Enrich Layer’s dataset of people profiles. This API endpoint can return at most 10,000,000 results per search. Each search expression for a parameter is limited to a maximum of 255 characters. Search expressions follow the Boolean Search Syntax. A standard page costs up to 300 credits at 100 results. A fresh or enriched page is limited to 10 results and costs up to 60 credits. |
| `phones.findPersonal` | `enrichlayer.api.phones.findPersonal` | `read` | Cost: 1 credit / contact number returned. Find personal phone numbers associated with a given social media profile. At most 10 results and 10 credits per call. |
| `schools.get` | `enrichlayer.api.schools.get` | `read` | Cost: 1 credit / successful request. Get structured data of a School Profile. The 1-credit profile costs 2 credits with use_cache=if-recent or 10 with live_fetch=force. The conservative maximum with both charges is 11 credits. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/enrichlayer

## License

Apache-2.0
