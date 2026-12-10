# @corsair-dev/sumble

Query Sumble organizations, companies, jobs, contacts, and signals and manage saved lists.

## Install

```bash
pnpm add @corsair-dev/sumble
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `contactLists.addPeople` | `sumble.api.contactLists.addPeople` | `write` | Add up to 100 people per call. Existing contacts are skipped. Free and Pro lists return 403 contact_list_full when the addition would exceed 10,000 contacts. |
| `contactLists.create` | `sumble.api.contactLists.create` | `write` | Create a contact list. |
| `contactLists.get` | `sumble.api.contactLists.get` | `read` | Get the entire contact list at 1 credit per contact. Free and Pro lists hold up to 10,000 contacts and Enterprise lists have no published maximum. Read people_count from contactLists.list before requesting a large list. |
| `contactLists.list` | `sumble.api.contactLists.list` | `read` | List contact lists. Costs 1 credit for each contact list returned. |
| `conversations.downloadFile` | `sumble.api.conversations.downloadFile` | `destructive` | Download a generated file up to 16 MiB from a conversation you own. Use the file ID and message offset from conversations.get. When Sumble requires a signed-in browser, open the conversation’s sumble_url and use its file controls. |
| `conversations.get` | `sumble.api.conversations.get` | `read` | Read the durable transcript, file IDs, and its credit usage. Files can be retrieved with conversations.downloadFile or from the Sumble web app. Free. Returns messages from `message_offset` on, up to about 60,000 characters of message text. Pass `next_message_offset` back to read the rest. Only the owner can read a conversation here, including when it is shared in the web app. Missing conversations and other users' conversations return the same 404. Historical messages may have no credit accounting. |
| `conversations.list` | `sumble.api.conversations.list` | `read` | Return 30 conversations per page, most recently updated first. Free. |
| `documentation.search` | `sumble.api.documentation.search` | `read` | Search the documentation corpus and return whole-page matches. Free. |
| `events.get` | `sumble.api.events.get` | `read` | Read one event, its matching sponsors and a page of attendees. Use events.search to find event IDs. The plugin defaults to 50 people and allows up to 50 per page at 1 credit each. Set limit to 0 to return event and sponsors for free. total_people counts attendees across pages. |
| `events.search` | `sumble.api.events.search` | `read` | Conferences and other industry events, with the people Sumble matched as their speakers, and the companies their sites list as sponsors. Filter by the event (`period`, `locations`, `sizes`, `keywords`), by its sponsors, and by its people (person IDs, employer, organization list, job function, job level, CRM status); an event matches when any of its people do. `organization_ids` and `account_list_ids` match an event those organizations speak at or sponsor; `speaker_organization_ids` and `sponsor_organization_ids` match one side only. Each event carries up to 2 matching people, best fit to your ICP first, and up to 2 matching sponsors; `matching_people_count` and `matching_sponsor_count` count every match, and `people_count` and `sponsor_count` everyone at the event. Use events.get to read the rest. Your ICP ranks events and people but doesn't filter them; without one, `has_icp` is false. The plugin defaults to 20 events and caps pages at 50. Each event returned costs 1 credit. |
| `jobs.lookupTitles` | `sumble.api.jobs.lookupTitles` | `read` | Look up the function and level for job titles. One credit per 100 matched titles. The plugin caps each call at 100 titles to bound the lookup. |
| `jobs.query` | `sumble.api.jobs.query` | `read` | Search by filters or match jobs by ID or URL. At most 50 jobs per call. Each match costs 1 credit plus 1 per paid attribute and up to 10 credits for related people returned. The conservative maximum is 1,050 credits. |
| `locations.find` | `sumble.api.locations.find` | `read` | Find codes for hq_location and country filters. Search names with query, list a location's children with parent, or omit both fields to list top-level regions and countries. Passing both fields or a blank value returns a 422 error. Name searches return up to 100 results. City listings return up to 500. A request with results costs 1 credit. A request with no matches costs no credits. |
| `organizationLists.addOrganizations` | `sumble.api.organizationLists.addOrganizations` | `destructive` | Add up to 100 organization IDs and slugs combined per call. Added accounts can start charged deliveries when an Enterprise webhook includes the list. |
| `organizationLists.create` | `sumble.api.organizationLists.create` | `destructive` | Create an organization list included in signals by default. Accounts added to it can start charged deliveries on an enabled Enterprise webhook. |
| `organizationLists.get` | `sumble.api.organizationLists.get` | `read` | Get the full organization list at 1 credit per organization. Check organizations_count in organizationLists.list before requesting a large list. This endpoint has no paging. |
| `organizationLists.list` | `sumble.api.organizationLists.list` | `read` | List organization lists. Costs 1 credit for each organization list returned. |
| `organizationLists.rename` | `sumble.api.organizationLists.rename` | `write` | Rename one of your organization lists. Only the list's name changes: its id, url, and organizations are untouched. Names are not unique, so renaming never conflicts with another list. Group lists (read-only territories synced from your CRM) cannot be renamed. |
| `organizationLists.setDeleted` | `sumble.api.organizationLists.setDeleted` | `destructive` | Soft-delete or restore an organization list. Soft-deletion is reversible: pass ``deleted=false`` to restore a list. Deleting or restoring a list does not delete or restore individual organizations in the list. Pass ``include_deleted=true`` to the list/detail endpoints to see deleted lists. |
| `organizationLists.setSignals` | `sumble.api.organizationLists.setSignals` | `destructive` | Include or exclude an organization list's accounts from your signals feed. Pass ``include_in_signals=false`` to exclude this list's accounts from your signals, or ``true`` to include them again. Lists are included by default. This mirrors the per-list signals toggle in the dashboard. Enabling inclusion can result in recurring charged webhook deliveries. |
| `organizations.getIntelligenceBrief` | `sumble.api.organizations.getIntelligenceBrief` | `destructive` | Retrieve the intelligence brief for an organization. Calling may start generation. A completed brief costs 50 credits. A 202 response is free and includes retryAfterSeconds when the Retry-After header is present. |
| `organizations.getTechStack` | `sumble.api.organizations.getTechStack` | `read` | Get organization tech stack. Costs 1 credit per confirmed technology returned. Empty results are free. |
| `organizations.listSignals` | `sumble.api.organizations.listSignals` | `read` | Get organization signals. Costs 1 credit per signal returned. Empty results are free. |
| `organizations.query` | `sumble.api.organizations.query` | `read` | Search by filters or match organizations by ID, URL or name. At most 50 organizations per request. Each match costs 1 credit plus 1 per paid attribute and up to 50 requested entity metrics. The conservative maximum is 6,250 credits per call. Unmatched entries are free. |
| `people.enrich` | `sumble.api.people.enrich` | `destructive` | Match people by ID, profile, or email, or start a filtered search. Starts a job or polls one with request_id alone. At most 25 people per job. Email and phone reveals and filter.search require Pro or Enterprise. The job is gated because it can reveal contact details. A match costs 1 credit plus 1 per paid attribute, up to 20 for an email identifier and up to 90 for first contact reveals. The conservative maximum is 3,150 credits per job, charged once on the first successful poll. Failed jobs and unmatched inputs are free. |
| `projects.lookup` | `sumble.api.projects.lookup` | `read` | Look up projects by name. One credit per 100 matched projects. The plugin caps each call at 100 inputs to bound the lookup. |
| `signals.getConfigHealth` | `sumble.api.signals.getConfigHealth` | `read` | Return delivery and engagement metrics for every signal config visible to your account. Metrics cover your own deliveries, except when you are a customer admin whose readable configs are the customer's shared configs, in which case they are aggregated across that customer. Read-only and free. |
| `signals.listConfigs` | `sumble.api.signals.listConfigs` | `read` | List the signal configs that decide which signals you receive -- their names, types, priorities, lookback windows, and filters, plus how many signals each has produced in the last 7 days and a link to its settings page. Read-only, and scoped exactly as the web app's signal settings page is: your own configs, your Sumble Enterprise account's shared configs, or your email domain's shared configs, whichever apply to you. Normal listings exclude deleted configs; an explicit ID lookup can return an authorized deleted config without a settings link. Free -- does not consume credits. |
| `signals.search` | `sumble.api.signals.search` | `read` | Signals are sales-relevant events such as champion job changes, recent hires and promotions, technology and product mentions, projects and initiatives, and technology and job-function trends. Job-post signals (technology and product mentions, projects, and first mentions) also include `suggested_contacts`: the top few people to consider reaching out to at the account, plus a link to view all of them. Each signal also carries `account_status`: the CRM relationship between the signal's organization and the calling account ('customer', 'prospect', or 'not_in_crm'). Only populated when the calling account has a linked CRM seat (Salesforce or HubSpot). Results are paginated with `limit` (plugin default and maximum 50) and `offset` (default 0, maximum 10,000). Costs 1 credit per returned signal, up to 50 per call. Empty results are free. |
| `signals.searchPriority` | `sumble.api.signals.searchPriority` | `read` | Priority signals are AI-generated digest items summarizing the most important signals in a user's account feed. They optionally can be searched by signal, organization, person, or job post IDs attached to their source signals. Returns the most recent priority signals based on the specified filters, or omit filters to simply return the latest. Results are paginated with `limit` (default 20, plugin maximum 50) and `offset` (default 0, maximum 10,000). Costs 1 credit per returned signal, up to 50 per call. Empty results are free. |
| `signals.setFeedback` | `sumble.api.signals.setFeedback` | `write` | Record why a priority signal (identified by its `id` from Search Priority Signals) was or wasn't relevant, in your own words. Replaces any earlier feedback; pass `feedback: null` to clear it. Sumble uses this feedback when it writes your future priority signals. Free -- does not consume credits. |
| `signals.setRelevance` | `sumble.api.signals.setRelevance` | `write` | Mark a priority signal (identified by its `id` from Search Priority Signals) as relevant or not relevant, or clear previously-set feedback by passing `is_relevant: null`. Mirrors the relevant / not relevant feedback available in the web app. Free -- does not consume credits. |
| `support.reportDataQuality` | `sumble.api.support.reportDataQuality` | `destructive` | Report a data quality issue. Routed to the data team for triage. |
| `support.submitRequest` | `sumble.api.support.submitRequest` | `destructive` | Submit a general support request. |
| `teams.query` | `sumble.api.teams.query` | `read` | Search by filters or match teams by ID. At most 50 teams per call. Each match costs 1 credit plus 1 per paid attribute, up to 10 related people and up to 10 job posts. The conservative maximum is 1,500 credits. |
| `technologies.find` | `sumble.api.technologies.find` | `read` | Find technologies by name. Costs one credit when there are results. |
| `technologies.lookup` | `sumble.api.technologies.lookup` | `read` | Look up technologies by name, slug, or alias. One credit per 100 matched technologies. The plugin caps each call at 100 inputs to bound the lookup. |
| `technologies.lookupCategories` | `sumble.api.technologies.lookupCategories` | `read` | Look up technology categories by slug or name. One credit per 100 matched categories. The plugin caps each call at 100 inputs to bound the lookup. |

## Auth

Store the API key for the tenant or pass it to `sumble({ key })` for the default tenant. First-use credential prompts require a configured Corsair connect link.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sumble

## License

Apache-2.0
