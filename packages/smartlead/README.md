# @corsair-dev/smartlead

Manage Smartlead campaigns, leads, email accounts and webhooks (210 operations).

## Install

```bash
pnpm add @corsair-dev/smartlead
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `smartlead.api.account.get` | `read` | Check an API key and see which account and plan it belongs to. |
| `account.getKeyInfo` | `smartlead.api.account.getKeyInfo` | `read` | See which account or client the API key you are calling with belongs to. |
| `account.sendSingleEmail` | `smartlead.api.account.sendSingleEmail` | `destructive` | Send one-off transactional email outside of campaigns with attachments. |
| `analytics.campaignList` | `smartlead.api.analytics.campaignList` | `read` | Retrieve list of all campaigns for building selectors and filtering. |
| `analytics.campaignPerformance` | `smartlead.api.analytics.campaignPerformance` | `read` | Get performance metrics for each campaign with engagement rates and lead counts. |
| `analytics.campaignResponseStats` | `smartlead.api.analytics.campaignResponseStats` | `read` | Get detailed response analysis per campaign with sentiment breakdown. |
| `analytics.campaignStatusStats` | `smartlead.api.analytics.campaignStatusStats` | `read` | Get count of campaigns in each status for operational overview. |
| `analytics.clientList` | `smartlead.api.analytics.clientList` | `read` | Get list of all clients for agency account filtering and selection. |
| `analytics.clientPerformance` | `smartlead.api.analytics.clientPerformance` | `read` | Get performance metrics by client for agency reporting and analysis. |
| `analytics.dayWisePositiveReply` | `smartlead.api.analytics.dayWisePositiveReply` | `read` | Get daily positive reply metrics filtered to interested/positive categories only. |
| `analytics.dayWisePositiveSentTime` | `smartlead.api.analytics.dayWisePositiveSentTime` | `read` | Get positive replies by sent time to optimize sending schedule. |
| `analytics.dayWiseSentTime` | `smartlead.api.analytics.dayWiseSentTime` | `read` | Get daily breakdown organized by email sent time for schedule analysis. |
| `analytics.dayWiseStats` | `smartlead.api.analytics.dayWiseStats` | `read` | Get day-by-day email engagement breakdown with daily metrics. |
| `analytics.domainWiseHealth` | `smartlead.api.analytics.domainWiseHealth` | `read` | Get performance metrics aggregated by email domain for domain analysis. |
| `analytics.emailWiseHealth` | `smartlead.api.analytics.emailWiseHealth` | `read` | Get detailed health metrics by individual email account address. |
| `analytics.followupReplyRate` | `smartlead.api.analytics.followupReplyRate` | `read` | Analyze reply rates specifically for follow-up sequences (2, 3, 4+). |
| `analytics.leadCategoryResponse` | `smartlead.api.analytics.leadCategoryResponse` | `read` | Get lead response breakdown by category type with sentiment distribution. |
| `analytics.leadsForFirstReply` | `smartlead.api.analytics.leadsForFirstReply` | `read` | Calculate average leads contacted before receiving first reply. |
| `analytics.leadStats` | `smartlead.api.analytics.leadStats` | `read` | Get comprehensive lead engagement statistics by status and category. |
| `analytics.leadToReplyTime` | `smartlead.api.analytics.leadToReplyTime` | `read` | Measure average time from first email sent to first reply received. |
| `analytics.mailboxHealth` | `smartlead.api.analytics.mailboxHealth` | `read` | Get overall health and performance statistics for all mailboxes. |
| `analytics.monthWiseClientCount` | `smartlead.api.analytics.monthWiseClientCount` | `read` | Get monthly breakdown of active clients showing growth trends. |
| `analytics.overview` | `smartlead.api.analytics.overview` | `read` | Get account-wide overall statistics for date range with sent, opened, replied metrics. |
| `analytics.providerPerformance` | `smartlead.api.analytics.providerPerformance` | `read` | Compare performance across email service providers (Gmail, Outlook, SMTP). |
| `analytics.teamBoardStats` | `smartlead.api.analytics.teamBoardStats` | `read` | Get performance metrics by team member for collaboration features. |
| `blockList.add` | `smartlead.api.blockList.add` | `write` | Add to Domain Block List. |
| `blockList.delete` | `smartlead.api.blockList.delete` | `destructive` | Delete from Domain Block List. |
| `blockList.deleteMany` | `smartlead.api.blockList.deleteMany` | `destructive` | Remove up to 1000 block list entries by ID in one request. |
| `blockList.export` | `smartlead.api.blockList.export` | `read` | Read your whole block list, page by page, with a cursor. |
| `blockList.list` | `smartlead.api.blockList.list` | `read` | Get Domain Block List. |
| `campaignLeads.addMany` | `smartlead.api.campaignLeads.addMany` | `destructive` | Add new leads to a campaign with validation and deduplication. |
| `campaignLeads.delete` | `smartlead.api.campaignLeads.delete` | `destructive` | Remove a lead from a campaign and optionally from your account if not used elsewhere. |
| `campaignLeads.deleteMany` | `smartlead.api.campaignLeads.deleteMany` | `destructive` | Remove up to 2000 leads from up to 100 campaigns in one call, with a dry run to preview the counts. |
| `campaignLeads.list` | `smartlead.api.campaignLeads.list` | `read` | Retrieve paginated list of leads in a campaign with advanced filtering options. |
| `campaignLeads.listMessageHistory` | `smartlead.api.campaignLeads.listMessageHistory` | `read` | Retrieve message history for multiple leads at once. |
| `campaignLeads.pause` | `smartlead.api.campaignLeads.pause` | `write` | Temporarily pause a specific lead in a campaign. |
| `campaignLeads.resume` | `smartlead.api.campaignLeads.resume` | `destructive` | Resume a paused lead with optional delay. |
| `campaignLeads.update` | `smartlead.api.campaignLeads.update` | `write` | Update lead information including contact details and custom fields. |
| `campaigns.addEmailAccounts` | `smartlead.api.campaigns.addEmailAccounts` | `destructive` | Associates one or more email accounts with a campaign for automatic sender rotation. |
| `campaigns.addEmailAccountsByTag` | `smartlead.api.campaigns.addEmailAccountsByTag` | `destructive` | Attach every mailbox carrying a given tag to a campaign in a single call. |
| `campaigns.addTags` | `smartlead.api.campaigns.addTags` | `write` | Attach one or more tags to one or more campaigns in a single request. |
| `campaigns.allLeadsActivities` | `smartlead.api.campaigns.allLeadsActivities` | `read` | Retrieve comprehensive activity timeline for all leads across all campaigns with email interactions. |
| `campaigns.assignClient` | `smartlead.api.campaigns.assignClient` | `write` | Assign a campaign to a client (or remove its client), optionally applying the client's DNC list. |
| `campaigns.bulkUpdateStatus` | `smartlead.api.campaigns.bulkUpdateStatus` | `write` | Pause or stop up to 100 campaigns in one request. |
| `campaigns.create` | `smartlead.api.campaigns.create` | `write` | Creates a new email campaign with default settings in DRAFTED status. |
| `campaigns.createPromptTemplate` | `smartlead.api.campaigns.createPromptTemplate` | `write` | Add an AI reply-categorisation prompt and lead categories to a campaign. |
| `campaigns.createSubsequence` | `smartlead.api.campaigns.createSubsequence` | `write` | Create a child campaign (subsequence) with conditional trigger logic. |
| `campaigns.delete` | `smartlead.api.campaigns.delete` | `destructive` | Permanently and irreversibly deletes a campaign and ALL associated data: sequences, lead-campaign mappings, email statis. |
| `campaigns.diagnostics` | `smartlead.api.campaigns.diagnostics` | `read` | One read that says whether a campaign can send: status, lead and email counts, disconnected mailboxes, recent send errors and plain-English recommendations. |
| `campaigns.duplicate` | `smartlead.api.campaigns.duplicate` | `write` | Creates a copy of an existing campaign including sequences, settings, and optionally sub-sequences and client labels. |
| `campaigns.exportLeads` | `smartlead.api.campaigns.exportLeads` | `read` | Export all leads from a campaign as a CSV file with complete engagement metrics. |
| `campaigns.get` | `smartlead.api.campaigns.get` | `read` | Retrieves comprehensive details for a specific campaign including all configuration settings, schedule, tracking prefere. |
| `campaigns.getEmailAccounts` | `smartlead.api.campaigns.getEmailAccounts` | `read` | Retrieves all email accounts (sender accounts) associated with and actively rotating for this specific campaign. |
| `campaigns.getLeadHistory` | `smartlead.api.campaigns.getLeadHistory` | `read` | Retrieve complete email conversation history for a specific lead. |
| `campaigns.getPromptTemplate` | `smartlead.api.campaigns.getPromptTemplate` | `read` | Fetch the AI reply-categorisation prompt and lead categories configured on a campaign. |
| `campaigns.getSequences` | `smartlead.api.campaigns.getSequences` | `read` | Retrieves all email sequences configured for a campaign, ordered by sequence number. |
| `campaigns.getWebhooks` | `smartlead.api.campaigns.getWebhooks` | `read` | Retrieve all webhooks configured for a campaign. |
| `campaigns.getWebhookSummary` | `smartlead.api.campaigns.getWebhookSummary` | `read` | Get webhook execution summary and statistics for a campaign. |
| `campaigns.list` | `smartlead.api.campaigns.list` | `read` | Retrieves all email campaigns for the authenticated user with comprehensive campaign data including status, schedule set. |
| `campaigns.markLeadComplete` | `smartlead.api.campaigns.markLeadComplete` | `write` | Manually mark a lead as completed in the campaign sequence. |
| `campaigns.reallocateMailboxes` | `smartlead.api.campaigns.reallocateMailboxes` | `destructive` | Move leads off mailboxes that were removed from a campaign onto the campaign's attached mailboxes. |
| `campaigns.removeEmailAccounts` | `smartlead.api.campaigns.removeEmailAccounts` | `write` | Disassociates email accounts from a campaign's sender rotation pool. |
| `campaigns.removeTags` | `smartlead.api.campaigns.removeTags` | `write` | Detach one or more tags from one or more campaigns in a single request. |
| `campaigns.replyEmailThread` | `smartlead.api.campaigns.replyEmailThread` | `destructive` | Send a reply email to a lead within campaign context. |
| `campaigns.retriggerWebhooks` | `smartlead.api.campaigns.retriggerWebhooks` | `destructive` | Manually retry failed webhook deliveries. |
| `campaigns.saveWebhooks` | `smartlead.api.campaigns.saveWebhooks` | `destructive` | Create a new webhook or update existing webhook for campaign events. |
| `campaigns.searchLeads` | `smartlead.api.campaigns.searchLeads` | `read` | Search and filter a campaign's leads by name/email text, status, category, sequence and more. |
| `campaigns.sendTestEmail` | `smartlead.api.campaigns.sendTestEmail` | `destructive` | Send a test email from a specific sequence to verify content and deliverability. |
| `campaigns.unsubscribeLead` | `smartlead.api.campaigns.unsubscribeLead` | `destructive` | Unsubscribe a lead from a campaign to stop all future emails. |
| `campaigns.updateFolder` | `smartlead.api.campaigns.updateFolder` | `write` | Move one or more campaigns into a folder, or remove them from their folder. |
| `campaigns.updateLeadCategory` | `smartlead.api.campaigns.updateLeadCategory` | `write` | Assign or change the category for a lead within a campaign. |
| `campaigns.updateLeadEmailAccount` | `smartlead.api.campaigns.updateLeadEmailAccount` | `write` | Change which email account is used to send to a specific lead. |
| `campaigns.updatePromptTemplate` | `smartlead.api.campaigns.updatePromptTemplate` | `write` | Update the AI reply-categorisation prompt, lead categories or active state of a campaign's template. |
| `campaigns.updateSchedule` | `smartlead.api.campaigns.updateSchedule` | `destructive` | Configures when and how frequently campaign emails are sent. |
| `campaigns.updateSequences` | `smartlead.api.campaigns.updateSequences` | `destructive` | Create or update email sequences for multi-step campaigns. |
| `campaigns.updateSettings` | `smartlead.api.campaigns.updateSettings` | `destructive` | Updates campaign configuration including: tracking settings (enable/disable opens and clicks - array format with DONT_EM. |
| `campaigns.updateSpintaxDistribution` | `smartlead.api.campaigns.updateSpintaxDistribution` | `write` | Set how spintax variations are distributed across a campaign's leads (incremental or random). |
| `campaigns.updateStatus` | `smartlead.api.campaigns.updateStatus` | `destructive` | Change the status of a campaign (start, pause, stop). |
| `campaigns.updateTeamMember` | `smartlead.api.campaigns.updateTeamMember` | `write` | Assign or change the team member responsible for a campaign. |
| `campaignStats.get` | `smartlead.api.campaignStats.get` | `read` | Fetch campaign statistics using the campaign's ID. |
| `campaignStats.getByDateRange` | `smartlead.api.campaignStats.getByDateRange` | `read` | Fetch campaign statistics using the campaign's ID filtered by date range. |
| `campaignStats.leadStatistics` | `smartlead.api.campaignStats.leadStatistics` | `read` | Fetch campaign lead statistics using the campaign's ID. |
| `campaignStats.mailboxStatistics` | `smartlead.api.campaignStats.mailboxStatistics` | `read` | Fetch mailbox statistics specific to a campaign. |
| `campaignStats.sequenceAnalytics` | `smartlead.api.campaignStats.sequenceAnalytics` | `read` | Per-sequence and per-variant performance for a campaign, with rates. |
| `campaignStats.topLevel` | `smartlead.api.campaignStats.topLevel` | `read` | Fetch a campaign's top level analytics. |
| `campaignStats.topLevelByDate` | `smartlead.api.campaignStats.topLevelByDate` | `read` | Fetch campaign top-level analytics filtered by date range. |
| `campaignWebhooks.delete` | `smartlead.api.campaignWebhooks.delete` | `destructive` | Remove a webhook from a campaign. The webhook id goes in the JSON body, not the path. |
| `clients.createApiKey` | `smartlead.api.clients.createApiKey` | `write` | Create an API key scoped to one Smartlead client. |
| `clients.createCodeIntegration` | `smartlead.api.clients.createCodeIntegration` | `write` | Add a code snippet (whitelabel code integration) to a client. |
| `clients.delete` | `smartlead.api.clients.delete` | `destructive` | Permanently delete a client from your account. |
| `clients.deleteApiKey` | `smartlead.api.clients.deleteApiKey` | `destructive` | Delete Client API Key. |
| `clients.get` | `smartlead.api.clients.get` | `read` | Fetch a client, optionally with its permissions, credits, code integrations and whitelabel details. |
| `clients.list` | `smartlead.api.clients.list` | `read` | Retrieve all client sub-accounts under your main account. |
| `clients.listApiKeys` | `smartlead.api.clients.listApiKeys` | `destructive` | List Client API Keys. |
| `clients.resetApiKey` | `smartlead.api.clients.resetApiKey` | `destructive` | Reset Client API Key. |
| `clients.update` | `smartlead.api.clients.update` | `destructive` | Update an existing client sub-account by providing the client ID. |
| `emailAccounts.addOauth` | `smartlead.api.emailAccounts.addOauth` | `destructive` | Connect Gmail or Outlook account using OAuth 2.0 with automatic token refresh. |
| `emailAccounts.addSmtp` | `smartlead.api.emailAccounts.addSmtp` | `destructive` | Add new SMTP/IMAP email account with connection validation and optional warmup configuration. |
| `emailAccounts.bulkUpdateConfig` | `smartlead.api.emailAccounts.bulkUpdateConfig` | `destructive` | Update sending settings, warmup settings, tags and client for many email accounts in one call. |
| `emailAccounts.bulkWarmup` | `smartlead.api.emailAccounts.bulkWarmup` | `destructive` | Turn warmup on or off for up to 1000 email accounts in one all-or-nothing request. |
| `emailAccounts.bulkWarmupStats` | `smartlead.api.emailAccounts.bulkWarmupStats` | `read` | Warmup stats of up to 50 email accounts in one request, over a window of up to 90 days. |
| `emailAccounts.delete` | `smartlead.api.emailAccounts.delete` | `destructive` | Delete an email account and remove it from all campaigns. |
| `emailAccounts.dnsCheck` | `smartlead.api.emailAccounts.dnsCheck` | `read` | Live MX, SPF, DKIM and DMARC lookup for up to 50 email accounts (read-only). |
| `emailAccounts.domainDeliverability` | `smartlead.api.emailAccounts.domainDeliverability` | `read` | Live DNS check (MX, SPF, DKIM, DMARC), blacklist check and recent bounce and reply rates for one of your sending domains. |
| `emailAccounts.get` | `smartlead.api.emailAccounts.get` | `read` | Retrieve complete configuration, credentials, and warmup details for a specific email account. |
| `emailAccounts.getByEmail` | `smartlead.api.emailAccounts.getByEmail` | `read` | Look up a single email account by its email address instead of paging through every account. |
| `emailAccounts.list` | `smartlead.api.emailAccounts.list` | `read` | Retrieve all email accounts with advanced filtering and pagination options. |
| `emailAccounts.listTags` | `smartlead.api.emailAccounts.listTags` | `read` | Retrieve all inbox tags belonging to the authenticated user. |
| `emailAccounts.reconnectFailed` | `smartlead.api.emailAccounts.reconnectFailed` | `destructive` | Queue a reconnect of all email accounts whose SMTP or IMAP connection has failed. |
| `emailAccounts.sendWarmupUnblockOtp` | `smartlead.api.emailAccounts.sendWarmupUnblockOtp` | `destructive` | Email a one-time password to a warmup-blocked email account so its warmup can be unblocked. |
| `emailAccounts.suspend` | `smartlead.api.emailAccounts.suspend` | `write` | Temporarily suspend an email account from all sending activities including campaigns and warmup. |
| `emailAccounts.unsuspend` | `smartlead.api.emailAccounts.unsuspend` | `destructive` | Reactivate a suspended email account and restore sending capabilities. |
| `emailAccounts.update` | `smartlead.api.emailAccounts.update` | `destructive` | Update email account settings including sending limits, tracking domain, signature, and client association. |
| `emailAccounts.verifyWarmupUnblockOtp` | `smartlead.api.emailAccounts.verifyWarmupUnblockOtp` | `write` | Submit the warmup unblock OTP to unblock and re-activate warmup for an email account. |
| `emailAccounts.warmupSettings` | `smartlead.api.emailAccounts.warmupSettings` | `destructive` | Configure email warmup parameters to gradually build sender reputation. |
| `emailAccounts.warmupStats` | `smartlead.api.emailAccounts.warmupStats` | `read` | Retrieve daily warmup performance statistics for the past 7 days. |
| `inbox.associateUntrackedReply` | `smartlead.api.inbox.associateUntrackedReply` | `write` | Link an untracked reply to a campaign lead so it shows as that lead's reply in the Master Inbox. |
| `inbox.blockDomains` | `smartlead.api.inbox.blockDomains` | `write` | Block one or more email domains to prevent future outreach. |
| `inbox.createNote` | `smartlead.api.inbox.createNote` | `write` | Create a note for a specific lead in a campaign. |
| `inbox.createSavedView` | `smartlead.api.inbox.createSavedView` | `write` | Create a saved Master Inbox view (a named set of filters). |
| `inbox.createTask` | `smartlead.api.inbox.createTask` | `write` | Create a task for a specific lead in a campaign. |
| `inbox.forward` | `smartlead.api.inbox.forward` | `destructive` | Forward an email to other recipients. |
| `inbox.get` | `smartlead.api.inbox.get` | `read` | Fetch a specific master inbox item by its unique identifier. |
| `inbox.getArchived` | `smartlead.api.inbox.getArchived` | `read` | Retrieve archived conversations removed from active inbox. |
| `inbox.getAssigned` | `smartlead.api.inbox.getAssigned` | `read` | Retrieve all emails and conversations assigned to the authenticated user. |
| `inbox.getImportant` | `smartlead.api.inbox.getImportant` | `read` | Retrieve emails marked as important to prioritize high-value conversations. |
| `inbox.getMessages` | `smartlead.api.inbox.getMessages` | `read` | Retrieve all lead replies across all campaigns in your unified inbox. |
| `inbox.getReminders` | `smartlead.api.inbox.getReminders` | `read` | Retrieve emails with active reminders sorted by reminder time. |
| `inbox.getScheduled` | `smartlead.api.inbox.getScheduled` | `read` | Retrieve emails queued for future sending with schedule time sorting. |
| `inbox.getSent` | `smartlead.api.inbox.getSent` | `read` | Retrieve all sent emails across campaigns with comprehensive filtering and pagination. |
| `inbox.getSnoozed` | `smartlead.api.inbox.getSnoozed` | `read` | Retrieve emails temporarily snoozed for later follow-up. |
| `inbox.getUnread` | `smartlead.api.inbox.getUnread` | `read` | Retrieve all unread replies from leads to ensure no important responses are missed. |
| `inbox.getUnreadCount` | `smartlead.api.inbox.getUnreadCount` | `read` | Count unread replies in the master inbox without fetching the messages. |
| `inbox.getUntracked` | `smartlead.api.inbox.getUntracked` | `read` | Retrieve replies not tracked by SmartLead campaigns. |
| `inbox.getViews` | `smartlead.api.inbox.getViews` | `read` | Retrieve emails based on saved custom filter views. |
| `inbox.ignoreReply` | `smartlead.api.inbox.ignoreReply` | `write` | Mark a reply as ignored (not counted as a reply), or count it again. |
| `inbox.markRead` | `smartlead.api.inbox.markRead` | `write` | Mark emails as read or unread. |
| `inbox.pushToSubsequence` | `smartlead.api.inbox.pushToSubsequence` | `destructive` | Move a lead to a subsequence (child campaign) for targeted follow-up. |
| `inbox.replyStatus` | `smartlead.api.inbox.replyStatus` | `read` | Check the delivery status of a sent reply from the unified inbox. |
| `inbox.resumeLead` | `smartlead.api.inbox.resumeLead` | `destructive` | Resume a paused lead in a campaign with optional delay. |
| `inbox.setReminder` | `smartlead.api.inbox.setReminder` | `write` | Set a reminder for a specific lead conversation. |
| `inbox.updateCategory` | `smartlead.api.inbox.updateCategory` | `write` | Update the name, sentiment, or colour of a custom lead category. |
| `inbox.updateRevenue` | `smartlead.api.inbox.updateRevenue` | `write` | Update the revenue value associated with a lead for ROI tracking. |
| `inbox.updateTeamMember` | `smartlead.api.inbox.updateTeamMember` | `write` | Assign or reassign a lead to a specific team member. |
| `leadCategories.create` | `smartlead.api.leadCategories.create` | `write` | Create a custom lead category for your account. |
| `leadCategories.delete` | `smartlead.api.leadCategories.delete` | `destructive` | Delete a custom lead category that is not assigned to any lead. |
| `leadCategories.list` | `smartlead.api.leadCategories.list` | `read` | Retrieve all available lead categories including global and user-specific categories. |
| `leadCategories.update` | `smartlead.api.leadCategories.update` | `write` | Update the name, sentiment, or colour of a custom lead category. |
| `leadLists.assignTags` | `smartlead.api.leadLists.assignTags` | `write` | Add or remove tags from one or more lead lists. |
| `leadLists.create` | `smartlead.api.leadLists.create` | `write` | Create a new lead list for organizing and segmenting your leads. |
| `leadLists.delete` | `smartlead.api.leadLists.delete` | `destructive` | Delete a lead list by its ID. |
| `leadLists.get` | `smartlead.api.leadLists.get` | `read` | Retrieve details of a specific lead list by its ID. |
| `leadLists.getLeads` | `smartlead.api.leadLists.getLeads` | `read` | Read the leads inside a lead list, newest first, with cursor paging. |
| `leadLists.getStats` | `smartlead.api.leadLists.getStats` | `read` | Count the leads in a lead list: total, active in a campaign, and not active. |
| `leadLists.importLeads` | `smartlead.api.leadLists.importLeads` | `write` | Import leads into a specific lead list. |
| `leadLists.list` | `smartlead.api.leadLists.list` | `read` | Retrieve all lead lists with optional filtering and pagination. |
| `leadLists.pushBetweenLists` | `smartlead.api.leadLists.pushBetweenLists` | `write` | Copy or move leads from one list to another. |
| `leadLists.pushToCampaign` | `smartlead.api.leadLists.pushToCampaign` | `destructive` | Push leads from a list or by IDs to a campaign. |
| `leadLists.update` | `smartlead.api.leadLists.update` | `write` | Update the name of an existing lead list. |
| `leads.bulkPauseResume` | `smartlead.api.leads.bulkPauseResume` | `destructive` | Pause or resume up to 100 leads of one campaign in a single call. |
| `leads.campaignOverview` | `smartlead.api.leads.campaignOverview` | `read` | Get a lead's details and every campaign it is in, with its status and current sequence step in each. |
| `leads.deleteMany` | `smartlead.api.leads.deleteMany` | `destructive` | Permanently delete up to 10,000 leads from your account, including from every campaign and list. |
| `leads.get` | `smartlead.api.leads.get` | `read` | Retrieve detailed information about a specific lead. |
| `leads.getByEmail` | `smartlead.api.leads.getByEmail` | `read` | Search for a lead by email address and retrieve all associated campaign data. |
| `leads.resubscribe` | `smartlead.api.leads.resubscribe` | `destructive` | Undo an API unsubscribe for up to 100 leads, at account, campaign or client level. |
| `leads.sequenceDetails` | `smartlead.api.leads.sequenceDetails` | `read` | Get the send status of every sequence step for a lead in a campaign. |
| `leads.unsubscribe` | `smartlead.api.leads.unsubscribe` | `destructive` | Globally unsubscribe a lead from all current and future campaigns. |
| `mailboxTags.assign` | `smartlead.api.mailboxTags.assign` | `write` | Add tags to one or more email accounts. |
| `mailboxTags.create` | `smartlead.api.mailboxTags.create` | `write` | Create a new tag that can be used across email accounts and leads. |
| `mailboxTags.list` | `smartlead.api.mailboxTags.list` | `read` | Get tags associated with specific email accounts by email address. |
| `mailboxTags.remove` | `smartlead.api.mailboxTags.remove` | `write` | Remove tags from one or more email accounts. |
| `mailboxTags.update` | `smartlead.api.mailboxTags.update` | `write` | Update an existing email account tag's name and color. |
| `prospecting.cities` | `smartlead.api.prospecting.cities` | `read` | List cities for the authenticated user - GET /cities. |
| `prospecting.company` | `smartlead.api.prospecting.company` | `read` | List companies for the authenticated user - GET /company. |
| `prospecting.countries` | `smartlead.api.prospecting.countries` | `read` | List countries for the authenticated user - GET /countries. |
| `prospecting.departments` | `smartlead.api.prospecting.departments` | `read` | List departments for the authenticated user - GET /departments. |
| `prospecting.domain` | `smartlead.api.prospecting.domain` | `read` | List domains for the authenticated user - GET /domain. |
| `prospecting.fetchContacts` | `smartlead.api.prospecting.fetchContacts` | `destructive` | Fetch contact emails by filter or by IDs - POST /fetch-contacts. |
| `prospecting.fetchedSearches` | `smartlead.api.prospecting.fetchedSearches` | `read` | Retrieve fetched leads (search filters with fetch data) for the authenticated user - GET /search-filters/fetched-searches. |
| `prospecting.fetchProgress` | `smartlead.api.prospecting.fetchProgress` | `read` | Check the progress of an email fetch for one of your searches - GET /fetch-contacts-v2/progress/{filter_id}. |
| `prospecting.findEmails` | `smartlead.api.prospecting.findEmails` | `destructive` | Find email addresses for up to 10 contacts - POST /search-contacts/find-emails. |
| `prospecting.getContacts` | `smartlead.api.prospecting.getContacts` | `read` | Retrieve saved contacts by filter or by adapt IDs - POST /get-contacts. |
| `prospecting.headCounts` | `smartlead.api.prospecting.headCounts` | `read` | List head counts (company size ranges) for the authenticated user - GET /head-counts. |
| `prospecting.industries` | `smartlead.api.prospecting.industries` | `read` | List industries for the authenticated user - GET /industries. |
| `prospecting.jobTitle` | `smartlead.api.prospecting.jobTitle` | `read` | List job titles for the authenticated user - GET /job-title. |
| `prospecting.keywords` | `smartlead.api.prospecting.keywords` | `read` | List keywords for the authenticated user - GET /keywords. |
| `prospecting.levels` | `smartlead.api.prospecting.levels` | `read` | List levels (job/seniority levels) for the authenticated user - GET /levels. |
| `prospecting.recentSearches` | `smartlead.api.prospecting.recentSearches` | `read` | Retrieve recent searches (search filters) for the authenticated user - GET /search-filters/recent-searches. |
| `prospecting.replyAnalytics` | `smartlead.api.prospecting.replyAnalytics` | `read` | Retrieve reply analytics (replied count, trend) for the authenticated user - GET /reply-analytics. |
| `prospecting.revenue` | `smartlead.api.prospecting.revenue` | `read` | List active revenue options for the authenticated user - GET /revenue. |
| `prospecting.reviewContacts` | `smartlead.api.prospecting.reviewContacts` | `write` | Review/update contacts for a filter (sync metrics and status) - PATCH /review-contacts/:filter_id. |
| `prospecting.savedSearches` | `smartlead.api.prospecting.savedSearches` | `read` | Retrieve saved searches (search filters) for the authenticated user - GET /search-filters/saved-searches. |
| `prospecting.saveSearch` | `smartlead.api.prospecting.saveSearch` | `write` | Save a search filter for the authenticated user - POST /search-filters/save-search. |
| `prospecting.searchAnalytics` | `smartlead.api.prospecting.searchAnalytics` | `read` | Retrieve search analytics (leads found, emails fetched, credits) for the authenticated user - GET /search-analytics. |
| `prospecting.searchContacts` | `smartlead.api.prospecting.searchContacts` | `read` | Search for contacts with filters - POST /search-contacts. |
| `prospecting.states` | `smartlead.api.prospecting.states` | `read` | List states for the authenticated user - GET /states. |
| `prospecting.subIndustries` | `smartlead.api.prospecting.subIndustries` | `read` | List sub-industries for the authenticated user - GET /sub-industries. |
| `prospecting.topup` | `smartlead.api.prospecting.topup` | `destructive` | Buy Smart Prospect top-up credits with your saved card, safely retryable with an Idempotency-Key - POST /billing/topup. |
| `prospecting.updateFetchedLead` | `smartlead.api.prospecting.updateFetchedLead` | `write` | Update a fetched lead (search string/name) by ID - PUT /search-filters/fetched-searches/:id. |
| `prospecting.updateSavedSearch` | `smartlead.api.prospecting.updateSavedSearch` | `write` | Update a saved search (search string/name) by ID - PUT /search-filters/save-search/:id. |
| `webhooks.create` | `smartlead.api.webhooks.create` | `destructive` | Create webhook to receive real-time notifications for campaign events like opens, clicks, and replies. |
| `webhooks.delete` | `smartlead.api.webhooks.delete` | `destructive` | Permanently delete a campaign webhook and stop all event notifications. |
| `webhooks.disableSigning` | `smartlead.api.webhooks.disableSigning` | `destructive` | Turn Off Webhook Signing. |
| `webhooks.enableSigning` | `smartlead.api.webhooks.enableSigning` | `destructive` | Turn on, rotate or turn off Standard Webhooks signing for a webhook, so your receiver can verify each delivery came from SmartLead. |
| `webhooks.eventLogs` | `smartlead.api.webhooks.eventLogs` | `read` | Delivery attempts of your webhooks in the last 3 days, newest first, 100 per page. |
| `webhooks.get` | `smartlead.api.webhooks.get` | `read` | Get configuration details for a specific webhook by ID. |
| `webhooks.listDeliveries` | `smartlead.api.webhooks.listDeliveries` | `read` | A webhook's delivery attempts from the last 30 days, newest first, with cursor paging. |
| `webhooks.listEventTypes` | `smartlead.api.webhooks.listEventTypes` | `read` | The event types a campaign webhook can subscribe to. |
| `webhooks.test` | `smartlead.api.webhooks.test` | `destructive` | Send one test event to a webhook's saved URL and see what the URL answered. |
| `webhooks.update` | `smartlead.api.webhooks.update` | `write` | Update the configuration of an existing webhook. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 12 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/smartlead

## License

Apache-2.0
