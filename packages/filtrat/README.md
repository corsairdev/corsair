# @corsair-dev/filtrat

Verify and find work emails, manage lead and company lists, and monitor signals with Filtrat.

## Install

```bash
pnpm add @corsair-dev/filtrat
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activityWatchers.cancel` | `filtrat.api.activityWatchers.cancel` | `destructive` | Stop an activity watcher in the selected Filtrat workspace. |
| `activityWatchers.create` | `filtrat.api.activityWatchers.create` | `destructive` | Follows what a person comments on and reacts to; optionally adds the authors of those posts to a lead list. |
| `activityWatchers.delete` | `filtrat.api.activityWatchers.delete` | `destructive` | Delete an activity watcher in the selected Filtrat workspace. |
| `activityWatchers.list` | `filtrat.api.activityWatchers.list` | `read` | List activity watchers in the selected Filtrat workspace. |
| `activityWatchers.listPosts` | `filtrat.api.activityWatchers.listPosts` | `read` | Get an activity watcher's posts in the selected Filtrat workspace. |
| `activityWatchers.pause` | `filtrat.api.activityWatchers.pause` | `destructive` | Pause an activity watcher in the selected Filtrat workspace. |
| `activityWatchers.refresh` | `filtrat.api.activityWatchers.refresh` | `destructive` | Check an activity watcher now in the selected Filtrat workspace. |
| `activityWatchers.resume` | `filtrat.api.activityWatchers.resume` | `destructive` | Resume an activity watcher in the selected Filtrat workspace. |
| `aiSettings.deleteConfig` | `filtrat.api.aiSettings.deleteConfig` | `destructive` | Switches back to filtrat's AI. Rate limit: 10 requests a minute. |
| `aiSettings.getConfig` | `filtrat.api.aiSettings.getConfig` | `read` | Whether AI features use filtrat's AI or your own key, and which model. Rate limit: 10 requests a minute. |
| `aiSettings.getStatus` | `filtrat.api.aiSettings.getStatus` | `read` | Rate limit: 10 requests a minute. |
| `aiSettings.getUsage` | `filtrat.api.aiSettings.getUsage` | `read` | Your AI calls and spend by feature. Rate limit: 10 requests a minute. |
| `aiSettings.listProviders` | `filtrat.api.aiSettings.listProviders` | `read` | The AI providers and models you can use with your own key. Rate limit: 10 requests a minute. |
| `apiKeys.delete` | `filtrat.api.apiKeys.delete` | `destructive` | Rate limit: 10 requests a minute. |
| `apiKeys.list` | `filtrat.api.apiKeys.list` | `read` | Rate limit: 10 requests a minute. |
| `billing.getStatus` | `filtrat.api.billing.getStatus` | `read` | Rate limit: 30 requests a minute. |
| `billing.listLedger` | `filtrat.api.billing.listLedger` | `read` | Rate limit: 30 requests a minute. |
| `captureJobs.cancel` | `filtrat.api.captureJobs.cancel` | `destructive` | Stops it; leads already saved stay in the list. |
| `captureJobs.create` | `filtrat.api.captureJobs.create` | `destructive` | Saves up to `requested_count` people from a Sales Navigator search (`search_url`), or the engagers of a post or event (`source_type` `post` / `event` with its URL), into a lead list (`list_id`, or `list_name` for a new one). Set `find_emails` to find their emails as they arrive. Send a unique `idempotency_key` so a retried request doesn't start a second capture. Rate limit: 5 requests a minute. |
| `captureJobs.get` | `filtrat.api.captureJobs.get` | `read` | Status and progress: people found, saved, skipped and emails found. |
| `captureJobs.list` | `filtrat.api.captureJobs.list` | `read` | Your captures, newest first. |
| `captureJobs.pause` | `filtrat.api.captureJobs.pause` | `destructive` | Pause a capture in the selected Filtrat workspace. |
| `captureJobs.resume` | `filtrat.api.captureJobs.resume` | `destructive` | Resume a capture in the selected Filtrat workspace. |
| `captureJobs.retry` | `filtrat.api.captureJobs.retry` | `destructive` | Starts it again as a new capture. |
| `companies.findProfile` | `filtrat.api.companies.findProfile` | `read` | A company's LinkedIn page from its `name`, `domain` and/or `linkedin_url`. Add `country` (and `city`) when you know them: they rule out companies of the same name elsewhere. Each candidate's page is read and checked against what you sent (name, website, headquarters). `status` is `matched` (`confidence`: `verified` or `likely`), `possible` (the closest page, which we couldn't fully confirm: `reason` says what's missing, often a country, city or domain to tell namesakes apart) or `not_found` (free; `reason` says why). `company` has the page's `linkedin_url`, `name`, `website`, `domain`, `industry`, `size` (LinkedIn's range: `2-10`, `11-50`, `51-200`, `201-500`, `501-1,000`, `1,001-5,000`, `5,001-10,000`, `10,001+`), `employees_on_linkedin` (when known) and `headquarters`. A page that comes back (matched or possible) costs by how it was found (`matched_by`): 20 credits from your LinkedIn URL, 50 from the domain, 150 by name. A company you were charged for in the last 30 days is free again, and the same request within 30 days answers from the last result (`is_cached: true`) unless you set `fresh`. Takes 1–3 seconds by domain, 5–25 by name; a lookup still running at 25 seconds answers `not_found`, free. Rate limit: 60 requests a minute. |
| `companies.resolve` | `filtrat.api.companies.resolve` | `destructive` | Finds the website domain (and basic details) of companies from their names. Rate limit: 10 requests a minute. |
| `companyLists.addCompanies` | `filtrat.api.companyLists.addCompanies` | `destructive` | Adds companies by name, domain or LinkedIn URL. A company given by its LinkedIn page URL is saved as given (not looked up, free). Domains a search already found are charged at save (5 credits per company filled). Rate limit: 30 requests a minute. |
| `companyLists.companyLookupEstimate` | `filtrat.api.companyLists.companyLookupEstimate` | `read` | Before `find-decision-makers`: how many of the list's companies would be looked up from their LinkedIn page URL (up to 20 credits each) and how many have no LinkedIn page yet. Free; nothing is looked up. |
| `companyLists.create` | `filtrat.api.companyLists.create` | `write` | Create a company list in the selected Filtrat workspace. |
| `companyLists.delete` | `filtrat.api.companyLists.delete` | `destructive` | Deletes the list and its companies. |
| `companyLists.deleteCompanies` | `filtrat.api.companyLists.deleteCompanies` | `destructive` | Remove companies in the selected Filtrat workspace. |
| `companyLists.enrich` | `filtrat.api.companyLists.enrich` | `destructive` | Fills missing domains, descriptions, industry and size for the list's companies (5 credits per company filled). Rate limit: 5 requests a minute. |
| `companyLists.findDecisionMakers` | `filtrat.api.companyLists.findDecisionMakers` | `destructive` | Searches Sales Navigator for people with the given titles, seniority or function at the list's companies, and returns them. Companies with their LinkedIn id are searched free; a company given only by its LinkedIn page URL is looked up first (20 credits per company found, free again for 30 days; see `company-lookup-estimate`); companies with only a website or a name aren't searched (match them in the app first). Pass `lead_list_id` to save them to a lead list, and `find_emails` to find their emails too. Rate limit: 5 requests a minute. |
| `companyLists.get` | `filtrat.api.companyLists.get` | `read` | Get a company list in the selected Filtrat workspace. |
| `companyLists.list` | `filtrat.api.companyLists.list` | `read` | List company lists in the selected Filtrat workspace. |
| `companyLists.listCompanies` | `filtrat.api.companyLists.listCompanies` | `read` | The list's companies, paginated, with their details and ICP scores. |
| `companyLists.saveDmLeads` | `filtrat.api.companyLists.saveDmLeads` | `destructive` | Saves decision-makers you picked from `find-decision-makers` to a lead list, optionally finding their emails. |
| `companyLists.startEnrich` | `filtrat.api.companyLists.startEnrich` | `destructive` | Rate limit: 30 requests a minute. |
| `companyLists.update` | `filtrat.api.companyLists.update` | `write` | Rename a company list in the selected Filtrat workspace. |
| `credits.getBalance` | `filtrat.api.credits.getBalance` | `read` | Your credits: subscription and pay-as-you-go. |
| `credits.getRateCard` | `filtrat.api.credits.getRateCard` | `read` | Check the Filtrat credit rates, charge conditions, and USD prices for packs and plans. Access through Corsair uses your configured Filtrat connection. |
| `customColumns.create` | `filtrat.api.customColumns.create` | `write` | A question answered for each lead or company, with its answer type. Rate limit: 30 requests a minute. |
| `customColumns.delete` | `filtrat.api.customColumns.delete` | `destructive` | Rate limit: 30 requests a minute. |
| `customColumns.get` | `filtrat.api.customColumns.get` | `read` | Rate limit: 30 requests a minute. |
| `customColumns.list` | `filtrat.api.customColumns.list` | `read` | Your AI column definitions. Rate limit: 30 requests a minute. |
| `customColumns.replace` | `filtrat.api.customColumns.replace` | `write` | Rate limit: 30 requests a minute. |
| `domains.exportCsv` | `filtrat.api.domains.exportCsv` | `read` | Download filtered domain inspection history as CSV. Rate limit: 10 requests a minute. |
| `domains.inspect` | `filtrat.api.domains.inspect` | `read` | A domain's mail setup: mail provider, catch-all, security gateway. Free. Rate limit: 20 requests a minute. |
| `domains.inspectBatch` | `filtrat.api.domains.inspectBatch` | `destructive` | Rate limit: 10 requests a minute. |
| `domains.listHistory` | `filtrat.api.domains.listHistory` | `read` | Rate limit: 30 requests a minute. |
| `domains.lookup` | `filtrat.api.domains.lookup` | `read` | The pattern a domain's addresses follow (e.g. `first.last`). 15 credits, cached per domain. Rate limit: 10 requests a minute. |
| `emails.find` | `filtrat.api.emails.find` | `read` | Finds a person's work email from their name and company domain (or website URL). Also pass `company_name` and `linkedin_url` when you have them: they correct a domain that doesn't receive mail and complete a shortened last name. 20 credits when found, 25 when it needed catch-all resolution; not found is free. Answers within 175 seconds. Send an `Idempotency-Key` header to retry safely: a repeat gets the first call's answer (waiting for it while it runs) and is never charged twice. Rate limit: 200 requests a minute. |
| `emails.findByProfile` | `filtrat.api.emails.findByProfile` | `read` | Reads the person's name and current company from their LinkedIn profile, then finds their work email. 10 credits for the profile (free if we can't read it) plus 20 when an email is found. Rate limit: 100 requests a minute. |
| `emails.verify` | `filtrat.api.emails.verify` | `read` | Checks one address against its mail server. Returns `status` (`verified`, `invalid`, `catchall`, `risky`, `unknown`), a confidence score, and the domain's mail setup. Set `resolve_catchall` to resolve a catch-all address to deliverable or bounce (+5 credits, only when it gets a clear answer). 1 credit for a valid or invalid result; unknown is free. Re-checking an address you already checked in the last 180 days is free when we have its result, `resolve_catchall` or not (a catch-all resolved before comes back resolved, for free). Resolving a catch-all for the first time is charged; `skip_cache=true` always runs a fresh, charged check. Answers within 175 seconds. Send an `Idempotency-Key` header to retry safely: a repeat gets the first call's answer (waiting for it while it runs) and is never charged twice. Rate limit: 200 requests a minute. |
| `enrichmentJobs.cancel` | `filtrat.api.enrichmentJobs.cancel` | `destructive` | Cancel a run in the selected Filtrat workspace. |
| `enrichmentJobs.create` | `filtrat.api.enrichmentJobs.create` | `destructive` | Fills the given columns for a list's leads or companies in the background. Each found value can consume credits. Use enrichmentJobs.estimate to see the cost with your workspace settings. Rate limit: 20 requests a minute. |
| `enrichmentJobs.estimate` | `filtrat.api.enrichmentJobs.estimate` | `read` | How many cells a run would fill (filled cells are skipped) and what it would cost. Rate limit: 60 requests a minute. |
| `enrichmentJobs.get` | `filtrat.api.enrichmentJobs.get` | `read` | Get a run in the selected Filtrat workspace. |
| `eventWatchers.cancel` | `filtrat.api.eventWatchers.cancel` | `destructive` | Stop an event watcher in the selected Filtrat workspace. |
| `eventWatchers.create` | `filtrat.api.eventWatchers.create` | `destructive` | Adds an event's attendees to a lead list, now and as new ones join. Attendees are free; people who like, comment on or repost the event's post cost 10 credits each. |
| `eventWatchers.delete` | `filtrat.api.eventWatchers.delete` | `destructive` | Delete an event watcher in the selected Filtrat workspace. |
| `eventWatchers.list` | `filtrat.api.eventWatchers.list` | `read` | List event watchers in the selected Filtrat workspace. |
| `eventWatchers.pause` | `filtrat.api.eventWatchers.pause` | `destructive` | Pause an event watcher in the selected Filtrat workspace. |
| `eventWatchers.refresh` | `filtrat.api.eventWatchers.refresh` | `destructive` | Check an event watcher now in the selected Filtrat workspace. |
| `eventWatchers.resume` | `filtrat.api.eventWatchers.resume` | `destructive` | Resume an event watcher in the selected Filtrat workspace. |
| `exclusions.check` | `filtrat.api.exclusions.check` | `read` | Whether a domain, email, company name or LinkedIn URL is on one of your active lists. |
| `exclusions.delete` | `filtrat.api.exclusions.delete` | `destructive` | Delete an exclusion list in the selected Filtrat workspace. |
| `exclusions.list` | `filtrat.api.exclusions.list` | `read` | List exclusion lists in the selected Filtrat workspace. |
| `exclusions.listEntries` | `filtrat.api.exclusions.listEntries` | `read` | A page of the list's values, searchable. |
| `exclusions.update` | `filtrat.api.exclusions.update` | `write` | Rename or switch on/off in the selected Filtrat workspace. |
| `exclusions.upload` | `filtrat.api.exclusions.upload` | `destructive` | A CSV or XLSX of domains, emails, company names or LinkedIn URLs. Imported in the background; its values are stored encrypted and only ever used for your account. |
| `finderJobs.delete` | `filtrat.api.finderJobs.delete` | `destructive` | Deletes a job and its rows. |
| `finderJobs.exportCsv` | `filtrat.api.finderJobs.exportCsv` | `read` | The job's rows as a CSV, with your original columns. Rate limit: 10 requests a minute. |
| `finderJobs.get` | `filtrat.api.finderJobs.get` | `read` | Status, progress and how many emails were found. Poll until `state` is `done`. With `include=rows`, a done job's answer also carries every row (jobs up to 10,000 rows; larger ones: page through `GET /bulk-finder/jobs/{job_id}/rows`). Rate limit: 60 requests a minute. |
| `finderJobs.list` | `filtrat.api.finderJobs.list` | `read` | Your finder jobs, newest first. Rate limit: 30 requests a minute. |
| `finderJobs.listRows` | `filtrat.api.finderJobs.listRows` | `read` | The job's results, one row per person, paginated and filterable. Rate limit: 60 requests a minute. |
| `finderJobs.previewRefind` | `filtrat.api.finderJobs.previewRefind` | `read` | How many rows a re-find would search again, and what it would cost. |
| `finderJobs.reFind` | `filtrat.api.finderJobs.reFind` | `destructive` | Starts a new job searching again for the not-found rows of an earlier job. |
| `finderJobs.resume` | `filtrat.api.finderJobs.resume` | `destructive` | Continues the rows a job skipped when it ran out of credits. Rate limit: 5 requests a minute. |
| `finderJobs.retryRow` | `filtrat.api.finderJobs.retryRow` | `destructive` | Searches again for one skipped or not-found row. Rate limit: 10 requests a minute. |
| `finderJobs.startFromFile` | `filtrat.api.finderJobs.startFromFile` | `destructive` | Upload a CSV (multipart) and map its name, domain and company columns. Rate limit: 5 requests a minute. Each found result costs up to 25 credits with catch-all resolution. |
| `finderJobs.startFromList` | `filtrat.api.finderJobs.startFromList` | `destructive` | Starts finding emails for a list of `contacts` (a name and a domain; add `company_name` and `linkedin_url` when you have them). Returns the job; poll `GET /bulk-finder/jobs/{job_id}`. 20 credits per email found (25 when it needed catch-all resolution). Contacts with a `linkedin_url` can be looked up on LinkedIn (10 credits per profile returned): `linkedin_lookup` `missing` (default, as for a file upload: only people not found on their domain), `all`, or `off` to skip the lookup and its credits. Rate limit: 5 requests a minute. Each found result costs up to 25 credits with catch-all resolution. |
| `finderJobs.stop` | `filtrat.api.finderJobs.stop` | `destructive` | Stops a running job. Rows already done keep their results. |
| `groupWatchers.cancel` | `filtrat.api.groupWatchers.cancel` | `destructive` | Stop a group watcher in the selected Filtrat workspace. |
| `groupWatchers.create` | `filtrat.api.groupWatchers.create` | `destructive` | Watches a LinkedIn group, free. `watch_type` `members` adds its new members to a lead list; `posts` keeps its new posts, read with `GET /monitors/group-watchers/{watcher_id}/posts` (no leads are added). |
| `groupWatchers.delete` | `filtrat.api.groupWatchers.delete` | `destructive` | Delete a group watcher in the selected Filtrat workspace. |
| `groupWatchers.list` | `filtrat.api.groupWatchers.list` | `read` | List group watchers in the selected Filtrat workspace. |
| `groupWatchers.listPosts` | `filtrat.api.groupWatchers.listPosts` | `read` | Get a group watcher's posts in the selected Filtrat workspace. |
| `groupWatchers.pause` | `filtrat.api.groupWatchers.pause` | `destructive` | Pause a group watcher in the selected Filtrat workspace. |
| `groupWatchers.refresh` | `filtrat.api.groupWatchers.refresh` | `destructive` | Check a group watcher now in the selected Filtrat workspace. |
| `groupWatchers.resume` | `filtrat.api.groupWatchers.resume` | `destructive` | Resume a group watcher in the selected Filtrat workspace. |
| `icps.cancelScoreJobs` | `filtrat.api.icps.cancelScoreJobs` | `destructive` | Cancel a scoring run in the selected Filtrat workspace. |
| `icps.clearScores` | `filtrat.api.icps.clearScores` | `destructive` | Removes one ICP's scores from a list. Scoring it again reuses earlier checks. Rate limit: 5 requests a minute. |
| `icps.create` | `filtrat.api.icps.create` | `write` | Describe the fit in plain words (`company_fit_text`, `person_fit_text`, `disqualify_text`): they are turned into checkable criteria, returned in the response. Rate limit: 30 requests a minute. |
| `icps.delete` | `filtrat.api.icps.delete` | `destructive` | Stops its running scores and removes its scores from every list. |
| `icps.estimateScore` | `filtrat.api.icps.estimateScore` | `read` | How many rows would be scored and the most it can cost (reused results cost less). |
| `icps.getTest` | `filtrat.api.icps.getTest` | `read` | Get the test results in the selected Filtrat workspace. |
| `icps.list` | `filtrat.api.icps.list` | `read` | The profile's ICPs with their criteria. |
| `icps.listAll` | `filtrat.api.icps.listAll` | `read` | Every ICP on your account, across profiles. Rate limit: 30 requests a minute. |
| `icps.listScoreJobs` | `filtrat.api.icps.listScoreJobs` | `read` | Every list scored with this ICP, with its latest run's progress. |
| `icps.replace` | `filtrat.api.icps.replace` | `write` | Rescoring after an edit re-checks only the criteria that changed (half price). |
| `icps.resumeScoreJobs` | `filtrat.api.icps.resumeScoreJobs` | `destructive` | Continues a run that stopped (e.g. out of credits). |
| `icps.score` | `filtrat.api.icps.score` | `destructive` | Scores a lead or company list in the background: each row gets a fit label (Strong fit, Partial, Low fit, Disqualified, Needs data), a percentage and the reason for every criterion. 15 credits per row (5 with your own AI key). Rate limit: 10 requests a minute. |
| `icps.scoreRow` | `filtrat.api.icps.scoreRow` | `destructive` | Scores a single lead or company and returns its score. Rate limit: 30 requests a minute. |
| `icps.test` | `filtrat.api.icps.test` | `destructive` | Scores a handful of leads or companies (from a list, or pasted LinkedIn URLs) without charging, so you can check the ICP judges them as you would. Rate limit: 10 requests a minute. |
| `leadImports.cancel` | `filtrat.api.leadImports.cancel` | `destructive` | Stops the import; the people already added stay in the list. |
| `leadImports.estimateFile` | `filtrat.api.leadImports.estimateFile` | `read` | How many people (rows with a LinkedIn profile URL), repeats and emails the file has with your mapping, and the prices. Rate limit: 20 requests a minute. |
| `leadImports.getProgress` | `filtrat.api.leadImports.getProgress` | `read` | The list's latest import: `status`, `phase` (`profiles`, `verify`, `find`, `done`), how many people were added, already on the list or skipped, how many of your emails were kept or found again, and the credits. |
| `leadImports.pause` | `filtrat.api.leadImports.pause` | `destructive` | Pause an import in the selected Filtrat workspace. |
| `leadImports.previewFile` | `filtrat.api.leadImports.previewFile` | `read` | The file's columns, its first rows, the columns we recognised and how many people and emails it has. Rate limit: 20 requests a minute. |
| `leadImports.resume` | `filtrat.api.leadImports.resume` | `destructive` | Continues a paused import (also after topping up credits). |
| `leadImports.startFromFile` | `filtrat.api.leadImports.startFromFile` | `destructive` | The same as `import/rows` from a CSV or XLSX file: `mapping` (JSON) names the `linkedin_url` column (required) and optionally `email`, `name`, `first_name`, `last_name`; `options` as for `import/rows`. Every column of the file is kept and exported back. Rate limit: 10 requests a minute. |
| `leadImports.startFromRows` | `filtrat.api.leadImports.startFromRows` | `destructive` | Adds people to the list by their LinkedIn profile URL (`linkedin.com/in/...`), with an `email` where you have one and your own `fields` (kept with the lead and exported back). In the background, each person's profile and company are looked up (10 credits a profile found, free again for 30 days), the emails you gave are checked (kept when valid; found again when invalid, at a company they've left, or personal) and work emails are found for the rest (20 credits per email found). `options`: `verify_emails`, `find_emails`, `resolve_catchall` (all on by default). Poll `GET .../import`. Rate limit: 10 requests a minute. |
| `leadLists.addLeads` | `filtrat.api.leadLists.addLeads` | `destructive` | Adds leads to the list. Leads already in it are skipped. Rate limit: 30 requests a minute. |
| `leadLists.create` | `filtrat.api.leadLists.create` | `write` | Create a lead list in the selected Filtrat workspace. |
| `leadLists.delete` | `filtrat.api.leadLists.delete` | `destructive` | Deletes the list and its leads. |
| `leadLists.deleteLeads` | `filtrat.api.leadLists.deleteLeads` | `destructive` | Removes the given leads from the list. |
| `leadLists.exportCsv` | `filtrat.api.leadLists.exportCsv` | `read` | The list's leads as a CSV, with the columns the app exports (readable names and values). Pass `format=legacy` for the earlier snake_case columns with stored values (`first_name`, `found_email`, `email_status`: `found` / `not_found`, `catch_all`, ...). |
| `leadLists.findEmails` | `filtrat.api.leadLists.findEmails` | `destructive` | Finds emails for the list's leads that don't have one (or only `lead_ids`). Runs in the background; poll `find-emails/status`. 20 credits per email found (25 with catch-all resolution). Rate limit: 5 requests a minute. |
| `leadLists.get` | `filtrat.api.leadLists.get` | `read` | Get a lead list in the selected Filtrat workspace. |
| `leadLists.getFindEmails` | `filtrat.api.leadLists.getFindEmails` | `read` | Progress of the list's email finding: done, found, not found. |
| `leadLists.list` | `filtrat.api.leadLists.list` | `read` | Your lead lists with their lead and email counts. |
| `leadLists.listLeads` | `filtrat.api.leadLists.listLeads` | `read` | The list's leads, paginated, with their email, email status, company and ICP scores. `origins` says how each lead reached the list, newest first: the monitor, post, event or group (`kind`, `source_name`, `source_url`), the search `keywords`, the post (`post_url`, `post_text`, `posted_at`, `post_author`), how they engaged (`engagement`: posted, liked, commented, replied, reposted, attended, member) and their own `comment`. |
| `leadLists.update` | `filtrat.api.leadLists.update` | `write` | Rename a lead list in the selected Filtrat workspace. |
| `leads.listAlsoIn` | `filtrat.api.leads.listAlsoIn` | `read` | Your other lead lists with the same person, each with how they came into it (`origins`). |
| `leads.update` | `filtrat.api.leads.update` | `destructive` | Sets or clears a lead's email and its status. |
| `linkedin.getCompany` | `filtrat.api.linkedin.getCompany` | `read` | A company's LinkedIn page by slug, numeric id or URL. Rate limit: 30 requests a minute. |
| `linkedin.getProfile` | `filtrat.api.linkedin.getProfile` | `read` | A person's LinkedIn profile: name, headline, current and past positions. Rate limit: 30 requests a minute. |
| `linkedin.getUsage` | `filtrat.api.linkedin.getUsage` | `read` | How much of each connected account's daily LinkedIn allowance is used. |
| `linkedin.listAccounts` | `filtrat.api.linkedin.listAccounts` | `read` | The LinkedIn and Sales Navigator accounts you connected in the app. Searches and captures take one of their ids as `account_id` / `linkedin_account_id`. |
| `linkedin.listEventAttendees` | `filtrat.api.linkedin.listEventAttendees` | `destructive` | The people attending an event. Rate limit: 5 requests a minute. |
| `linkedin.listPostEngagers` | `filtrat.api.linkedin.listPostEngagers` | `destructive` | The people who liked, commented on or reposted a post. Rate limit: 10 requests a minute. |
| `linkedinSearch.companies` | `filtrat.api.linkedinSearch.companies` | `read` | Company search from a Sales Navigator URL or filters. Free. Rate limit: 10 requests a minute. |
| `linkedinSearch.events` | `filtrat.api.linkedinSearch.events` | `destructive` | Events matching keywords. Rate limit: 10 requests a minute. |
| `linkedinSearch.groups` | `filtrat.api.linkedinSearch.groups` | `destructive` | Groups matching keywords. Rate limit: 10 requests a minute. |
| `linkedinSearch.jobs` | `filtrat.api.linkedinSearch.jobs` | `destructive` | Job posts matching keywords and filters. Rate limit: 10 requests a minute. |
| `linkedinSearch.listFilterValues` | `filtrat.api.linkedinSearch.listFilterValues` | `read` | Finds the ids LinkedIn uses for filter values (locations, industries, companies, titles), for structured searches. Rate limit: 30 requests a minute. |
| `linkedinSearch.people` | `filtrat.api.linkedinSearch.people` | `destructive` | People search from a Sales Navigator or LinkedIn search URL, or from structured filters. Free, except LinkedIn company page URLs in the `company` filter: each is looked up to its LinkedIn id (20 credits per company found, free again for 30 days; numeric ids are free); the response's `company_lookups` says what was charged. To save the results, start a capture (`POST /capture-jobs`). Rate limit: 10 requests a minute. |
| `linkedinSearch.posts` | `filtrat.api.linkedinSearch.posts` | `destructive` | Posts matching keywords, each with its full text, author, the post it reshares (for a repost), what is attached to it, mentions and hashtags. Ask for up to 200 posts with `limit`; continue with `next_cursor`. Narrow it with `exclude_words` (searched as NOT terms) and author titles (`author_titles`, `exclude_author_titles`, matched on the author's headline). Dates: `date_posted` `past-24h`, `past-week`, `past-month` (the default) or `any` (no date filter: older posts too), or a period with `date_from` / `date_to` (YYYY-MM-DD; only posts in it are returned). A search reaches about 250 posts per keyword (`start` up to 200, 50 at a time), whatever the dates and sort: for history over months, use `sort_by` `relevance` and several specific phrases, each with its own 250. Rate limit: 10 requests a minute. |
| `monitors.captureAuthors` | `filtrat.api.monitors.captureAuthors` | `destructive` | Adds the authors of the given posts to a lead list. |
| `monitors.captureCompanies` | `filtrat.api.monitors.captureCompanies` | `destructive` | Adds the companies of the given posts to a company list. |
| `monitors.create` | `filtrat.api.monitors.create` | `destructive` | Watches a profile or company page for new posts (and, for people, job changes). |
| `monitors.createKeyword` | `filtrat.api.monitors.createKeyword` | `destructive` | Watches LinkedIn for new posts or jobs matching keywords. A post monitor searches the past week on each check unless `date_range` says otherwise. |
| `monitors.createMany` | `filtrat.api.monitors.createMany` | `destructive` | Watches up to 1,000 LinkedIn profiles with the same settings. Profiles you already watch, repeats and links that aren't profiles are skipped; past your plan's monitor limit, the first ones that fit are watched and the rest listed in `over_limit`. Send `dry_run: true` to only count. |
| `monitors.delete` | `filtrat.api.monitors.delete` | `destructive` | Delete a monitor in the selected Filtrat workspace. |
| `monitors.get` | `filtrat.api.monitors.get` | `read` | One monitor, with `checking` and `last_check`: poll it to follow a check started with refresh. |
| `monitors.list` | `filtrat.api.monitors.list` | `read` | List monitors in the selected Filtrat workspace. |
| `monitors.listPosts` | `filtrat.api.monitors.listPosts` | `read` | Get a monitor's posts in the selected Filtrat workspace. |
| `monitors.refresh` | `filtrat.api.monitors.refresh` | `destructive` | Starts a check and returns at once (`{"ok": true, "status": "checking", "started": true, "new_posts": null}`; `started` is false when a check was already running). The check runs in the background, so `new_posts` is always `null` here (it is kept for clients that read it): poll `GET /monitors/{monitor_id}` until `checking` is false, then `last_check` says what it found (`last_check.new_posts`). A keyword post monitor reads deeper while most of what it finds is new, so a check can take a minute or two. |
| `monitors.update` | `filtrat.api.monitors.update` | `destructive` | Change any of a monitor's settings; send only the ones to change: `name`, `interval_hours` (how often it checks), `signal_icp_id` (the ICP posts are judged against; `""` clears it), `linkedin_account_id`, `status`. Keyword monitors can change their `keywords` and, for posts, `date_range` and `post_filters`. Author capture: `capture_authors`, `capture_list_id`, `capture_authors_from` and `capture_icp_authors_only`; keyword post monitors also `capture_engagers` (who comments on / likes their posts). |
| `personas.list` | `filtrat.api.personas.list` | `read` | The companies you sell for (your own, or clients'), each with its ICPs. ICPs belong to a profile. |
| `postWatchers.cancel` | `filtrat.api.postWatchers.cancel` | `destructive` | Stop a post watcher in the selected Filtrat workspace. |
| `postWatchers.create` | `filtrat.api.postWatchers.create` | `destructive` | Adds the people who engage with a post to a lead list, now (`include_existing`) and on every check. 10 credits per profile, up to `monthly_credit_cap` a month. |
| `postWatchers.delete` | `filtrat.api.postWatchers.delete` | `destructive` | Delete a post watcher in the selected Filtrat workspace. |
| `postWatchers.list` | `filtrat.api.postWatchers.list` | `read` | List post watchers in the selected Filtrat workspace. |
| `postWatchers.pause` | `filtrat.api.postWatchers.pause` | `destructive` | Pause a post watcher in the selected Filtrat workspace. |
| `postWatchers.refresh` | `filtrat.api.postWatchers.refresh` | `destructive` | Check a post watcher now in the selected Filtrat workspace. |
| `postWatchers.resume` | `filtrat.api.postWatchers.resume` | `destructive` | Resume a post watcher in the selected Filtrat workspace. |
| `profileJobs.changeStatus` | `filtrat.api.profileJobs.changeStatus` | `destructive` | `action`: `pause`, `resume` or `cancel`. |
| `profileJobs.exportCsv` | `filtrat.api.profileJobs.exportCsv` | `read` | Your file's columns, then the LinkedIn ones. |
| `profileJobs.get` | `filtrat.api.profileJobs.get` | `read` | `status`, how many emails are done, `found` (verified), `unverified` and the credits charged. |
| `profileJobs.list` | `filtrat.api.profileJobs.list` | `read` | Your Email → LinkedIn jobs, newest first. |
| `profileJobs.listRows` | `filtrat.api.profileJobs.listRows` | `read` | The job's rows (paginated with `offset` and `limit`, filter with `status`: `found`, `unverified`, `not_found`, `invalid`, `queued`), each with the profile fields; `details=true` adds `work_history` and `company`. |
| `profileJobs.preview` | `filtrat.api.profileJobs.preview` | `read` | The file's columns, first rows and the email column found. Rate limit: 20 requests a minute. |
| `profileJobs.saveToList` | `filtrat.api.profileJobs.saveToList` | `destructive` | Adds the people the job found to a lead list (`list_id`, or `list_name` for a new one), with the email they were looked up by, their profile and company. Their profile isn't charged again. `only_verified` (default true); `verify_emails` checks the emails (1 credit each) and finds a new one where it's invalid. Runs as a lead import: poll `GET /leads/lists/{list_id}/import`. Rate limit: 10 requests a minute. |
| `profileJobs.startFromFile` | `filtrat.api.profileJobs.startFromFile` | `destructive` | The same as `bulk/list` from a CSV or XLSX file; `email_column` names the column (found automatically when left out). Your columns come back in the export. Rate limit: 10 requests a minute. Each verified profile costs up to 2,500 credits when deep lookup is enabled. |
| `profileJobs.startFromList` | `filtrat.api.profileJobs.startFromList` | `destructive` | Starts a background job for up to 50,000 `emails` (and `deep`, as for a single lookup). Returns the job; poll `GET /email-to-linkedin/bulk/{job_id}`. 30 credits per verified profile; out of credits the job pauses until you top up and call `resume`. Rate limit: 10 requests a minute. Each verified profile costs up to 2,500 credits when deep lookup is enabled. |
| `profiles.findByEmail` | `filtrat.api.profiles.findByEmail` | `read` | The person's `linkedin_url`, `full_name`, `job_title`, `company_name`, `company_linkedin_url`, `industry` and `location` from their work email. `verified` is true when they work at the email's company now. 30 credits for a verified profile; not found and unverified answers are free, and the same email is free again for 30 days. Takes 5–20 seconds. `details: true` adds `work_history` (their jobs: title, company, dates) and `company` (domain, website, size, headquarters, founded, description), at no extra charge. `deep: true` (off by default) also searches a larger database when the usual lookup can't verify the person: 2500 credits when it finds and verifies them, nothing when it doesn't. Not found answers say why in `reason` (`not_found`, `ambiguous`: several people at the company fit the email, `too_short`, `personal`: a personal address like gmail.com, `invalid`, `unavailable`: the search couldn't run, try again later). Rate limit: 60 requests a minute. |
| `signalTopics.create` | `filtrat.api.signalTopics.create` | `write` | `name`, `about` (what to be alerted about, e.g. "AI governance, AI regulation, responsible AI") and `ignore` (what never to alert on; routine social posts by default). Rate limit: 30 requests a minute. |
| `signalTopics.delete` | `filtrat.api.signalTopics.delete` | `destructive` | Its monitors go back to judging for the company profile. |
| `signalTopics.list` | `filtrat.api.signalTopics.list` | `read` | Topic alerts of the workspace's company profiles. A monitor with `signal_topic_id` flags the posts and comments about the topic (the person's own words, not a passing mention) instead of buying signals, and never the ones its `ignore` text describes or routine social posts. |
| `signalTopics.update` | `filtrat.api.signalTopics.update` | `write` | Rate limit: 120 requests a minute. |
| `usage.listHistory` | `filtrat.api.usage.listHistory` | `read` | Everything that used credits this calendar month, newest first: one line per action, or per run for per-item charges (post engagers, company matching and enrichment, AI columns, ICP scoring), each with its `event_type`, a `label` and the credits it cost. Refunds and top-ups are in `GET /billing/ledger`. Rate limit: 30 requests a minute. |
| `verificationJobs.delete` | `filtrat.api.verificationJobs.delete` | `destructive` | Deletes a job and its rows. |
| `verificationJobs.exportCsv` | `filtrat.api.verificationJobs.exportCsv` | `read` | The job's rows as a CSV, with your original columns. Rate limit: 10 requests a minute. |
| `verificationJobs.get` | `filtrat.api.verificationJobs.get` | `read` | Status, progress and the count of each result. `state` sums up the whole job, catch-all resolution included: poll until it is `done`. With `include=rows`, a done job's answer also carries every row (jobs up to 10,000 rows; larger ones: page through `GET /bulk/jobs/{job_id}/rows`). Rate limit: 60 requests a minute. |
| `verificationJobs.list` | `filtrat.api.verificationJobs.list` | `read` | Your verification jobs, newest first. Rate limit: 30 requests a minute. |
| `verificationJobs.listRows` | `filtrat.api.verificationJobs.listRows` | `read` | The job's results, one row per address, paginated and filterable by status. Rate limit: 60 requests a minute. |
| `verificationJobs.previewReverification` | `filtrat.api.verificationJobs.previewReverification` | `read` | How many of the job's addresses a re-verification would check, and what it would cost. |
| `verificationJobs.resolveCatchalls` | `filtrat.api.verificationJobs.resolveCatchalls` | `destructive` | Resolves the job's catch-all addresses to deliverable or bounce: +5 credits each, only when resolved. Rate limit: 5 requests a minute. |
| `verificationJobs.resumeResolve` | `filtrat.api.verificationJobs.resumeResolve` | `destructive` | Continues the rows a job skipped when it ran out of credits. Rate limit: 5 requests a minute. |
| `verificationJobs.reVerify` | `filtrat.api.verificationJobs.reVerify` | `destructive` | Starts a new job re-checking the selected statuses of an earlier job (e.g. `unknown` and `catchall`), for lists you verified a while ago. |
| `verificationJobs.startFromFile` | `filtrat.api.verificationJobs.startFromFile` | `destructive` | Upload a CSV (multipart) and name the column holding the emails. The other columns are kept and come back in the export. Rate limit: 5 requests a minute. Each non-cached result costs up to 6 credits with catch-all resolution. |
| `verificationJobs.startFromList` | `filtrat.api.verificationJobs.startFromList` | `destructive` | Starts verifying a list of addresses (`emails`) in the background and returns the job. Poll `GET /bulk/jobs/{job_id}` for progress. Set `auto_resolve_catchall` to resolve catch-all addresses as part of the job. Rate limit: 5 requests a minute. Each non-cached result costs up to 6 credits with catch-all resolution. |
| `webhooks.delete` | `filtrat.api.webhooks.delete` | `destructive` | Deletes it and its delivery log. |
| `webhooks.get` | `filtrat.api.webhooks.get` | `read` | Get a webhook in the selected Filtrat workspace. |
| `webhooks.list` | `filtrat.api.webhooks.list` | `read` | The workspace's webhooks and the events you can subscribe to. |
| `webhooks.listDeliveries` | `filtrat.api.webhooks.listDeliveries` | `read` | Events sent to the webhook, newest first, with each one's attempts and your endpoint's last answer. Kept for 30 days. |
| `webhooks.resendDelivery` | `filtrat.api.webhooks.resendDelivery` | `destructive` | Sends the same event (same id and body) again now, once. Rate limit: 30 requests a minute. |
| `webhooks.test` | `filtrat.api.webhooks.test` | `destructive` | Sends a `webhook.test` event now, once, and returns what your endpoint answered. Works on a webhook that's turned off, to check a fix. Rate limit: 10 requests a minute. |
| `webhooks.update` | `filtrat.api.webhooks.update` | `destructive` | Change the URL, events or description, or turn it off and on (`enabled`). Turning it off cancels the deliveries waiting for a retry. Rate limit: 30 requests a minute. |
| `workspaces.archive` | `filtrat.api.workspaces.archive` | `destructive` | Its monitors and watchers pause; its lists, signals and exclusion lists are kept. Archived workspaces don't count toward your plan's limit. The default workspace can't be archived. |
| `workspaces.create` | `filtrat.api.workspaces.create` | `write` | A new client from its website: the name is taken from the site unless you give one, and its company profile (what it sells, to whom, suggested ICPs) is read from the website in the background, in a minute or two. Without a website, an empty profile to fill in. Refused with `WORKSPACE_LIMIT` beyond your plan's workspaces. |
| `workspaces.getSpend` | `filtrat.api.workspaces.getSpend` | `read` | Credits spent per workspace in a month (default: this month), archived ones included. Spending from before workspaces existed shows as `unassigned`. |
| `workspaces.list` | `filtrat.api.workspaces.list` | `read` | Your active workspaces (default first) and archived ones, each with its lists, monitors and credits spent this month; your plan's limit; and the workspace this request works in. |
| `workspaces.move` | `filtrat.api.workspaces.move` | `destructive` | Moves a lead or company list, a monitor or watcher (with its signals), or an exclusion list to another workspace. An exclusion list can also apply to every workspace (`to`: null). |
| `workspaces.restore` | `filtrat.api.workspaces.restore` | `write` | Back among your active workspaces (within your plan's limit). Paused monitors stay paused: resume the ones you want. |
| `workspaces.scopeLinkedinAccounts` | `filtrat.api.workspaces.scopeLinkedinAccounts` | `destructive` | Which workspaces may use a connected LinkedIn account (`workspace_ids`: null for all of them). Its daily LinkedIn limits stay one budget, shared by those workspaces. |
| `workspaces.update` | `filtrat.api.workspaces.update` | `write` | Rename it, change its color, or make it the default: the workspace requests without a workspace work in. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/filtrat

## License

Apache-2.0
