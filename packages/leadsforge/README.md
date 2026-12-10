# @corsair-dev/leadsforge

Search and enrich business contacts and companies with LeadsForge.

## Install

```bash
pnpm add @corsair-dev/leadsforge
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getBalance` | `leadsforge.api.account.getBalance` | `read` | Returns the available credits, the credits currently reserved by running requests and jobs, and your account's own per-unit prices for email, phone and LinkedIn enrichment, lookalike companies, company followers, maps discovery and maps owner email and phone. Prices are set per account, so read them here rather than assuming defaults. availableCredits is capped by the API key owner's own credit limit and does not subtract reservedCredits. reservedCredits covers the whole account, so availableCredits minus reservedCredits is an estimate of what you can spend right now. Searches, counts and lookalike previews past their monthly free allowance cost a fixed price per call, not listed here. |
| `enrichment.findEmail` | `leadsforge.api.enrichment.findEmail` | `read` | Find one work email by person ID, LinkedIn URL or name and company. At most one emailEnrichmentPrice. No charge for a miss or a value obtained in the last 30 days. |
| `enrichment.findPhone` | `leadsforge.api.enrichment.findPhone` | `read` | Find one phone number by person ID, LinkedIn URL or name and company. At most one phoneNumberEnrichmentPrice. No charge for a miss or a value obtained in the last 30 days. |
| `enrichment.getJob` | `leadsforge.api.enrichment.getJob` | `read` | Returns the status and counters of an enrichment job: status is in_progress, then completed, or failed when it could not finish (a job in which every person failed still ends completed). processed counts the people handled so far, succeeded those with a value found, and failed every person without a value, so people whose value was simply not found count as failed too; the status of each result tells not_found from failed. When a job fails, people it had not reached count as processed and failed but get no result and no webhook, so the results list has fewer entries than total. consumedCredits is set when the job finishes and is absent while it is 0; reservedCredits stays at the amount held at start. Poll it until the status is final, then read enrichment.listResults. Requires the job ID returned when the job was created. |
| `enrichment.listJobs` | `leadsforge.api.enrichment.listJobs` | `read` | Lists your enrichment jobs, most recent first. Use the filters (status, channel, clientRequestID, from/to) to recover a job whose ID you lost. Requires limit. |
| `enrichment.listResults` | `leadsforge.api.enrichment.listResults` | `read` | Pages through the per-person results of an enrichment job, each with status succeeded, failed or not_found and the echoed input. On succeeded the found value is in payload: payload.email (email jobs), payload.phoneNumber (phone jobs) or payload.linkedinURL (LinkedIn jobs); payload is absent on not_found and failed, and a failed result carries the reason in error. person holds the matched person's name, job title, company and location when known; for a person Leadsforge could not match it carries only the name and company you sent, or is absent. total counts the results recorded so far. Requires the job ID and limit (1-500). |
| `enrichment.startEmails` | `leadsforge.api.enrichment.startEmails` | `destructive` | Find work emails for up to 25 people. Reserves at most 25 times emailEnrichmentPrice and charges per new match. Poll enrichment.getJob and enrichment.listResults. |
| `enrichment.startLinkedIn` | `leadsforge.api.enrichment.startLinkedIn` | `destructive` | Find LinkedIn profiles for up to 25 people. Reserves at most 25 times linkedinEnrichmentPrice and charges per new match. Poll enrichment.getJob and enrichment.listResults. |
| `enrichment.startPhones` | `leadsforge.api.enrichment.startPhones` | `destructive` | Find phone numbers for up to 25 people. Reserves at most 25 times phoneNumberEnrichmentPrice and charges per new match. Poll enrichment.getJob and enrichment.listResults. |
| `followers.getJob` | `leadsforge.api.followers.getJob` | `read` | Returns the status and counters of a company followers job: status is in_progress, then completed, failed or no_results. Poll it until the status is final, then read GET /company-followers/jobs/{jobID}/results. Requires the job ID returned when the job was created. |
| `followers.listCountries` | `leadsforge.api.followers.listCountries` | `read` | Returns the country values accepted by countries on followers.start. |
| `followers.listDepartments` | `leadsforge.api.followers.listDepartments` | `read` | Returns the department values accepted by departments on followers.start. |
| `followers.listJobs` | `leadsforge.api.followers.listJobs` | `read` | Lists your company followers jobs, most recent first. Use the filters (status, clientRequestID, from/to) to recover a job whose ID you lost. Requires limit. |
| `followers.listJobTitles` | `leadsforge.api.followers.listJobTitles` | `read` | Pages through the job title values accepted by jobTitles on followers.start; search narrows the list. page starts at 1, page_size is 1-20; if page or page_size is missing, the whole list is returned unpaged. |
| `followers.listLevels` | `leadsforge.api.followers.listLevels` | `read` | Returns the seniority level values accepted by levels on followers.start. |
| `followers.listMetros` | `leadsforge.api.followers.listMetros` | `read` | Returns the metro area values accepted by metros on followers.start. |
| `followers.listResults` | `leadsforge.api.followers.listResults` | `read` | Pages through the followers collected by a company followers job. Requires the job ID; limit is 1-500 and defaults to 50. |
| `followers.listStates` | `leadsforge.api.followers.listStates` | `read` | Returns the state and region values accepted by states on followers.start. |
| `followers.start` | `leadsforge.api.followers.start` | `destructive` | Collect followers for a LinkedIn company page and create a Leadsforge list. Poll followers.getJob and followers.listResults. At most 100 times the account companyFollowersPrice. |
| `followersV2.draftFilters` | `leadsforge.api.followersV2.draftFilters` | `read` | Turn an audience description into proposed LinkedIn filters for a v2 follower search. Free. |
| `followersV2.getJob` | `leadsforge.api.followersV2.getJob` | `read` | Returns the status and progress of a v2 company followers job. Poll it until the status is final, then read the results. Requires the job ID returned when the job was created. |
| `followersV2.listFilters` | `leadsforge.api.followersV2.listFilters` | `read` | Every filter a v2 search can use in icpFilters. Mode "free" takes any text (job titles); the other modes take values by id. Ids are LinkedIn's own, so a LinkedIn id that is not listed (a city, an industry) works too. |
| `followersV2.listResults` | `leadsforge.api.followersV2.listResults` | `read` | Returns the followers collected by a v2 job, paginated with offset and limit (default 100, max 500). Requires the job ID returned when the job was created. |
| `followersV2.start` | `leadsforge.api.followersV2.start` | `destructive` | Collect followers of a LinkedIn company page with the v2 filters. Poll followersV2.getJob and followersV2.listResults. At most 100 times the account companyFollowersPrice. |
| `lookalikes.listDepartments` | `leadsforge.api.lookalikes.listDepartments` | `read` | Returns the department values that search.findPeople accepts in leadDepartments (the same list as GET /search/filters/departments), to target people at lookalike companies. |
| `lookalikes.listEmployeeRanges` | `leadsforge.api.lookalikes.listEmployeeRanges` | `read` | Returns the employee range values accepted by employeeRanges on POST /lookalikes/search and POST /lookalikes/preview. |
| `lookalikes.listFundingStages` | `leadsforge.api.lookalikes.listFundingStages` | `read` | Returns the funding stage values accepted by fundingStages on /lookalikes/preview and /lookalikes/search. Case is ignored and spaces and hyphens count as underscores, so "Series A" and "series-a" both mean series_a. |
| `lookalikes.listLocations` | `leadsforge.api.lookalikes.listLocations` | `read` | Returns the country ISO 3166-1 alpha-2 codes and region IDs accepted by locations on POST /lookalikes/search and POST /lookalikes/preview; send each as {"type": "country" or "region", "id": ...}. The order of the list is not significant. |
| `lookalikes.listSeniorities` | `leadsforge.api.lookalikes.listSeniorities` | `read` | Returns the seniority values that search.findPeople accepts in leadSeniorities (the same list as GET /search/filters/seniorities), to target people at lookalike companies. |
| `lookalikes.preview` | `leadsforge.api.lookalikes.preview` | `read` | Preview companies similar to up to 10 domains. Uses one free monthly preview or the account’s fixed per-preview charge after the allowance. |
| `lookalikes.search` | `leadsforge.api.lookalikes.search` | `read` | Find companies similar to up to 10 domains. Reserve at most 100 times companyLookalikePrice per call and pay only for companies returned. Use a different idempotency key for each page. |
| `maps.getJob` | `leadsforge.api.maps.getJob` | `read` | Returns the status of a local business search job: status is in_progress, then completed, failed or no_results. Requires the job ID returned when the job was created. |
| `maps.getOwnerJob` | `leadsforge.api.maps.getOwnerJob` | `read` | Returns the status of an owner enrichment job: status is in_progress, then completed, failed or no_results. While in progress, processed counts the businesses whose owner search has finished. Requires the job ID returned when the job was created. |
| `maps.listCategories` | `leadsforge.api.maps.listCategories` | `read` | Returns the Google Maps category names accepted by categories on maps.startSearch, which restricts results to these categories. Search free text with keywords instead. |
| `maps.listJobs` | `leadsforge.api.maps.listJobs` | `read` | Lists your local business search jobs, most recent first. Use the filters (status, clientRequestID, from/to) to recover a job whose ID you lost. Requires limit. |
| `maps.listOwnerJobs` | `leadsforge.api.maps.listOwnerJobs` | `read` | Lists your owner enrichment jobs, most recent first. Use the filters (status, clientRequestID, from/to) to recover a job whose ID you lost. Requires limit. |
| `maps.listOwnerResults` | `leadsforge.api.maps.listOwnerResults` | `read` | Pages through the owners found for the job's businesses, each carrying the businessID it belongs to. Owners are added as each business's search finishes, so the page is readable while the job runs; email and phone statuses settle once the job status is completed. Requires the job ID; limit is up to 200 and defaults to 50. |
| `maps.listResults` | `leadsforge.api.maps.listResults` | `read` | Pages through the businesses found by a search job. Read the results once the job status is final. Requires the job ID; limit is up to 200 and defaults to 50, offset is up to 5000. Pass businessIDs from this page to maps.startOwnerEnrichment. |
| `maps.startOwnerEnrichment` | `leadsforge.api.maps.startOwnerEnrichment` | `destructive` | Find owners from one Maps search. Corsair caps each call at 25 businesses. Provide wantEmail, wantPhone, or both. For fresh searches, the worst case is 25 times maxResults (up to 8) times the sum of the requested mapsOwnerEmailPrice and mapsOwnerPhonePrice. Missing email or phone for reused owners is still looked up and charged at the same prices, so consumedCredits can exceed reservedCredits. A concurrent owner job on the same search returns 409. Poll maps.getOwnerJob and maps.listOwnerResults. |
| `maps.startSearch` | `leadsforge.api.maps.startSearch` | `destructive` | Find local businesses near the coordinates and create a Leadsforge list. Poll maps.getJob and maps.listResults. At most 100 times mapsDiscoveryPrice. |
| `salesNavigator.count` | `leadsforge.api.salesNavigator.count` | `read` | Count matches for a LinkedIn Sales Navigator search URL. Free. |
| `salesNavigator.getJob` | `leadsforge.api.salesNavigator.getJob` | `read` | Fetch Sales Navigator scrape job status. |
| `salesNavigator.start` | `leadsforge.api.salesNavigator.start` | `destructive` | Collect leads matching a LinkedIn Sales Navigator or classic people-search URL and save a Leadsforge list. At most 100 credits, one per lead. Poll salesNavigator.getJob. |
| `search.countPeople` | `leadsforge.api.search.countPeople` | `read` | Count people matching the requested filters. Costs one free monthly count or the account’s fixed per-count charge after its allowance. Counts can be estimated with maxContactsPerCompany. |
| `search.findPeople` | `leadsforge.api.search.findPeople` | `read` | Start a search for people matching the requested filters, with up to 1,000 results per page. Larger pages use fewer charged page requests for the same number of results. Each successful cursor page consumes a separate search allowance unit or incurs the account’s fixed per-search charge once the allowance is used. The cursor is valid for 20 minutes, with up to 1,000 people per search. |
| `search.listCompanyTypes` | `leadsforge.api.search.listCompanyTypes` | `read` | Returns the company type values accepted by companyTypes on search.findPeople; send the id. The list is unordered. UNKNOWN selects companies with no type on record; in exclude it keeps only companies that have one. |
| `search.listDepartments` | `leadsforge.api.search.listDepartments` | `read` | Returns the department values accepted by leadDepartments on search.findPeople. |
| `search.listFundingTypes` | `leadsforge.api.search.listFundingTypes` | `read` | Returns the funding type values accepted by companyFundingRounds on search.findPeople; send the id. An unknown id is rejected with 400, so take ids from this list. The list is unordered. UNKNOWN selects companies with no funding on record; in exclude it keeps only companies that have one. |
| `search.listIndustries` | `leadsforge.api.search.listIndustries` | `read` | Searches the industry values accepted by companyIndustries on search.findPeople. Use the values as returned. Requires limit (1-100); search narrows the list. |
| `search.listRevenueRanges` | `leadsforge.api.search.listRevenueRanges` | `read` | Returns the revenue range values accepted by companyRevenueRanges on search.findPeople; send the value. |
| `search.listSeniorities` | `leadsforge.api.search.listSeniorities` | `read` | Returns the seniority values accepted by leadSeniorities on search.findPeople. |
| `search.suggestLocations` | `leadsforge.api.search.suggestLocations` | `read` | Resolves a location string (e.g. a foreign or misspelled region name) to location values that work in the leadLocations filter. Returns region-level suggestions ranked by relevance; only values that actually match people are returned. Use it to normalize location values before search.findPeople or search.countPeople instead of guessing a value that silently matches nothing. Send the location string in search; without it the list is empty. limit defaults to 5 and is capped at 25. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/leadsforge

## License

Apache-2.0
