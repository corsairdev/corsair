# @corsair-dev/theirstack

TheirStack jobs, company searches, technographics, lists and notifications (50 operations).

## Install

```bash
pnpm add @corsair-dev/theirstack
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `apiKeys.getMemberUsage` | `theirstack.api.apiKeys.getMemberUsage` | `read` | List One Member'S Api Keys Before Removing Them. |
| `apiKeys.listUsage` | `theirstack.api.apiKeys.listUsage` | `read` | Every active key of the current team, with the calls it made over the usage window and whether the member who created it still belongs to the workspace. Key (token) strings are never returned. |
| `appUrls.generate` | `theirstack.api.appUrls.generate` | `read` | Build a deep link into the TheirStack app for a given resource and return it as `{"url": ...}`. Pick the resource with the `type` field: `company_list` (view a list), `job_search` / `company_search` (open a search from the same filters a job or company search takes), `saved_search` (open a saved search), or `webhook` (view a webhook). Search links (`job_search` / `company_search`) are workspace-independent — the encoded query opens against whoever's session loads it, so the link is portable when shared. The other types point at a workspace-specific resource and include the workspace, which is taken from the authenticated caller, so it is never passed in. |
| `billing.getBalance` | `theirstack.api.billing.getBalance` | `read` | Retrieve how many credits your team has, has used and has left, and when the earliest of them expire. Checking the balance costs no credits. |
| `catalog.listLocations` | `theirstack.api.catalog.listLocations` | `read` | Search for geographic locations by name or ID to retrieve standardized location data including city, region, and country. Use the location IDs in the job_location_or and job_location_not filters of a job search to filter by city or region. When you search by name, locations with more job postings in the last year come first, so the first result is usually the one to use in a job search filter. Name searches leave out third-order and smaller administrative divisions (ADM3, ADM4, ADM5, ADMD) unless you ask for them with feature_code. |
| `companies.count` | `theirstack.api.companies.count` | `read` | Count the companies that match a search, without returning any company. It takes the same filters as [Search Companies](https://theirstack.com/en/docs/api-reference/companies/search_companies_v1), so you can size a market or check a filter before you pay for the records. |
| `companies.listBuyingIntents` | `theirstack.api.companies.listBuyingIntents` | `read` | Get Company Buying Intents. |
| `companies.listTechnologies` | `theirstack.api.companies.listTechnologies` | `read` | Get Company Technographics. |
| `companies.search` | `theirstack.api.companies.search` | `read` | Search and filter companies by firmographics (industry, country, employee count, revenue), funding, the technologies they use (technographics) and hiring signals (the roles and technologies they are hiring for). Use it to find the companies that match a profile, such as the companies in a country that use a technology or are hiring for a role. Returns the matching companies along with the jobs and technology objects that matched the filters you passed. |
| `companyLists.addByFilter` | `theirstack.api.companyLists.addByFilter` | `write` | Add Companies To List. |
| `companyLists.addToMany` | `theirstack.api.companyLists.addToMany` | `write` | Add Companies To Multiple Lists. |
| `companyLists.create` | `theirstack.api.companyLists.create` | `write` | Create an empty company list for the team. Add companies to it afterwards by their company IDs. |
| `companyLists.delete` | `theirstack.api.companyLists.delete` | `destructive` | Permanently delete a company list by ID. Only the list goes: the companies in it, and any other list that holds them, are not affected. Only the list's owner can delete it, and the 'Companies seen' list can't be deleted. |
| `companyLists.duplicate` | `theirstack.api.companyLists.duplicate` | `write` | Duplicate Company List. |
| `companyLists.get` | `theirstack.api.companyLists.get` | `read` | Get one of the team's company lists by ID: its name, owner, type, creation date and number of companies. The companies themselves are not included. |
| `companyLists.list` | `theirstack.api.companyLists.list` | `read` | Retrieve all company lists for the current team including list name, company count, and creation date. Use it to find a list's ID before reading its companies, adding companies to it or renaming it. |
| `companyLists.listCompanies` | `theirstack.api.companyLists.listCompanies` | `read` | Get Companies In A List. |
| `companyLists.removeCompanies` | `theirstack.api.companyLists.removeCompanies` | `destructive` | Remove Companies From List. |
| `companyLists.rename` | `theirstack.api.companyLists.rename` | `write` | Give one of the team's company lists a new name. The 'Companies seen' list can't be renamed. |
| `credits.getRevealsSummary` | `theirstack.api.credits.getRevealsSummary` | `read` | Get Revealed Records Summary. |
| `credits.getUsageFacets` | `theirstack.api.credits.getUsageFacets` | `read` | List Credit Usage Sources. |
| `credits.listUsage` | `theirstack.api.credits.listUsage` | `read` | Get Daily Credit Usage. |
| `datasets.createCredentials` | `theirstack.api.datasets.createCredentials` | `destructive` | Generate Dataset Credentials. |
| `datasets.list` | `theirstack.api.datasets.list` | `read` | List the datasets available to your team (jobs, companies and technographics), updated daily in Parquet format, with the latest download URLs for bulk data access. |
| `emailPreferences.get` | `theirstack.api.emailPreferences.get` | `read` | Get Email Preferences. |
| `emailPreferences.update` | `theirstack.api.emailPreferences.update` | `write` | Update Email Preferences. |
| `jobs.count` | `theirstack.api.jobs.count` | `read` | Count the jobs that match a search, and the companies they belong to, without returning any job. It takes the same filters as [Search Jobs](https://theirstack.com/en/docs/api-reference/jobs/search_jobs_v1), so you can size a market or check a filter before you pay for the records. |
| `jobs.search` | `theirstack.api.jobs.search` | `read` | Search and filter job postings collected from company career sites and job boards. Filter by job title, keywords in the job description, company (name, domain or LinkedIn URL), location and country, technology and tech stack, salary, seniority, remote/hybrid, employment type, and posting date. Use it to find open roles, to see which companies are hiring for a role or a technology, or to follow the hiring of specific companies. |
| `requests.count` | `theirstack.api.requests.count` | `read` | Retrieve the daily count of API requests made by your team within a specified date range. Filter by types, exact endpoint path, origin, API key or search_pattern_key. credit_start_datetime/credit_end_datetime selects requests by charge date and suppresses request-date defaults; returned buckets still use the actual request date. credit_types selects positive API or Company credit charges. min_credits_consumed/max_credits_consumed bound the total (api + ui) credits a request consumed, matching the filter on the request list. |
| `requests.getAnalytics` | `theirstack.api.requests.getAnalytics` | `read` | Get Daily Request Analytics. |
| `requests.getFacetMetrics` | `theirstack.api.requests.getFacetMetrics` | `read` | Get Usage Per Request Filter Value. |
| `requests.list` | `theirstack.api.requests.list` | `read` | List your team's individual API and app requests in a time range. Each request reports how many credits it consumed (api_credits, ui_credits), its response time (duration, in seconds), HTTP status code, endpoint type and the number of records returned. Use it to inspect per-request consumption and latency. Set group_by=search_pattern to return named summaries in groups, with an empty data list. Search patterns group requests with the same stable filters and includes credits, records, company domain sends and deduplication coverage. The date range selects when requests ran. Filter by types, exact endpoint path, origin, API key or search_pattern_key. Use credit_start_datetime/credit_end_datetime to find requests charged in that window even if they ran earlier; no request-date defaults apply in charge-window mode, and metadata.total_results reports matching requests. Unlinked charges have no request to return. Otherwise defaults to the last 5 days. |
| `requests.listFacets` | `theirstack.api.requests.listFacets` | `read` | List Request Filter Values. |
| `savedSearches.archive` | `theirstack.api.savedSearches.archive` | `write` | Archive Saved Search. |
| `savedSearches.create` | `theirstack.api.savedSearches.create` | `write` | Save a job or company search so you can run it again, open it in the app or attach a webhook to it. The body takes the same filters as the job or company search. Saving costs no credits, and a name is generated from the filters when none is given. |
| `savedSearches.get` | `theirstack.api.savedSearches.get` | `read` | Get one of the team's saved searches by ID: its name, type, filters, email alert settings and whether a webhook is active on it. |
| `savedSearches.list` | `theirstack.api.savedSearches.list` | `read` | Retrieve all active saved searches of the current team, including search filters, type, and creation date. Archived searches are left out, and so are the ones that hold a sales signal's filters, which you can still read by ID. Filter by user IDs or search type and sort by name, created, or updated date. |
| `savedSearches.update` | `theirstack.api.savedSearches.update` | `write` | Change a saved search's name, filters, type or email alert. Only the fields you send change. New filters also change what any webhook on this saved search delivers from then on. The saved search of a sales signal is refused; change its filters from the signal. |
| `webhookSubscriptions.archive` | `theirstack.api.webhookSubscriptions.archive` | `destructive` | Archive a webhook by its ID to permanently stop event delivery and remove it from the active webhook list. Archived webhooks and their event history are retained for reference but will no longer trigger notifications. |
| `webhookSubscriptions.create` | `theirstack.api.webhookSubscriptions.create` | `destructive` | Create a webhook on a saved search: each new record the search matches is sent as an HTTP POST to the URL you give, and every record sent consumes credits. Use it when the user wants new matches delivered to their own system. Check the URL first with a test event. |
| `webhookSubscriptions.get` | `theirstack.api.webhookSubscriptions.get` | `read` | Retrieve the full details of a specific webhook by its ID including configuration, status, target URL, event type, linked saved search, and creation timestamp. Use this to inspect or debug a webhook setup. |
| `webhookSubscriptions.getEventCount` | `theirstack.api.webhookSubscriptions.getEventCount` | `read` | Count Webhook Events. |
| `webhookSubscriptions.getTotalEventCount` | `theirstack.api.webhookSubscriptions.getTotalEventCount` | `read` | Count Webhook Events Per Day. |
| `webhookSubscriptions.list` | `theirstack.api.webhookSubscriptions.list` | `read` | Retrieve all webhooks configured for your team including their status, target URL, event type, and linked saved search. Archived webhooks are excluded unless you pass include_archived=true. Use this to monitor your webhook integrations. |
| `webhookSubscriptions.listEvents` | `theirstack.api.webhookSubscriptions.listEvents` | `read` | Retrieve a paginated list of all events triggered for a specific webhook including delivery status, payload, and timestamps. Filter by event status to find failed deliveries that may need to be retried. |
| `webhookSubscriptions.listEventTypes` | `theirstack.api.webhookSubscriptions.listEventTypes` | `read` | List Webhook Event Types. |
| `webhookSubscriptions.retryEvents` | `theirstack.api.webhookSubscriptions.retryEvents` | `destructive` | Retry Webhook Events. |
| `webhookSubscriptions.sendTest` | `theirstack.api.webhookSubscriptions.sendTest` | `destructive` | Send a test event to verify connectivity and payload handling. Either provide a webhook_id to test an existing webhook (with optional url/secret overrides), or provide url and event_type directly to test before creating a webhook. |
| `webhookSubscriptions.setStatus` | `theirstack.api.webhookSubscriptions.setStatus` | `destructive` | Pause Or Resume A Webhook. |
| `webhookSubscriptions.update` | `theirstack.api.webhookSubscriptions.update` | `destructive` | Replace a webhook's settings: target URL, saved search, description, one event per company, and daily event limit. Send every setting you want to keep, because one left out goes back to its default (no daily limit, for example), so read the webhook first. The signing secret and the event types only change when sent. To pause or resume a webhook, change its status instead. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/theirstack

## License

Apache-2.0
