# @corsair-dev/outbounddev

Search and enrich business contacts, manage lists and campaigns, and read outreach conversations.

## Install

```bash
pnpm add @corsair-dev/outbounddev
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.connectEmail` | `outbounddev.api.accounts.connectEmail` | `destructive` | Connect a mailbox. Connects any mailbox with SMTP and IMAP: both sign-ins are checked before it is saved, and replies come back over IMAP. Connecting a mailbox the organization has signs it in again and keeps its settings. |
| `accounts.connectEmailBulk` | `outbounddev.api.accounts.connectEmailBulk` | `destructive` | Connect mailboxes in bulk. |
| `accounts.delete` | `outbounddev.api.accounts.delete` | `destructive` | Disconnect a sending account. Disconnects a mailbox, with its synced emails and warmup, or a LinkedIn seat: campaigns stop sending from it. Disconnecting it again answers `404` `account_not_found`. |
| `accounts.get` | `outbounddev.api.accounts.get` | `read` | Get a sending account. One mailbox (`email`) or LinkedIn seat (`linkedin`), with its signature. A seat also shows its status and its daily and weekly limits with what is left of them. An account the organization does not have answers `404` `account_not_found`. |
| `accounts.getEmailBulkStatus` | `outbounddev.api.accounts.getEmailBulkStatus` | `read` | Get the mailbox import status. Whether a mailbox import is still connecting mailboxes, and when it started. It says so for the organization, not for one import. |
| `accounts.list` | `outbounddev.api.accounts.list` | `read` | List sending accounts. The organization's mailboxes and LinkedIn seats, each with its `channel`: whether campaigns may send from it (`isActive`) and whether its sign-in works (`isConnected`). A mailbox shows how many emails it sends a day, what is left of that today, and its warmup. |
| `accounts.pauseEmail` | `outbounddev.api.accounts.pauseEmail` | `write` | Pause a mailbox. Stops campaigns sending from a mailbox: `isActive` becomes false. A mailbox the organization does not have answers `404` `account_not_found`. |
| `accounts.pauseEmailWarmup` | `outbounddev.api.accounts.pauseEmailWarmup` | `write` | Pause a mailbox's warmup. Pauses a mailbox's warmup. A mailbox whose warmup never started answers `404` `warmup_not_found`. |
| `accounts.resumeEmail` | `outbounddev.api.accounts.resumeEmail` | `destructive` | Resume a mailbox. Lets campaigns send from a paused mailbox again. A mailbox the organization does not have answers `404` `account_not_found`. |
| `accounts.startEmailWarmup` | `outbounddev.api.accounts.startEmailWarmup` | `destructive` | Start a mailbox's warmup. Starts warming a mailbox up, or starts a paused warmup again: it exchanges emails with other mailboxes so providers come to trust it. Follow it in the mailbox's `warmup`. Warmup sends under the mailbox's sender name: one without a name answers `409` `mailbox_name_required`. Included at no charge. |
| `accounts.update` | `outbounddev.api.accounts.update` | `write` | Update a sending account. |
| `campaigns.addLeadsResume` | `outbounddev.api.campaigns.addLeadsResume` | `destructive` | Resume a lead. Starts a stopped lead's sequence again from where it stopped and queues its next message at once (`nextSend`). A lead who unsubscribed, by an email's unsubscribe link or by asking in a reply, answers `409` `lead_unsubscribed`: nothing is sent and the lead stays stopped. |
| `campaigns.addLeadsStop` | `outbounddev.api.campaigns.addLeadsStop` | `write` | Stop a lead. Stops one lead's sequence in a campaign: nothing more is sent to them from it. Stopping a stopped lead changes nothing. A lead the campaign does not have answers `404` `lead_not_found`. |
| `campaigns.addLists` | `outbounddev.api.campaigns.addLists` | `destructive` | Add a list to a campaign. |
| `campaigns.addPeople` | `outbounddev.api.campaigns.addPeople` | `destructive` | Add people to a campaign. |
| `campaigns.addSteps` | `outbounddev.api.campaigns.addSteps` | `write` | Add a step to a campaign. |
| `campaigns.addStepsCopyVariant` | `outbounddev.api.campaigns.addStepsCopyVariant` | `destructive` | Copy an A/B variant. Replaces the steps of one variant of an A/B split with copies of the other's, so you can change one thing and compare. `stepId` is the split. A step that is not a split answers `422` `step_not_a_split`. |
| `campaigns.addStepsPreview` | `outbounddev.api.campaigns.addStepsPreview` | `read` | Preview a step. Writes a step for the first person on the campaign's lists, as they would get it, and answers it with that person. Nothing is saved or sent. A campaign with nobody to write for answers `422` `step_preview_unavailable`. |
| `campaigns.addStepsRegenerate` | `outbounddev.api.campaigns.addStepsRegenerate` | `write` | Rewrite a campaign's AI steps. Writes the topic of every `ai_generated` step of the campaign again, from its knowledge hub. Messages already queued keep what they say. |
| `campaigns.addStepsTestEmail` | `outbounddev.api.campaigns.addStepsTestEmail` | `destructive` | Send a step as a test email. |
| `campaigns.create` | `outbounddev.api.campaigns.create` | `write` | Create a campaign. |
| `campaigns.delete` | `outbounddev.api.campaigns.delete` | `destructive` | Delete a campaign. Deletes a campaign: nothing more is sent from it. Its people and lists are kept. Deleting it again answers `404` `campaign_not_found`. |
| `campaigns.duplicate` | `outbounddev.api.campaigns.duplicate` | `write` | Duplicate a campaign. Copies a campaign, with its settings and steps, into a new draft named `Copy of` and the original's name. Nobody is enrolled in the copy until you launch it. |
| `campaigns.get` | `outbounddev.api.campaigns.get` | `read` | Get a campaign. |
| `campaigns.getAbResults` | `outbounddev.api.campaigns.getAbResults` | `read` | Get a campaign's A/B results. |
| `campaigns.getQueue` | `outbounddev.api.campaigns.getQueue` | `read` | List a campaign's queue. A campaign's messages in one state: `approval_required` (written by AI and waiting for your approval), `scheduled` (going out at `scheduledAt`), `sent`, `skipped`, `stopped` (declined) or `overwritten` (replaced by an edit). |
| `campaigns.getReadiness` | `outbounddev.api.campaigns.getReadiness` | `read` | Check a campaign is ready to launch. |
| `campaigns.getStats` | `outbounddev.api.campaigns.getStats` | `read` | Get a campaign's stats. Messages sent, the people who opened and clicked, and replies, since `since` (12 months ago when left out). Opens and clicks are counted only while tracking is on. |
| `campaigns.getVariables` | `outbounddev.api.campaigns.getVariables` | `read` | List a campaign's variables. |
| `campaigns.launch` | `outbounddev.api.campaigns.launch` | `destructive` | Launch a campaign. Starts sending a draft campaign, or a paused one again with the messages it had queued. This is the only route that makes a campaign send. |
| `campaigns.list` | `outbounddev.api.campaigns.list` | `read` | List campaigns. The organization's campaigns, with what each has done: people enrolled, messages sent by kind, and opens, clicks, replies and positive replies as a count and a percentage of messages sent. Narrow them with `status`, `type` or `search`. |
| `campaigns.listLeads` | `outbounddev.api.campaigns.listLeads` | `read` | List a campaign's leads. The people enrolled in a campaign, as leads: where each is in the sequence, what they did (opened, clicked, replied, accepted an invitation), the A/B variants they were given and the account that first wrote to them. `search` matches a name or a company. |
| `campaigns.listSteps` | `outbounddev.api.campaigns.listSteps` | `read` | List a campaign's steps. The campaign's steps in the order they run, with their lanes: a step under a condition names it as `parentStepId`, with its lane as `branchKey`. |
| `campaigns.pause` | `outbounddev.api.campaigns.pause` | `write` | Pause a campaign. Stops a campaign from sending: its status becomes `stopped`, and its queued messages wait. Launch it again with `POST /v1/campaigns/{campaignId}/launch` to send them. While a launch or pause of the same campaign is running, it answers `409` `campaign_busy`. |
| `campaigns.removeSteps` | `outbounddev.api.campaigns.removeSteps` | `destructive` | Delete a step. Deletes a step from a campaign. A step the campaign does not have answers `404` `step_not_found`. |
| `campaigns.update` | `outbounddev.api.campaigns.update` | `write` | Update a campaign. Changes a campaign's settings: its name, start, sending days and time zone, lists and exclusions, tracking, daily limits and link. Send at least one; it answers the campaign as `GET /v1/campaigns/{campaignId}` does. |
| `campaigns.updateSteps` | `outbounddev.api.campaigns.updateSteps` | `write` | Update a step. Changes a step: a `manual` step's `subject` and `body` (sent together: they replace its whole message), an AI step's `topic`, the days it waits, or an A/B split's weights, at any time. A condition takes only `daysBetween`, its window of 1 to 30 days. |
| `campaignTemplates.create` | `outbounddev.api.campaignTemplates.create` | `write` | Save a campaign as a template. Keeps a campaign's steps and schedule as a template. Start a campaign from it with `templateId` on `POST /v1/campaigns`. |
| `campaignTemplates.delete` | `outbounddev.api.campaignTemplates.delete` | `destructive` | Delete a campaign template. Deletes a template. Campaigns made from it keep their steps. Another organization's template answers `404` `template_not_found`. |
| `campaignTemplates.list` | `outbounddev.api.campaignTemplates.list` | `read` | List campaign templates. The organization's campaign templates, up to 100, each with its steps and schedule. |
| `companies.count` | `outbounddev.api.companies.count` | `read` | Count companies. Counts the companies a search would find, without listing them. Send exactly one of `query`, `filters`, `savedSearchId` or `savedSearchName`, as the search takes them. |
| `companies.getAutocomplete` | `outbounddev.api.companies.getAutocomplete` | `read` | Suggest company filter values. Suggests company names (`company`), headquarters places (`location`, values of `headquartersCity`) or states (`state`, values of `headquartersStateName`) as they are typed. `orgType=investor` narrows company names to investors, for the `investors` filter. |
| `companies.getFilters` | `outbounddev.api.companies.getFilters` | `read` | List company filter values. |
| `companies.listPeople` | `outbounddev.api.companies.listPeople` | `destructive` | List a company's people. Lists the people who work at one company, narrowed by people `filters` such as seniority or department when you send them. Send `company` as `POST /v1/companies/resolve` takes it. |
| `companies.resolve` | `outbounddev.api.companies.resolve` | `read` | Resolve a company. |
| `companies.saveSearchToList` | `outbounddev.api.companies.saveSearchToList` | `destructive` | Save a company search to a list. Saves up to `limit` companies (10,000 at most) that a company search finds to one of your company lists, in the background. Send exactly one of `query`, `filters`, `savedSearchId` or `savedSearchName`, as `POST /v1/companies/search` takes them, and the company list as `listId`. |
| `companies.search` | `outbounddev.api.companies.search` | `destructive` | Search companies. Finds companies by a plain-language `query`, by `filters`, or by a saved company search: send exactly one. |
| `conversations.get` | `outbounddev.api.conversations.get` | `read` | Get a conversation. |
| `conversations.getCounts` | `outbounddev.api.conversations.getCounts` | `read` | Count email conversations. How many email conversations each folder holds: `unread` counts those with an email not yet read. On LinkedIn, the unread count is the `total` of `GET /v1/conversations?channel=linkedin&folder=unread&pageSize=1`. |
| `conversations.list` | `outbounddev.api.conversations.list` | `read` | List conversations. |
| `conversations.reply` | `outbounddev.api.conversations.reply` | `destructive` | Reply in a conversation. |
| `conversations.update` | `outbounddev.api.conversations.update` | `write` | Update a conversation. |
| `conversations.updateMany` | `outbounddev.api.conversations.updateMany` | `write` | Update conversations in bulk. |
| `emails.verify` | `outbounddev.api.emails.verify` | `read` | Verify an email address. |
| `exclusions.create` | `outbounddev.api.exclusions.create` | `write` | Exclude a list from campaigns. |
| `exclusions.delete` | `outbounddev.api.exclusions.delete` | `destructive` | Delete an exclusion. |
| `exclusions.list` | `outbounddev.api.exclusions.list` | `read` | List exclusions. |
| `folders.create` | `outbounddev.api.folders.create` | `write` | Create a folder. Creates a folder for people lists (the default) or for company lists. No two folders for one kind of list share a name: a name in use answers `409` `folder_name_taken`. Move a list into it with `PATCH /v1/lists/{listId}`. |
| `folders.delete` | `outbounddev.api.folders.delete` | `destructive` | Delete a folder. Deletes a folder. Its lists are kept, out of every folder. |
| `folders.list` | `outbounddev.api.folders.list` | `read` | List folders. The organization's folders for people lists, or with `type=company`, for company lists. Every folder of the kind is listed at once. |
| `folders.update` | `outbounddev.api.folders.update` | `write` | Rename a folder. Renames a folder. A name another folder for the same kind of list has answers `409` `folder_name_taken`. |
| `jobs.cancel` | `outbounddev.api.jobs.cancel` | `destructive` | Cancel a job. Stops a running people enrichment or list enrichment. The job winds down, then reads `cancelled`; what it found before it stopped is kept and charged, and the rest of what was held is released. Asking again changes nothing. |
| `jobs.get` | `outbounddev.api.jobs.get` | `read` | Get a job. |
| `knowledgeHubs.addPages` | `outbounddev.api.knowledgeHubs.addPages` | `write` | Add a page to a hub. Adds a page you wrote to a hub. Campaigns can draw on it once it is answered. |
| `knowledgeHubs.addPagesRegenerate` | `outbounddev.api.knowledgeHubs.addPagesRegenerate` | `write` | Rewrite a hub's page. Writes a page again from the hub's sources, and answers it. A page written by hand has no sources: `409` `knowledge_page_not_regenerable`. |
| `knowledgeHubs.create` | `outbounddev.api.knowledgeHubs.create` | `write` | Create a knowledge hub. |
| `knowledgeHubs.default` | `outbounddev.api.knowledgeHubs.default` | `write` | Set the default knowledge hub. Makes a hub the one campaigns use when they name none. |
| `knowledgeHubs.delete` | `outbounddev.api.knowledgeHubs.delete` | `destructive` | Delete a knowledge hub. Deletes a hub and its pages. The default hub cannot be deleted (`409` `knowledge_hub_default_undeletable`): make another the default first. |
| `knowledgeHubs.get` | `outbounddev.api.knowledgeHubs.get` | `read` | Get a knowledge hub. One knowledge hub: its status, its websites, with when each was last read, and its notes. Another organization's hub answers `404` `knowledge_hub_not_found`. |
| `knowledgeHubs.list` | `outbounddev.api.knowledgeHubs.list` | `read` | List knowledge hubs. The organization's knowledge hubs, the default first: what AI steps are written from, built from your websites and notes. |
| `knowledgeHubs.listPages` | `outbounddev.api.knowledgeHubs.listPages` | `read` | List a hub's pages. A hub's pages, with their content in Markdown: written from its sources (`generated`), changed since (`edited`), or added by hand (`user`). |
| `knowledgeHubs.refresh` | `outbounddev.api.knowledgeHubs.refresh` | `write` | Read a hub's website again. Reads one of a hub's websites again, in the background, and writes the pages that draw on it again. A site the hub does not have answers `404` `knowledge_hub_website_not_found`. |
| `knowledgeHubs.removePages` | `outbounddev.api.knowledgeHubs.removePages` | `destructive` | Delete a hub's page. Deletes a page from a hub. |
| `knowledgeHubs.update` | `outbounddev.api.knowledgeHubs.update` | `write` | Update a knowledge hub. Renames a hub, or adds websites and notes to it and reads them in the background: it answers `202` with the hub as it was, and its pages follow. A website or note the hub has is replaced by what you send; nothing is removed. A hub still being built answers `409` `knowledge_hub_not_ready`. |
| `knowledgeHubs.updatePages` | `outbounddev.api.knowledgeHubs.updatePages` | `write` | Update a hub's page. Changes a page's title or content. A written page becomes `edited`, and is still written again when its sources change. |
| `limits.list` | `outbounddev.api.limits.list` | `read` | List rate limits. Every rate limit the organization's calls share, with what is left of it in the current window, and the calling key's spend today against its daily cap. Free, with its own limit, so reading the limits never spends them. |
| `linkedin.sendInvitation` | `outbounddev.api.linkedin.sendInvitation` | `destructive` | Send a LinkedIn invitation. |
| `lists.addCompanies` | `outbounddev.api.lists.addCompanies` | `write` | Add companies to a list. |
| `lists.addPeople` | `outbounddev.api.lists.addPeople` | `write` | Add people to a list. Adds people already in the workspace to a list, by id: the `id` of their row in another list, or the `personIds` an upload answered with. Up to 5,000 a call. People already in the list are skipped, so sending a call again adds nobody twice. |
| `lists.addRows` | `outbounddev.api.lists.addRows` | `write` | Add rows to a list. Adds up to 500 people to a people list from what you know about them, each with at least one of `email`, `linkedinUrl`, `firstName` and `lastName`. Nothing is looked up: an email address is kept as sent, unchecked. |
| `lists.create` | `outbounddev.api.lists.create` | `write` | Create a list. Creates an empty list of people (the default) or of companies. A name another list of the organization has answers `409` `list_name_taken`. |
| `lists.createCompanyList` | `outbounddev.api.lists.createCompanyList` | `write` | Make a company list from a people list. Makes a new company list, named `name`, of the companies the people on a people list work at. It answers `202` at once and fills the list in the background: read it with `GET /v1/lists/{listId}` until its `status` is `complete`. The people list is not changed. |
| `lists.delete` | `outbounddev.api.lists.delete` | `destructive` | Delete a list. Deletes a list and its own columns. Its people stay in the workspace and in every other list they are in. Deleting it again answers `404` `list_not_found`. |
| `lists.enrich` | `outbounddev.api.lists.enrich` | `destructive` | Enrich a list's people. Enriches the people on one of your people lists in a job: finds the work email, phone number or both that each row lacks, and saves what was found on the rows. `find` and `providers` work as on `POST /v1/people/enrich`. |
| `lists.get` | `outbounddev.api.lists.get` | `read` | Get a list. One list: its kind, its folder, how many rows it holds, whether rows are still being added (`status`), how many of its people have each kind of contact data (`metrics`), and its own `columns`. Another organization's list, or one that was deleted, answers `404`. |
| `lists.list` | `outbounddev.api.lists.list` | `read` | List lists. The organization's lists, newest first: all of them, those of one kind with `type`, those in one folder with `folderId`, or those whose name contains `search`. |
| `lists.listRows` | `outbounddev.api.lists.listRows` | `read` | List a list's rows. One page of a list's rows: people in a people list, companies in a company list, as `type` says. A row's `columnValues` holds the values of the list's own columns, by column id. |
| `lists.removePeople` | `outbounddev.api.lists.removePeople` | `destructive` | Remove people from a list. Takes people out of a list, by id, up to 5,000 a call. They stay in the workspace and in their other lists. An id that is not in the list is skipped. |
| `lists.update` | `outbounddev.api.lists.update` | `write` | Update a list. Renames a list, moves it into a folder, or both. Name the folder by id (`folderId`, or null to take the list out of every folder) or by name (`folderName`, which creates the folder when there is none). A folder holds one kind of list: a folder for the other kind answers `404` `folder_not_found`. |
| `me.get` | `outbounddev.api.me.get` | `read` | Get the calling key. Which key is calling and for which organization: the key's scope, and what it spent today against its daily cap. Free, for any key. |
| `me.revoke` | `outbounddev.api.me.revoke` | `destructive` | Revoke the calling key. Revokes the key that makes this call. This call succeeds; the key's next call is refused with `api_key_revoked`. Use it when a key may have leaked. Free, with its own limit, so a leaked key flooding other calls cannot block its own revoke. |
| `messages.send` | `outbounddev.api.messages.send` | `destructive` | Send a message. |
| `people.count` | `outbounddev.api.people.count` | `read` | Count people. Counts the people a search would find, without listing them. Send exactly one of `query`, `filters`, `savedSearchId` or `savedSearchName`, as the search takes them. |
| `people.enrich` | `outbounddev.api.people.enrich` | `destructive` | Enrich a person. |
| `people.enrichBatch` | `outbounddev.api.people.enrichBatch` | `destructive` | Enrich people in a batch. |
| `people.getAutocomplete` | `outbounddev.api.people.getAutocomplete` | `read` | Suggest people filter values. Suggests values for a free-text people filter as it is typed: job titles, companies, websites, locations, regions, schools and skills. Send a suggestion's `name` as the filter's value. |
| `people.getFilters` | `outbounddev.api.people.getFilters` | `read` | List people filter values. The filters the people search takes and the values each accepts, or one filter's with `field`. A free-text filter has no fixed values: its `autocomplete` is the `GET /v1/people/autocomplete` query that suggests them. `jobTitleRoleToSubRole` lists each department's sub-departments. |
| `people.search` | `outbounddev.api.people.search` | `destructive` | Search people. Finds people by a plain-language `query`, by `filters`, or by a saved search (`savedSearchId` or `savedSearchName`): send exactly one. `linkedinUrl` looks up one person, on its own or within the search. |
| `people.stopCampaigns` | `outbounddev.api.people.stopCampaigns` | `write` | Stop a person in campaigns. Stops one person's sequence in up to 50 campaigns, such as when they reply elsewhere. A campaign the organization does not have answers `404` `campaign_not_found`, and one the person is in none of answers `404` `person_not_in_campaign`; either way nothing is stopped. |
| `prices.list` | `outbounddev.api.prices.list` | `read` | List prices. The price of every billable item, in US dollars, and the version of the list. Free, for any key. |
| `requests.get` | `outbounddev.api.requests.get` | `read` | Get a request. One request of the last 30 days: its status, time and cost, the address it came from and, for a charged call, the balance after its charge. Request and response bodies are never kept. A key without full access reads only its own requests; another key's request answers 404. Free. |
| `requests.list` | `outbounddev.api.requests.list` | `read` | List requests. Every request of the last 30 days, newest first, with its status, time and cost. Filter by status class, route, key or time, or find one request by its id. A key without full access sees only its own requests. Free. |
| `savedSearches.create` | `outbounddev.api.savedSearches.create` | `write` | Create a saved search. Keeps a search's `filters` under a `title`, for people (the default) or for companies. To keep a search you ran, send the `filters` its page answered with. |
| `savedSearches.delete` | `outbounddev.api.savedSearches.delete` | `destructive` | Delete a saved search. Deletes a saved search. |
| `savedSearches.get` | `outbounddev.api.savedSearches.get` | `read` | Get a saved search. One saved search. Another organization's, or one that was deleted, answers `404`. |
| `savedSearches.list` | `outbounddev.api.savedSearches.list` | `read` | List saved searches. The organization's saved searches, people and company alike, or one kind with `type`. |
| `savedSearches.run` | `outbounddev.api.savedSearches.run` | `destructive` | Run a saved search. |
| `savedSearches.update` | `outbounddev.api.savedSearches.update` | `write` | Update a saved search. Renames a saved search, replaces its filters, or both. Its kind cannot change. |
| `sends.approve` | `outbounddev.api.sends.approve` | `destructive` | Approve queued messages. Approves up to 100 messages waiting for approval: they become `scheduled` and go out at their time. Ids the organization does not have come back in `notFound`, and messages not waiting for approval in `ignored`. |
| `sends.decline` | `outbounddev.api.sends.decline` | `write` | Decline queued messages. Declines up to 100 messages waiting for approval or scheduled: they become `stopped`, and their people's sequences in the campaign end. Ids the organization does not have come back in `notFound`, and messages that already went out in `ignored`. |
| `sends.skip` | `outbounddev.api.sends.skip` | `write` | Skip a queued message. |
| `sends.update` | `outbounddev.api.sends.update` | `write` | Edit a queued message. Changes a message still waiting to go out: its subject, its body or when it is sent. The edit makes a new message: the answer's `id` is the new one's, and the message you named becomes `overwritten`. A message that already went out, or was skipped or declined, answers `409` `send_not_editable`. |
| `trackingDomains.create` | `outbounddev.api.trackingDomains.create` | `write` | Add a tracking domain. |
| `trackingDomains.delete` | `outbounddev.api.trackingDomains.delete` | `destructive` | Delete a tracking domain. |
| `trackingDomains.list` | `outbounddev.api.trackingDomains.list` | `read` | List tracking domains. |
| `trackingDomains.verify` | `outbounddev.api.trackingDomains.verify` | `write` | Check a tracking domain now. |
| `usage.list` | `outbounddev.api.usage.list` | `read` | Get usage. Calls, billed units, misses, errors and spend for each UTC day of the range, by product, and for each route. A key with full access reads the whole organization's usage, or one key's with `apiKeyId`; any other key reads only its own. Free. |
| `wallet.getTransactions` | `outbounddev.api.wallet.getTransactions` | `read` | List ledger entries. |
| `wallet.list` | `outbounddev.api.wallet.list` | `read` | Get the balance. The organization's balance, what is set aside for calls in progress, what new calls can use, and whether auto-recharge is on, with the calling key's spend today. Free, for any key. |
| `writingStyles.list` | `outbounddev.api.writingStyles.list` | `read` | List writing styles. The organization's writing styles, the default first: `writingStyleId` on `POST /v1/campaigns` picks the one an `ai-generated` campaign follows. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/outbounddev

## License

Apache-2.0
