# @corsair-dev/crustdata

Search and enrich Crustdata companies, people, jobs and web records and manage batches and watches with 70 operations.

## Install

```bash
pnpm add @corsair-dev/crustdata
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getCredits` | `crustdata.api.account.getCredits` | `read` | Get account credit balance. |
| `account.listEndpoints` | `crustdata.api.account.listEndpoints` | `read` | List endpoint permissions and rate limits. |
| `agentSearches.cancel` | `crustdata.api.agentSearches.cancel` | `destructive` | Cancel an agent search. |
| `agentSearches.events.list` | `crustdata.api.agentSearches.events.list` | `read` | Read the events of an agent search. |
| `agentSearches.get` | `crustdata.api.agentSearches.get` | `read` | Read an agent search. |
| `agentSearches.list` | `crustdata.api.agentSearches.list` | `read` | List your agent searches. |
| `agentSearches.run` | `crustdata.api.agentSearches.run` | `destructive` | Start an agent search. |
| `batches.get` | `crustdata.api.batches.get` | `destructive` | Get the status and download URLs for a batch job. |
| `batches.list` | `crustdata.api.batches.list` | `read` | List batch jobs for the authenticated account. |
| `batches.runCompanyEnrich` | `crustdata.api.batches.runCompanyEnrich` | `destructive` | Submit a batch company enrichment job. |
| `batches.runCompanyLiveSearch` | `crustdata.api.batches.runCompanyLiveSearch` | `destructive` | Submit a batch live company search job. |
| `batches.runCompanySearch` | `crustdata.api.batches.runCompanySearch` | `destructive` | Submit a batch company database search job. |
| `batches.runJobLiveSearch` | `crustdata.api.batches.runJobLiveSearch` | `destructive` | Submit a batch live job-listings search job. |
| `batches.runJobSearch` | `crustdata.api.batches.runJobSearch` | `destructive` | Submit a batch job-listings search job. |
| `batches.runPersonContactEnrich` | `crustdata.api.batches.runPersonContactEnrich` | `destructive` | Submit a batch person contact enrichment job. |
| `batches.runPersonEnrich` | `crustdata.api.batches.runPersonEnrich` | `destructive` | Submit a batch person enrichment job. |
| `batches.runPersonIdentify` | `crustdata.api.batches.runPersonIdentify` | `destructive` | Submit a batch person identify (reverse email lookup) job. |
| `batches.runPersonLiveEnrich` | `crustdata.api.batches.runPersonLiveEnrich` | `destructive` | Submit a batch live person enrichment job. |
| `batches.runPersonLiveSearch` | `crustdata.api.batches.runPersonLiveSearch` | `destructive` | Submit a batch live person search job. |
| `batches.runPersonSearch` | `crustdata.api.batches.runPersonSearch` | `destructive` | Submit a batch person database search job. |
| `batches.runPersonVerify` | `crustdata.api.batches.runPersonVerify` | `destructive` | Submit a batch person verification job. |
| `batches.runSocialPostLiveEnrich` | `crustdata.api.batches.runSocialPostLiveEnrich` | `destructive` | Submit a batch social posts job. |
| `companies.autocomplete` | `crustdata.api.companies.autocomplete` | `read` | Get autocomplete suggestions for company search fields. |
| `companies.enrich` | `crustdata.api.companies.enrich` | `read` | Get full company enrichment. |
| `companies.identify` | `crustdata.api.companies.identify` | `read` | Identify a company from name, domain, ID, or profile URL. |
| `companies.search` | `crustdata.api.companies.search` | `read` | Search companies with indexed fields only. |
| `companies.searchLive` | `crustdata.api.companies.searchLive` | `read` | Search companies in real time. |
| `developers.enrich` | `crustdata.api.developers.enrich` | `read` | Enrich a person with dev platform profile data. |
| `discoveryWatches.create` | `crustdata.api.discoveryWatches.create` | `destructive` | Create a discovery watch. |
| `discoveryWatches.delete` | `crustdata.api.discoveryWatches.delete` | `destructive` | Cancel a discovery watch. |
| `discoveryWatches.get` | `crustdata.api.discoveryWatches.get` | `read` | Get one discovery watch. |
| `discoveryWatches.list` | `crustdata.api.discoveryWatches.list` | `read` | List your discovery watches. |
| `discoveryWatches.sendTest` | `crustdata.api.discoveryWatches.sendTest` | `destructive` | Send a test notification from a discovery watch. |
| `discoveryWatches.update` | `crustdata.api.discoveryWatches.update` | `destructive` | Pause, resume, or reconfigure a discovery watch. |
| `employeeReviews.enrich` | `crustdata.api.employeeReviews.enrich` | `read` | Enrich a company with employee review data. |
| `entityWatches.create` | `crustdata.api.entityWatches.create` | `destructive` | Create an entity watch. |
| `entityWatches.delete` | `crustdata.api.entityWatches.delete` | `destructive` | Delete an entity watch. |
| `entityWatches.get` | `crustdata.api.entityWatches.get` | `read` | Get one entity watch. |
| `entityWatches.list` | `crustdata.api.entityWatches.list` | `read` | List your entity watches. |
| `entityWatches.preview` | `crustdata.api.entityWatches.preview` | `destructive` | Preview or deliver a sample notification before creating an entity watch. |
| `entityWatches.runs.get` | `crustdata.api.entityWatches.runs.get` | `read` | Get one run with the records it delivered. |
| `entityWatches.runs.list` | `crustdata.api.entityWatches.runs.list` | `read` | List a watch's runs through the Crustdata API. |
| `entityWatches.sendTest` | `crustdata.api.entityWatches.sendTest` | `destructive` | Send a test notification from an entity watch. |
| `entityWatches.update` | `crustdata.api.entityWatches.update` | `destructive` | Edit the watched list, pause, or reconfigure an entity watch. |
| `jobs.autocomplete` | `crustdata.api.jobs.autocomplete` | `read` | Autocomplete values for a job search field. |
| `jobs.search` | `crustdata.api.jobs.search` | `read` | Search the indexed job dataset. |
| `jobs.searchLive` | `crustdata.api.jobs.searchLive` | `read` | Fetch job listings in real time for a given company. |
| `people.autocomplete` | `crustdata.api.people.autocomplete` | `read` | Get autocomplete suggestions for person search fields. |
| `people.enrich` | `crustdata.api.people.enrich` | `read` | Enrich person profiles from cached dataset. |
| `people.enrichContacts` | `crustdata.api.people.enrichContacts` | `read` | Enrich only person contact data from cached dataset. |
| `people.enrichLive` | `crustdata.api.people.enrichLive` | `read` | Live enrich person data when cached data is missing or stale. |
| `people.identify` | `crustdata.api.people.identify` | `read` | Identify people from profile URLs, emails or Google Scholar profile URLs. |
| `people.search` | `crustdata.api.people.search` | `read` | Search people using filters, sorting, and natural-language queries. |
| `people.searchLive` | `crustdata.api.people.searchLive` | `read` | Search people in real time. |
| `professionalNetwork.autocomplete` | `crustdata.api.professionalNetwork.autocomplete` | `read` | Get suggestions for live search filter values. |
| `socialPosts.enrich` | `crustdata.api.socialPosts.enrich` | `read` | Fetch social posts by person, post URL, or company. |
| `socialPosts.search` | `crustdata.api.socialPosts.search` | `read` | Search the social post dataset. |
| `socialPosts.searchLive` | `crustdata.api.socialPosts.searchLive` | `read` | Search social posts by keyword and filters. |
| `usage.events.get` | `crustdata.api.usage.events.get` | `read` | Get one usage event through the Crustdata API. |
| `usage.events.list` | `crustdata.api.usage.events.list` | `read` | List usage events through the Crustdata API. |
| `usage.getSummary` | `crustdata.api.usage.getSummary` | `read` | Get a usage summary through the Crustdata API. |
| `usage.listErrors` | `crustdata.api.usage.listErrors` | `read` | List usage errors through the Crustdata API. |
| `watches.delete` | `crustdata.api.watches.delete` | `destructive` | Cancel a watch by id, whatever kind it is. |
| `watches.get` | `crustdata.api.watches.get` | `read` | Get one watch by id, whatever kind it is. |
| `watches.list` | `crustdata.api.watches.list` | `read` | List every watch you have, whatever its kind or dataset. |
| `watches.runs.get` | `crustdata.api.watches.runs.get` | `read` | Get one run's summary by watch id, without naming its dataset. |
| `watches.runs.list` | `crustdata.api.watches.runs.list` | `read` | List a watch's runs by id, without naming its dataset. |
| `watches.update` | `crustdata.api.watches.update` | `destructive` | Update a watch by id, whatever kind it is. |
| `web.fetch` | `crustdata.api.web.fetch` | `read` | Web Fetch through the Crustdata API. |
| `web.search` | `crustdata.api.web.search` | `read` | Web Search through the Crustdata API. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/crustdata

## License

Apache-2.0
