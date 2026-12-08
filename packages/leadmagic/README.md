# @corsair-dev/leadmagic

LeadMagic contact and company data, job search, ads, and bulk enrichment (92 operations).

## Install

```bash
pnpm add @corsair-dev/leadmagic
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `ads.getB2bDetails` | `leadmagic.api.ads.getB2bDetails` | `read` | Get detailed information about a specific B2B ad using its ad library URL, path, or numeric ID. |
| `ads.searchB2b` | `leadmagic.api.ads.searchB2b` | `read` | Search for B2B ads by company domain or name. Charged 1 base credit plus 1 credit per ad returned (minimum 1 credit). |
| `ads.searchGoogle` | `leadmagic.api.ads.searchGoogle` | `read` | Search for Google Ads run by a company to understand their advertising strategy. |
| `ads.searchMeta` | `leadmagic.api.ads.searchMeta` | `read` | Search for Meta Ads by company domain or name. |
| `analytics.getCredits` | `leadmagic.api.analytics.getCredits` | `read` | Get credit consumption history with daily breakdown. |
| `analytics.getDaily` | `leadmagic.api.analytics.getDaily` | `read` | Get detailed daily metrics with performance data. |
| `analytics.getDashboard` | `leadmagic.api.analytics.getDashboard` | `read` | Get a real-time snapshot of your account including credits, rate limits, and usage statistics. |
| `analytics.getDay` | `leadmagic.api.analytics.getDay` | `read` | Get per-product breakdown for a specific day. |
| `analytics.getProducts` | `leadmagic.api.analytics.getProducts` | `read` | Get per-product usage with requests, credits, and success rates. |
| `analytics.getSummary` | `leadmagic.api.analytics.getSummary` | `read` | Get lifetime statistics for your account. |
| `analytics.getUsage` | `leadmagic.api.analytics.getUsage` | `read` | Get daily usage summary with requests, credits consumed, and chargeable rates. |
| `batches.get` | `leadmagic.api.batches.get` | `read` | Return status, progress, cost, and metadata for a mixed-product batch. |
| `batches.list` | `leadmagic.api.batches.list` | `read` | List batches across all products for the authenticated organization. |
| `batches.previewCost` | `leadmagic.api.batches.previewCost` | `read` | Estimate the credit cost and budget impact of a batch enrichment without reserving or consuming credits. FREE dry-run. |
| `batches.submit` | `leadmagic.api.batches.submit` | `destructive` | Submit a Mixed-Product Batch. |
| `batches.update` | `leadmagic.api.batches.update` | `write` | Update Batch Metadata. |
| `budgets.create` | `leadmagic.api.budgets.create` | `write` | Create Credit Budget. |
| `budgets.delete` | `leadmagic.api.budgets.delete` | `destructive` | Delete Credit Budget. |
| `budgets.getStatus` | `leadmagic.api.budgets.getStatus` | `read` | Consumption status for all budgets. |
| `budgets.list` | `leadmagic.api.budgets.list` | `read` | List all credit budgets for the authenticated account. |
| `budgets.update` | `leadmagic.api.budgets.update` | `write` | Update Credit Budget. |
| `bulkJobs.download` | `leadmagic.api.bulkJobs.download` | `read` | Download Bulk Job Results as CSV. |
| `bulkJobs.get` | `leadmagic.api.bulkJobs.get` | `read` | Use the workspace API key to read a bulk job by ID. For a signed progress token, use bulkJobs.getProgress with your configured workspace API key. |
| `bulkJobs.getProgress` | `leadmagic.api.bulkJobs.getProgress` | `read` | Read lightweight bulk job progress using a signed progress token and the configured workspace API key. |
| `bulkJobs.list` | `leadmagic.api.bulkJobs.list` | `read` | Retrieve a paginated list of bulk jobs owned by the authenticated account, newest first. |
| `bulkJobs.listCapabilities` | `leadmagic.api.bulkJobs.listCapabilities` | `read` | Get Bulk API Capabilities. |
| `bulkJobs.listErrors` | `leadmagic.api.bulkJobs.listErrors` | `read` | Get Failed Bulk Job Rows. |
| `bulkJobs.listEvents` | `leadmagic.api.bulkJobs.listEvents` | `read` | Return the append-only event log for a bulk job. |
| `bulkJobs.listResults` | `leadmagic.api.bulkJobs.listResults` | `read` | Get Bulk Job Results. |
| `bulkJobs.pause` | `leadmagic.api.bulkJobs.pause` | `write` | Pause a queued or running bulk job. |
| `bulkJobs.restart` | `leadmagic.api.bulkJobs.restart` | `destructive` | Restart a bulk job in full, from failed rows, or from a specified position. |
| `bulkJobs.resume` | `leadmagic.api.bulkJobs.resume` | `destructive` | Resume a paused bulk job. |
| `bulkJobs.review` | `leadmagic.api.bulkJobs.review` | `destructive` | Review Bulk Job (Cancel or Approve). |
| `bulkJobs.submit` | `leadmagic.api.bulkJobs.submit` | `destructive` | Submit data for bulk enrichment. Provide exactly one of rows (JSON array), csv (string), fileUrl (HTTPS URL), or scrape (browser rendering config). The job is processed asynchronously; use the returned jobId to poll status via GET /bulk/jobs/{jobId}. **Security**: fileUrl and callback.url are SSRF-validated server-side. Private/internal IP ranges, localhost, cloud metadata endpoints (169.254.169.254), and non-HTTPS protocols are rejected. |
| `bulkJobs.submitLocalLeads` | `leadmagic.api.bulkJobs.submitLocalLeads` | `destructive` | Submit a Local Leads Search. |
| `bulkJobs.updatePriority` | `leadmagic.api.bulkJobs.updatePriority` | `write` | Update Bulk Job Priority. |
| `bulkJobs.validate` | `leadmagic.api.bulkJobs.validate` | `read` | Validate a Bulk Submission. |
| `campaigns.getMetrics` | `leadmagic.api.campaigns.getMetrics` | `read` | Get Campaign Metrics. |
| `clients.create` | `leadmagic.api.clients.create` | `write` | Create a Batch Client. |
| `clients.getMetrics` | `leadmagic.api.clients.getMetrics` | `read` | Get Batch Client Metrics. |
| `clients.list` | `leadmagic.api.clients.list` | `read` | List client records for the authenticated organization. |
| `clientWebhooks.create` | `leadmagic.api.clientWebhooks.create` | `destructive` | Create a Batch Client Webhook. |
| `clientWebhooks.delete` | `leadmagic.api.clientWebhooks.delete` | `destructive` | Delete a client webhook. |
| `clientWebhooks.list` | `leadmagic.api.clientWebhooks.list` | `destructive` | List Batch Client Webhooks. |
| `clientWebhooks.sendTest` | `leadmagic.api.clientWebhooks.sendTest` | `destructive` | Send a client webhook test delivery. |
| `companies.competitorsSearch` | `leadmagic.api.companies.competitorsSearch` | `read` | Find competitors of a company by analyzing market position and industry data. |
| `companies.enrich` | `leadmagic.api.companies.enrich` | `read` | Search for companies and retrieve comprehensive company intelligence including funding, employees, industry, and more. |
| `companies.findLookalikes` | `leadmagic.api.companies.findLookalikes` | `read` | Find similar companies from a seed domain or description with full company output. |
| `companies.funding` | `leadmagic.api.companies.funding` | `read` | Provide the Company Domain or Company Name and get back the complete funding details of the company. |
| `companies.search` | `leadmagic.api.companies.search` | `read` | Canonical V3 company lookup with all company filters. |
| `companies.technographics` | `leadmagic.api.companies.technographics` | `read` | Company Technographics. |
| `credits.get` | `leadmagic.api.credits.get` | `read` | Check your current credit balance. |
| `jobs.exportSearch` | `leadmagic.api.jobs.exportSearch` | `read` | Bulk export of job postings using the full Job Search filter vocabulary. Returns up to 5,000 jobs per request with descriptions included by default. Credit-metered on all plans. |
| `jobs.findByCompany` | `leadmagic.api.jobs.findByCompany` | `read` | LeadMagic's Jobs Finder. |
| `jobs.getBoardStats` | `leadmagic.api.jobs.getBoardStats` | `read` | Alias of Job Search Dataset Stats for job-board integrations. Free. |
| `jobs.getCatalogs` | `leadmagic.api.jobs.getCatalogs` | `read` | Filter catalogs for countries, regions, job types, industries, company types, seniority, and public-safe Jobs Search stats. |
| `jobs.getCompanies` | `leadmagic.api.jobs.getCompanies` | `read` | Job Search Companies Helper. |
| `jobs.getCountry` | `leadmagic.api.jobs.getCountry` | `read` | Use this API to retrieve the country ID, which can then be used in the Jobs Finder API to filter jobs by country. |
| `jobs.getIndustry` | `leadmagic.api.jobs.getIndustry` | `read` | Use this API to retrieve the Industry ID, which can then be used in the Jobs Finder API to filter jobs by Industry. |
| `jobs.getLocations` | `leadmagic.api.jobs.getLocations` | `read` | Job Search Locations Helper. |
| `jobs.getOccupationTaxonomy` | `leadmagic.api.jobs.getOccupationTaxonomy` | `read` | Job Search Occupation Taxonomy Helper. |
| `jobs.getRegions` | `leadmagic.api.jobs.getRegions` | `read` | Use this API to retrieve the region ID, which can then be used in the Jobs Finder API to filter jobs by region. |
| `jobs.getRoles` | `leadmagic.api.jobs.getRoles` | `read` | Job Search Roles Helper. |
| `jobs.getSearchStats` | `leadmagic.api.jobs.getSearchStats` | `read` | Job Search Dataset Stats. |
| `jobs.getSearchStatsForFilters` | `leadmagic.api.jobs.getSearchStatsForFilters` | `read` | Free helper endpoint that returns cached high-level coverage, capabilities, and top dimensions for Jobs, Company, and People Search. |
| `jobs.getTags` | `leadmagic.api.jobs.getTags` | `read` | Job Search Tags Helper. |
| `jobs.getTitles` | `leadmagic.api.jobs.getTitles` | `read` | Job Search Titles Helper. |
| `jobs.listCompanyTypes` | `leadmagic.api.jobs.listCompanyTypes` | `read` | Use this API to retrieve the Company Type ID, which can then be used in the Jobs Finder API to filter jobs by Company Type. |
| `jobs.listTypes` | `leadmagic.api.jobs.listTypes` | `read` | Use this API to retrieve the Job Type ID, which can then be used in the Jobs Finder API to filter jobs by Job Type. |
| `jobs.resolve` | `leadmagic.api.jobs.resolve` | `read` | Resolve Job Search filters. |
| `jobs.search` | `leadmagic.api.jobs.search` | `read` | Search jobs with title, occupation taxonomy, company, location, tag, salary, seniority, and date filters. The endpoint resolves friendly values into normalized filter IDs before searching. Company objects do not include logo fields. |
| `localLeads.listCategories` | `leadmagic.api.localLeads.listCategories` | `read` | List Local Lead Categories. |
| `localLeads.search` | `leadmagic.api.localLeads.search` | `read` | Search 59 million local business listings by location, category, name or map radius. |
| `people.b2bProfileEmail` | `leadmagic.api.people.b2bProfileEmail` | `read` | B2B Person Profile to Email. |
| `people.detectJobChange` | `leadmagic.api.people.detectJobChange` | `read` | Monitor employee transitions and detect when someone has changed jobs. Costs 3 credits per check. The submitted company_name is authoritative; a company_domain lookup only adds matcher aliases. job_change_detected is true only when status is JOB_CHANGE_DETECTED. When the profile URL does not resolve, the response is status PROFILE_NOT_FOUND with resolution_reason PROFILE_NOT_FOUND and credits_consumed 0 — nothing is charged. |
| `people.emailToB2BProfile` | `leadmagic.api.people.emailToB2BProfile` | `read` | Email Address to B2B Person Profile. |
| `people.employeeFinder` | `leadmagic.api.people.employeeFinder` | `read` | Find employees at a company. Returns a list of employees with their profiles, titles, and locations. Costs 0.05 credits per employee returned — free when no employees are found. |
| `people.findPersonalEmail` | `leadmagic.api.people.findPersonalEmail` | `read` | Personal Email Finder. |
| `people.findWorkEmail` | `leadmagic.api.people.findWorkEmail` | `read` | Find a person's work email address using their name and company information. |
| `people.mobileFinder` | `leadmagic.api.people.mobileFinder` | `read` | Find a person's mobile phone number using their profile URL or email address. |
| `people.profileSearch` | `leadmagic.api.people.profileSearch` | `read` | Retrieve comprehensive B2B person profile information including work history, education, certifications, and more. |
| `people.roleFinder` | `leadmagic.api.people.roleFinder` | `read` | Provide a job title and a company name, company domain, or company profile URL to find a matching person. |
| `people.search` | `leadmagic.api.people.search` | `read` | Find professional profiles by company, title, role, seniority, and recorded profile attributes. Search never returns email addresses or phone numbers; request Email Finder or Mobile Finder separately for the people you choose. |
| `people.validateEmail` | `leadmagic.api.people.validateEmail` | `read` | Validate an email address for deliverability and get company enrichment data. |
| `providers.create` | `leadmagic.api.providers.create` | `write` | Create an External Batch Provider. |
| `providers.list` | `leadmagic.api.providers.list` | `read` | List External Batch Providers. |
| `suppressionLists.addEmails` | `leadmagic.api.suppressionLists.addEmails` | `write` | Add Emails to Suppression List. |
| `suppressionLists.create` | `leadmagic.api.suppressionLists.create` | `write` | Create Suppression List. |
| `suppressionLists.delete` | `leadmagic.api.suppressionLists.delete` | `destructive` | Delete Suppression List. |
| `suppressionLists.get` | `leadmagic.api.suppressionLists.get` | `read` | Get Suppression List. |
| `suppressionLists.list` | `leadmagic.api.suppressionLists.list` | `read` | List Suppression Lists. |
| `suppressionLists.removeEmails` | `leadmagic.api.suppressionLists.removeEmails` | `destructive` | Remove Emails from Suppression List. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/leadmagic

## License

Apache-2.0
