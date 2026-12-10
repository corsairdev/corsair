# @corsair-dev/blitzapi

Search and enrich people, companies, and jobs with BlitzAPI.

## Install

```bash
pnpm add @corsair-dev/blitzapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getKeyInfo` | `blitzapi.api.account.getKeyInfo` | `read` | Check API key validity, remaining records, rate limit per endpoint, result limits of the search endpoints, allowed endpoints, and active subscription plans. The key itself is never returned. Costs 0 records. |
| `account.listChangelog` | `blitzapi.api.account.listChangelog` | `read` | Public endpoint: no API key required. Returns changelog entries newest-first: breaking changes, new features, improvements, fixes, deprecations, and announcements. Use `days` to limit to recent changes and `limit` to cap the number of entries (default 50). Costs 0 records. |
| `companies.enrich` | `blitzapi.api.companies.enrich` | `read` | Retrieve a full company profile from a LinkedIn company URL. `company.mx` lists the MX records of the company domain, each with a `priority` and a `host`, lowest priority first, at most 10. It is `null` when the domain has no MX data yet and an empty list when the domain takes no mail. Costs 1 record on success and 0 when found is false. |
| `companies.getCountryDistribution` | `blitzapi.api.companies.getCountryDistribution` | `read` | Returns the distribution of a company's employees grouped by ISO 3166-1 alpha-2 country code. Counts people, not jobs: a person with several jobs at the company is counted once. When the company is unknown or has no current employees, `found` is `false` and the call costs 0 records. Costs 1 record on success and 0 when found is false. |
| `companies.getDepartmentDistribution` | `blitzapi.api.companies.getDepartmentDistribution` | `read` | Returns the distribution of a company's employees grouped by department. It counts current jobs, not people: a person with two current jobs at the company counts twice, so `total_employees` can be higher than on [Company Distribution by Country](https://docs.blitz-api.ai/api-reference/utilities/company-employment-distribution). Employees with no classified department are counted under "Other". When the company is unknown or has no current employees, `found` is `false` and the call costs 0 records. Costs 1 record on success and 0 when found is false. |
| `companies.match` | `blitzapi.api.companies.match` | `read` | Finds the company with the given name, domain or LinkedIn page URL; give at least one of the three. The domain is the most reliable field. Keywords and a location tell apart companies with the same name. Returns one record: `matched` with the company retained, `ambiguous` with up to 10 plausible candidates, or `not_found`. The confidence is a calibrated probability, and the thresholds are fixed: a match needs a confidence of 0.7 and a lead of 0.5 on the next candidate. Cost: 1 record when the answer is `matched` or `ambiguous`. No charge for `not_found`. |
| `companies.resolveDomain` | `blitzapi.api.companies.resolveDomain` | `read` | Convert a website domain into a Company LinkedIn URL. Uses one record for a match. |
| `companies.resolveLinkedIn` | `blitzapi.api.companies.resolveLinkedIn` | `read` | Get the email domain associated with a Company LinkedIn URL. Uses one record for a match. |
| `companies.tamByJobs` | `blitzapi.api.companies.tamByJobs` | `read` | Returns the distinct companies hiring for the matching jobs (deduplicated), each with its matched-jobs count. Optional job.min_per_company floors that count; when it filters heavily, a page may be partial, so keep paging until cursor is null. Cost: 1 record per result (max = max_results). Corsair caps each call at 100 results. |
| `companies.tamByPeople` | `blitzapi.api.companies.tamByPeople` | `read` | Returns the distinct companies whose current employees match the people and firmographic filters (deduplicated), each with its matched-people count. Takes the same filters as [Find People](https://docs.blitz-api.ai/api-reference/people-search/find-people), except `people.include_active_jobs` and `people.include_past_jobs`, which return 422 here since only current jobs count; `people.linkedin_url` and `people.min_per_company` are accepted here only. Optional people.min_per_company floors that count; when it filters heavily, a page may be partial, so keep paging until cursor is null. Cost: 1 record per result (max = max_results). Corsair caps each call at 100 results. |
| `feedback.send` | `blitzapi.api.feedback.send` | `destructive` | Send feedback, a bug report, a feature request, or praise directly to the Blitz team, about the Blitz API, data quality, the docs, or the MCP server. Every API key can call it, whatever routes the key has access to. Returns a confirmation that the feedback was recorded; it returns no ticket id and no reply. Cost: 0 records |
| `jobs.listCompanyJobs` | `blitzapi.api.jobs.listCompanyJobs` | `read` | List job postings at a single company from its LinkedIn company URL, with optional job-level filters. Corsair caps each call at 100 results. Costs 1 record per result, up to 100 records per call. |
| `jobs.search` | `blitzapi.api.jobs.search` | `read` | Search job postings across companies by job attributes, location, and company firmographics. Corsair caps each call at 100 results. Costs 1 record per result, up to 100 records per call. |
| `people.enrich` | `blitzapi.api.people.enrich` | `read` | Retrieve a professional's full profile and entire career history from their LinkedIn profile URL. Costs 1 record on success and 0 when found is false. |
| `people.findPhone` | `blitzapi.api.people.findPhone` | `read` | Retrieve one phone number from a LinkedIn profile URL: the mobile number if there is one, taken from the first job in profile order that has either (current or past). Costs 1 record on success and 0 when found is false. US only. Mobile and direct phone lookup requires a paid plan. |
| `people.findWorkEmail` | `blitzapi.api.people.findWorkEmail` | `read` | Retrieve a verified work email address from a LinkedIn profile URL. Costs 1 record on success and 0 when found is false. |
| `people.match` | `blitzapi.api.people.match` | `read` | Finds the person with the given last name. Each field that you add (first name, company, job title, keywords, location) makes the answer more exact; the company fields help the most. Returns one record: `matched` with the person retained, `ambiguous` with up to 10 plausible candidates, or `not_found`. The confidence is a calibrated probability, and the thresholds are fixed: a match needs a confidence of 0.8 and a lead of 0.5 on the next candidate. Past jobs are always searched. Cost: 1 record when the answer is `matched` or `ambiguous`. No charge for `not_found`. |
| `people.resolveEmail` | `blitzapi.api.people.resolveEmail` | `read` | Identify a professional and retrieve their full profile starting from a verified work email address. Costs 1 record on success and 0 when found is false. |
| `people.resolvePhone` | `blitzapi.api.people.resolvePhone` | `read` | Identify a professional and retrieve their full profile from a verified phone number. Costs 1 record on success and 0 when found is false. US numbers only. Phone numbers without a country code are interpreted as US numbers. |
| `privacy.listOptOuts` | `blitzapi.api.privacy.listOptOuts` | `read` | The people that your account received from Blitz, who asked to have their data deleted or not sold or shared, and who were removed in the last 90 days. Only the people your account received, and only the values your account received of each one. Each opt-out gives its `id`, the day the person made the request (`requested_at`), and the `action` you must take: `delete_and_suppress`, that is, delete the person's data that you received, and add these identifiers to your suppression list so that they do not come back into your CRM and your other systems. It gives no reason and nothing the person wrote. Blitz keeps a record of the opt-outs sent to your account, with when and how many times they were sent. Newest first. Read the next page with the `cursor` of the response, until it is null. Each opt-out keeps its `id`: store the ids you applied and skip them on the next call. LinkedIn URLs come as they are. Emails and phones come only as hashes: SHA-256 of the value, in lower-case hex. - Email: remove the spaces at the start and the end, put it in lower case, then hash. " Jane.Doe@Example.com " becomes "jane.doe@example.com", hash 86e0b9e56c17cc4d12387e1949b85053fbe73bc3ce5a1188713a9d300cc6133d. - Phone: write it in E.164 (+, country code, number, no space or sign), then hash. "+33 6 12 34 56 78" becomes "+33612345678", hash 42d573cfc315801d4cd8eddd5416b416a0bf298b9b9e12d6b07442c91db42bd8. A few numbers were sent without a country code, as digits only, and are hashed as digits only, so hash those contacts as the digits you received too. To match your CRM, hash each contact the same way and look for the hash. In Node.js: `crypto.createHash("sha256").update(email.trim().toLowerCase()).digest("hex")`. In Python: `hashlib.sha256(email.strip().lower().encode()).hexdigest()`. Cost: 0 records. Every API key can call it. |
| `search.findCompanies` | `blitzapi.api.search.findCompanies` | `read` | Find companies matching ICP criteria (industry, size, location, keywords). Corsair caps each call at 100 results. Costs 1 record per result, up to 100 records per call. |
| `search.findEmployees` | `blitzapi.api.search.findEmployees` | `read` | Search all employees at a single company by job title, job description, job level, department, and location. Corsair caps each call at 100 results. Costs 1 record per result, up to 100 records per call. |
| `search.findPeople` | `blitzapi.api.search.findPeople` | `read` | Search decision-makers across many companies in a single call. Each result is one person, and `experiences[]` holds only the position that matched your filters: a current or past job depending on `people.include_active_jobs` and `people.include_past_jobs`, as `job_is_current` says. The `headline` is built from that same position. For the full career, use people.enrich. Corsair caps each call at 100 results. Costs 1 record per result, up to 100 records per call. |
| `search.waterfall` | `blitzapi.api.search.waterfall` | `read` | Find the best decision-maker at a target company using a prioritized cascade hierarchy. Corsair caps each call at 100 results. Costs 1 record per result, up to 100 records per call. |
| `utils.getCurrentDate` | `blitzapi.api.utils.getCurrentDate` | `read` | Get the current server date and time. Costs zero records. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/blitzapi

## License

Apache-2.0
