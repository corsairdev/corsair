# @corsair-dev/lofty

Work leads, tasks, showings, transactions, messages and the agent website in Lofty, the real estate CRM once called Chime.

## Install

```bash
pnpm add @corsair-dev/lofty
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agents.addTags` | `lofty.api.agents.addTags` | `write` | Adds up to 20 tags to an agent. With autoCreate, new tag names are created. |
| `agents.create` | `lofty.api.agents.create` | `destructive` | Creates an agent on the team, who gets access to the account. An agent takes up a license seat. data is 0 when the person already is an agent. |
| `agents.deactivate` | `lofty.api.agents.deactivate` | `destructive` | Deactivates an agent, frees their license seat and signs them out everywhere. |
| `agents.reactivate` | `lofty.api.agents.reactivate` | `destructive` | Reactivates an agent. They take up a license seat again and get their access back. |
| `ai.analyzeLeads` | `lofty.api.ai.analyzeLeads` | `write` | Starts an AI analysis of the given leads. It runs in the background. Read it with ai.listLeadAnalyses. |
| `ai.generateCallScript` | `lofty.api.ai.generateCallScript` | `write` | Generates a call script based on lead information and an associated task. |
| `ai.generateCallSummary` | `lofty.api.ai.generateCallSummary` | `write` | Starts an AI summary of a recorded call. Read it with ai.getCallSummary. |
| `ai.getCallSummary` | `lofty.api.ai.getCallSummary` | `read` | Queries and returns the generated call summary for a call recording. |
| `ai.listLeadAnalyses` | `lofty.api.ai.listLeadAnalyses` | `read` | Paginates current user's LeadAnalysis tasks (last 3 months, excluding canceled/finished). |
| `ai.prepareInsight` | `lofty.api.ai.prepareInsight` | `write` | Writes a short AI briefing before an appointment with a lead. |
| `blogPosts.delete` | `lofty.api.blogPosts.delete` | `destructive` | Moves a post to the CMS trash, off the website, and frees its address. |
| `blogPosts.edit` | `lofty.api.blogPosts.edit` | `destructive` | Changes a blog post. Only the fields you send change. A post that is already live shows the new text at once. |
| `blogPosts.get` | `lofty.api.blogPosts.get` | `read` | One post in full: the list fields plus content (HTML), author, featuredImage, imageAltText, showFeatureImage, seoTitle, seoDescription and seoKeyword. |
| `blogPosts.list` | `lofty.api.blogPosts.list` | `read` | The website's posts, newest first, without their content: postId, title, slug, status (draft, published, scheduled), the live url of a published post, publishedAt or scheduledAt, updatedAt, category names and cmsEditUrl, the CMS Blog page opened on the post. |
| `blogPosts.listCategories` | `lofty.api.blogPosts.listCategories` | `read` | Lists the blog categories. |
| `blogPosts.publish` | `lofty.api.blogPosts.publish` | `destructive` | Publishes a blog post now, or schedules it with publishAt. |
| `blogPosts.saveDraft` | `lofty.api.blogPosts.saveDraft` | `write` | Creates a blog post as a draft. Use blogPosts.edit to change a post, and blogPosts.publish to put it live. |
| `blogPosts.unpublish` | `lofty.api.blogPosts.unpublish` | `destructive` | Takes a post off the website: a published post goes back to draft, a scheduled one loses its schedule. A draft is refused (422001). |
| `calendar.create` | `lofty.api.calendar.create` | `write` | Schedules either a Task or an Appointment for the target lead, selected by the 'type' field (case-insensitive TASK / APPOINTMENT). |
| `calendar.delete` | `lofty.api.calendar.delete` | `destructive` | Deletes a Task or Appointment by its composite ID. |
| `calendar.finish` | `lofty.api.calendar.finish` | `write` | Marks a Task or Appointment as finished. You need manage permission on the entry's lead. |
| `calendar.get` | `lofty.api.calendar.get` | `read` | Returns a single Task or Appointment by its composite ID. You need manage permission on the entry's lead. |
| `calendar.list` | `lofty.api.calendar.list` | `read` | Returns a page of calendar entries (Tasks and Appointments) for you, optionally filtered by leadId, type and completion status. |
| `calendar.listAvailableSlots` | `lofty.api.calendar.listAvailableSlots` | `read` | Returns available meeting time slots within the given time range, sorted by startTime ascending. |
| `calendar.reopen` | `lofty.api.calendar.reopen` | `write` | Reopens a Task or Appointment, reverting it to the not-finished state - the opposite of Finish Calendar Event. You need manage permission on the entry's lead. |
| `calendar.update` | `lofty.api.calendar.update` | `write` | Partially updates a Task or Appointment. Only non-empty fields in the request body are applied; omitted fields keep their current values. |
| `calls.get` | `lofty.api.calls.get` | `read` | Returns a single call record by ID. You need manage permission on the lead the call belongs to; otherwise 400 PERMISSION_DENIED. |
| `calls.getRecordingUrl` | `lofty.api.calls.getRecordingUrl` | `read` | Returns a temporary download URL for the audio recording of a call. |
| `calls.list` | `lofty.api.calls.list` | `read` | Returns call records attached to the given lead, with pagination metadata. |
| `communications.getCall` | `lofty.api.communications.getCall` | `read` | Returns the call identified by the given communication ID. The communication must be a call record, and you must have manage permission on the owning lead; otherwise 400 PERMISSION_DENIED is returned (no existence leak). |
| `communications.getEmail` | `lofty.api.communications.getEmail` | `read` | Returns the email identified by the given communication ID. The communication must be an email record, and you must have manage permission on the owning lead; otherwise 400 PERMISSION_DENIED is returned (no existence leak). |
| `communications.getText` | `lofty.api.communications.getText` | `read` | Returns the text message identified by the given communication ID. The communication must be a text record, and you must have manage permission on the owning lead; otherwise 400 PERMISSION_DENIED is returned (no existence leak). |
| `communications.listCalls` | `lofty.api.communications.listCalls` | `read` | Returns call history entries for the given lead, including additional event types not covered by the v1 variant. Lead must belong to your team. |
| `communications.listEmails` | `lofty.api.communications.listEmails` | `read` | Returns email history entries for the given lead. Lead must belong to your team. |
| `communications.listTexts` | `lofty.api.communications.listTexts` | `read` | Returns text message history entries for the given lead. Lead must belong to your team. |
| `communications.searchByAgent` | `lofty.api.communications.searchByAgent` | `read` | Returns communication timeline entries for you (or your team when teamView=true, requiring ACCESS_ALL_TEAM_LEADS permission) within a time range. - The time window (endTime - startTime) may span up to 90 days in a single query. - type accepts CALL, TEXT, EMAIL, or ALL to fetch all three together in one request. - limit controls the page size and must be between 1 and 1000 (default 100). - Cursor pagination: the response returns a nextCursor token; pass it back as the 'cursor' parameter to fetch the next page. |
| `featureAreas.create` | `lofty.api.featureAreas.create` | `destructive` | Adds a neighborhood or city to the live website, with text written by AI. |
| `featureAreas.get` | `lofty.api.featureAreas.get` | `read` | One Feature Area with its location, generated intro / detail / FAQ content and its sub-pages. |
| `featureAreas.list` | `lofty.api.featureAreas.list` | `read` | The Feature Areas (community pages) on your primary website, newest first: name, location, type and how many sub-pages each has. |
| `featureAreas.listPages` | `lofty.api.featureAreas.listPages` | `read` | The intro, listing-search and market pages generated for one Feature Area. |
| `leadPonds.get` | `lofty.api.leadPonds.get` | `read` | Returns a single lead pond by ID. The pond must belong to your team and be visible to you (office-level lead-pond manage permission). |
| `leadPonds.list` | `lofty.api.leadPonds.list` | `read` | Returns the lead ponds on your team that you has access to. |
| `leads.addProperty` | `lofty.api.leads.addProperty` | `write` | Attaches a property or mailing address to a lead. It merges with one the lead already has at the same address, and with an id it updates that property. |
| `leads.assign` | `lofty.api.leads.assign` | `write` | Assigns a lead to one or more agents, one assignee per role (Agent, Assistant, Lender). You need manage permission on the lead, and the lead must belong to your team; otherwise the request fails with "no authority". |
| `leads.create` | `lofty.api.leads.create` | `write` | Creates a lead without sending a welcome email. The lead goes to assignedUserId or pondId, or through your routing rules when both are left out. Its visibility defaults to PERSONAL, owned by the signed-in person. leads.setVisibility changes that. Smart Plans and auto-responders set up in Lofty may then message the lead. |
| `leads.createAndWelcome` | `lofty.api.leads.createAndWelcome` | `destructive` | Creates a lead and can email them. welcomeEmail sends the welcome email, and leadAlert tells the agent about the new lead. |
| `leads.get` | `lofty.api.leads.get` | `read` | Returns a lead by its id. Set withTrash to find it in the trash too. |
| `leads.list` | `lofty.api.leads.list` | `read` | Returns a page of leads matching the supplied filters with pagination metadata. Commonly filtered by assignedUserId (leads assigned to a specific agent) and contacted (whether the lead has or hasn't been reached yet) — see the parameter list for the full set of filters. |
| `leads.listChangeLog` | `lofty.api.leads.listChangeLog` | `read` | Returns system-event timeline entries for the lead, sorted by timelineTime descending (newest first), with offset-based pagination. Only system / change-log activity events are returned (e.g. stage changes, assignment/routing, subscriptions, smart-plan tasks). |
| `leads.listTimeline` | `lofty.api.leads.listTimeline` | `read` | Returns the calls, texts and emails of a lead in one timeline, oldest first. |
| `leads.listWebsiteActivities` | `lofty.api.leads.listWebsiteActivities` | `read` | Returns the lead's site-tracked activities (browse / search / favorite / showing request / submission) across tracking types 1, 2, 3, 23 and 39, merged and sorted by created time descending. |
| `leads.logWebsiteActivity` | `lofty.api.leads.logWebsiteActivity` | `write` | Records something a lead did on a website, such as a search, a viewed listing or a showing request. |
| `leads.previewRouting` | `lofty.api.leads.previewRouting` | `read` | Returns the assignees that would be selected by routing rules for a hypothetical lead matching the supplied name, email and other attributes. Useful for previewing routing before creating the lead. |
| `leads.replaceTags` | `lofty.api.leads.replaceTags` | `destructive` | Replaces every tag of a lead with the ones you send. clearAllTags removes them all. |
| `leads.setInquiry` | `lofty.api.leads.setInquiry` | `write` | Sets what a lead is looking for: price range, property type, bedrooms, bathrooms and places. |
| `leads.setVisibility` | `lofty.api.leads.setVisibility` | `destructive` | Changes who can see a lead. ownershipScope TEAM shows it to everyone in the account, OFFICE to one office and PERSONAL to one agent. isHidden hides it. |
| `leads.trash` | `lofty.api.leads.trash` | `destructive` | Moves a lead to the trash. A reason is required and kept for audit. |
| `leads.update` | `lofty.api.leads.update` | `write` | Updates a lead. Only the fields you send change. A new list of emails or phones replaces the old one. Use tagsAdd and tagsRemove for tags, leads.setVisibility for who can see it, and leads.updateAndMerge to merge duplicates. Smart Plans and auto-responders set up in Lofty may then message the lead. |
| `leads.updateAndMerge` | `lofty.api.leads.updateAndMerge` | `destructive` | Updates a lead and then merges duplicates. If another lead in the team shares its email after the update, this lead is merged into that one and this lead is deleted. |
| `leadSettings.createCustomField` | `lofty.api.leadSettings.createCustomField` | `write` | Creates a new lead-level custom field on your team. |
| `leadSettings.listCustomFields` | `lofty.api.leadSettings.listCustomFields` | `read` | Returns the lead-level custom field definitions configured on your team. Use the returned IDs when populating custom field values on leads. |
| `leadSettings.listPipelines` | `lofty.api.leadSettings.listPipelines` | `read` | Returns a page of lead pipeline entries defined on your team. Use the returned lead pipeline IDs when assigning or filtering leads. |
| `leadSettings.listTags` | `lofty.api.leadSettings.listTags` | `read` | Returns the lead tags available to you within the team. Includes both team-wide tags and tags scoped to you. |
| `listings.search` | `lofty.api.listings.search` | `read` | Searches active and sold listings for a specific agent (you by default), their office, or a set of MLS listing IDs. |
| `manualLogs.create` | `lofty.api.manualLogs.create` | `write` | Creates a manual log entry (logCall, logEmail or logText) for the target lead. |
| `manualLogs.delete` | `lofty.api.manualLogs.delete` | `destructive` | Deletes a manual log entry by its ID. Only entries whose logType is logCall, logEmail or logText can be deleted here; deletion of other timeline types returns 404 RESOURCE_NOT_EXIST. You need manage permission on the entry's lead. |
| `manualLogs.get` | `lofty.api.manualLogs.get` | `read` | Returns one manually logged call, email or text. |
| `manualLogs.list` | `lofty.api.manualLogs.list` | `read` | Returns the lead's manual-log entries for a single channel (logCall, logEmail or logText), paginated via offset+limit or cursor (currentId). |
| `massActions.create` | `lofty.api.massActions.create` | `destructive` | Sends a text or email, or changes tags or the stage, for up to 5,000 leads at once. It runs in the background and can't be undone. |
| `massActions.get` | `lofty.api.massActions.get` | `read` | Returns a mass action plan's current status and task counts (done/in progress/paused/timeout/failed). Only returns a plan created by you. |
| `members.getByEmail` | `lofty.api.members.getByEmail` | `read` | Returns a team member by the email they sign in with. |
| `members.list` | `lofty.api.members.list` | `read` | Returns members of your team, optionally filtered by office / group IDs, with pagination metadata. |
| `messages.sendEmail` | `lofty.api.messages.sendEmail` | `destructive` | Sends an email to a lead from your own address. |
| `messages.sendEmailToAgent` | `lofty.api.messages.sendEmailToAgent` | `destructive` | Sends a system email to your own email address by default, or to the teammate named by agentId when supplied. Unsafe HTML (scripts, iframes, forms, event handlers) is removed from the content of an email to a teammate. |
| `messages.sendOpportunityAlert` | `lofty.api.messages.sendOpportunityAlert` | `destructive` | Tells the agents of a lead about something the lead did. Some types also send them a text and an email. For a lead in a pond, every pond member is told. |
| `messages.sendSms` | `lofty.api.messages.sendSms` | `destructive` | Sends a text to a lead from your Lofty number. |
| `messages.sendSmsToAgent` | `lofty.api.messages.sendSmsToAgent` | `destructive` | Sends a system SMS message to your own phone number by default, or to the teammate named by agentId when supplied. |
| `messages.sendTaskReminder` | `lofty.api.messages.sendTaskReminder` | `destructive` | Sends an in-app push notification to the agent assigned to the given task or appointment. |
| `notes.create` | `lofty.api.notes.create` | `write` | Adds (logs) a new free-text note on the target lead, recording anything worth remembering that has no structured field of its own. |
| `notes.delete` | `lofty.api.notes.delete` | `destructive` | Deletes a note by ID. You need manage permission on the lead that owns the note. |
| `notes.get` | `lofty.api.notes.get` | `read` | Returns a single note, including its text content, by its ID. The note must belong to a lead visible to you. |
| `notes.list` | `lofty.api.notes.list` | `read` | Returns all notes attached to the given lead. |
| `notes.update` | `lofty.api.notes.update` | `write` | Edits (updates) the content and pin state of an existing note. |
| `offices.create` | `lofty.api.offices.create` | `write` | Creates a new office (organizational sub-unit) under your team. You need permission to manage team organization. |
| `offices.update` | `lofty.api.offices.update` | `write` | Updates an office of the team. Send its id in the body. Whether its members manage sub-offices is set in Lofty itself. |
| `organization.get` | `lofty.api.organization.get` | `read` | Returns the organization structure you belong to. |
| `organization.listPermissionProfiles` | `lofty.api.organization.listPermissionProfiles` | `read` | Returns the permission profiles (role templates) defined on your team. Use these IDs when assigning roles to team members. You need MANAGE_TEAM_AGENT or MANAGE_PERMISSION_PROFILE permission; otherwise 400 VENDOR_HAS_NO_PERMISSION. |
| `organization.updateCompany` | `lofty.api.organization.updateCompany` | `write` | Updates the company record associated with your team. You need permission to manage team organization. |
| `routing.getDefaultRule` | `lofty.api.routing.getDefaultRule` | `read` | Returns the default / fallback routing rule configured on your team for the given business type. You need MANAGE_LEAD_DISTRIBUTION or MANAGE_LEAD_DISTRIBUTION_DEPARTMENT permission. |
| `routing.listMembers` | `lofty.api.routing.listMembers` | `read` | Returns members that can be assigned when routing leads of the given business type. You need MANAGE_LEAD_DISTRIBUTION or MANAGE_LEAD_DISTRIBUTION_DEPARTMENT permission. |
| `routing.listRoles` | `lofty.api.routing.listRoles` | `read` | Returns the assignable roles defined on your team. Use the returned IDs when the routing business type is ASSISTANT_LEAD. You need MANAGE_LEAD_DISTRIBUTION or MANAGE_LEAD_DISTRIBUTION_DEPARTMENT permission. |
| `routing.listRules` | `lofty.api.routing.listRules` | `read` | Returns the routing rules configured on your team for the given business type. You need MANAGE_LEAD_DISTRIBUTION or MANAGE_LEAD_DISTRIBUTION_DEPARTMENT permission. |
| `routing.updateDefaultRule` | `lofty.api.routing.updateDefaultRule` | `destructive` | Changes the fallback routing rule. New leads follow it at once. |
| `routing.updateRule` | `lofty.api.routing.updateRule` | `destructive` | Changes a lead routing rule. New leads follow it at once. |
| `salesAgents.assignLeads` | `lofty.api.salesAgents.assignLeads` | `destructive` | Hands leads to a Lofty AI Sales Agent, which starts contacting them. Each lead takes one slot of your capacity. |
| `salesAgents.getForLead` | `lofty.api.salesAgents.getForLead` | `read` | Tells whether a Sales Agent is working the lead (workingStatus working, stopped or not_working) and which one. A stopped lead names the Sales Agent that last worked it. A lead no Sales Agent works or worked answers not_working with every Sales Agent field null. |
| `salesAgents.getQuota` | `lofty.api.salesAgents.getQuota` | `read` | Lead capacity of each Sales Agent you may use. Capacity is concurrent: one lead takes one slot however many messages it gets, on any channel. When the Sales Agent is full it stops taking new leads and keeps working the ones it has. |
| `salesAgents.list` | `lofty.api.salesAgents.list` | `read` | Lists every Sales Agent you may use: their own (salesAgentType personal) and the team Sales Agent they borrow from the team owner (team). A team owner's own Sales Agent is the team Sales Agent. Returns an empty array when you has no usable Sales Agent. Includes the four channel switches. |
| `salesAgents.listWorkingLeads` | `lofty.api.salesAgents.listWorkingLeads` | `read` | Lists the leads a Sales Agent is working now, among the leads you can see. Each lead names the Sales Agent working it and when it started its latest follow-up (workingStartedAt). |
| `salesAgents.stopLead` | `lofty.api.salesAgents.stopLead` | `destructive` | Stops the AI Sales Agent from following up with a lead. Assigning the lead again takes a new slot. |
| `savedSearches.create` | `lofty.api.savedSearches.create` | `destructive` | Sets up a property alert or market snapshot that emails the lead on a schedule. A property alert sends its first email right away unless sendFirstEmailNow is false. |
| `savedSearches.delete` | `lofty.api.savedSearches.delete` | `destructive` | Deletes the saved search and stops its emails for good. To stop the emails but keep the search, use the pause endpoint instead. |
| `savedSearches.list` | `lofty.api.savedSearches.list` | `read` | Returns every saved search of the lead, including its conditions and alert delivery settings. Returns an empty collection when the lead has none. |
| `savedSearches.pause` | `lofty.api.savedSearches.pause` | `write` | Stops the Property Alert and/or Market Snapshot emails of a lead without deleting the searches. Select either by category (every search of the given kinds) or by id, not both. Searches already switched off are reported as ALREADY_INACTIVE and left untouched, so repeating the call is safe. |
| `savedSearches.resume` | `lofty.api.savedSearches.resume` | `destructive` | Starts the alert emails of saved searches again. |
| `savedSearches.update` | `lofty.api.savedSearches.update` | `destructive` | Changes a property alert or market snapshot. The lead gets its emails on the new schedule. |
| `showings.addFeedback` | `lofty.api.showings.addFeedback` | `destructive` | Adds feedback to a showing this application created. Feedback can't be edited later. |
| `showings.cancel` | `lofty.api.showings.cancel` | `destructive` | Sets the showing's status to cancelled. Equivalent to PATCH with status=cancelled. Only showings created by the calling partner can be cancelled. |
| `showings.create` | `lofty.api.showings.create` | `destructive` | Books a showing of a property for a lead. The people on the showing can see it at once. Send the same externalId again to avoid a second booking. |
| `showings.get` | `lofty.api.showings.get` | `read` | Returns one showing with its listing, agents and lead. You must manage the showing's lead (20017 PERMISSION_DENIED). |
| `showings.list` | `lofty.api.showings.list` | `read` | Returns a page of showings visible to you - showings you booked plus showings on listings where you is the listing contact - optionally filtered by lead, status, start-time range or the partner's externalId. Ordered by start time, newest first. |
| `showings.listFeedback` | `lofty.api.showings.listFeedback` | `read` | Returns every feedback entry on the showing, oldest first, including entries added inside Lofty. You must manage the showing's lead (20017 PERMISSION_DENIED). |
| `showings.update` | `lofty.api.showings.update` | `destructive` | Reschedules a showing this application created, or changes its status or note. |
| `tasks.create` | `lofty.api.tasks.create` | `write` | Creates a new follow-up task or appointment on the target lead. Whether an appointment or a regular task is created depends on the payload's type field. |
| `tasks.delete` | `lofty.api.tasks.delete` | `destructive` | Deletes a task or appointment by ID. You need manage permission on the entry's lead. |
| `tasks.finish` | `lofty.api.tasks.finish` | `write` | Marks a task or appointment as completed. You need manage permission on the entry's lead. Smart-plan tasks cannot be finished through this call (TASK_IS_SMARTPLAN). |
| `tasks.get` | `lofty.api.tasks.get` | `read` | Returns a single task or appointment by its ID. Tasks and appointments share the same taskId namespace; the endpoint resolves the target automatically. You need manage permission on the task's lead. |
| `tasks.listForLead` | `lofty.api.tasks.listForLead` | `read` | Returns all tasks and appointments attached to the given lead. You need manage permission on the lead. |
| `tasks.listMine` | `lofty.api.tasks.listMine` | `read` | Returns tasks assigned to you, sorted by startTime descending. Supports cursor-based pagination via currentId (offset) + limit. |
| `tasks.reopen` | `lofty.api.tasks.reopen` | `write` | Reopens a task or appointment, reverting it to the not-finished state - the opposite of Finish Task. You need manage permission on the entry's lead. |
| `tasks.update` | `lofty.api.tasks.update` | `write` | Updates a task or appointment. Only the fields you send change. Use tasks.finish and tasks.reopen for its state. |
| `transactions.create` | `lofty.api.transactions.create` | `write` | Creates a new transaction under the given lead. |
| `transactions.createCustomField` | `lofty.api.transactions.createCustomField` | `write` | Creates a team-level custom field for transactions and returns it, id included, so the id can be used straight away when populating LeadTransaction.customFields. Place the field in at least one group. |
| `transactions.get` | `lofty.api.transactions.get` | `read` | Fetches a single transaction that belongs to the given lead. Prerequisites: - leadId must be manageable by you; otherwise 404 LEAD_NOT_EXIST. - transactionId must exist, not be deleted, AND belong to leadId; otherwise 404 TRANSACTION_NOT_EXIST. |
| `transactions.getAddress` | `lofty.api.transactions.getAddress` | `read` | Returns the property address associated with a transaction. |
| `transactions.listCustomFields` | `lofty.api.transactions.listCustomFields` | `read` | Returns the team-level custom field definitions applicable to transactions. Use the returned ids when populating LeadTransaction.customFields on create / update. Scope: your team. |
| `transactions.listFieldGroups` | `lofty.api.transactions.listFieldGroups` | `read` | Returns the field groups ("forms") defined for a transaction type, so a caller can choose where a new custom field should appear. Read-only: groups are created, renamed and deleted from the CRM UI. Scope: your team. |
| `transactions.listForLead` | `lofty.api.transactions.listForLead` | `read` | Returns all transactions attached to the given lead. |
| `transactions.listPipelines` | `lofty.api.transactions.listPipelines` | `read` | Returns the team's full transaction pipeline configuration: for each transaction type (Purchase, Listing, Lease, Other), the ordered list of stages with their IDs, names and semantic flags. |
| `transactions.replaceAddress` | `lofty.api.transactions.replaceAddress` | `destructive` | Replaces the property address of a transaction. Fields you leave out are cleared, so read it with transactions.getAddress first. |
| `transactions.search` | `lofty.api.transactions.search` | `read` | Searches and list transactions with pagination and an optional keyword filter that matches against the transaction name, property address, or the associated lead's name. |
| `transactions.update` | `lofty.api.transactions.update` | `write` | Updates a transaction. Only the fields you send change. transactionStatus takes a stage name from transactions.listPipelines. |
| `users.current` | `lofty.api.users.current` | `read` | Returns the signed-in person and their team. |
| `vendors.list` | `lofty.api.vendors.list` | `read` | Returns the vendor directory of the team. |
| `webhookSubscriptions.create` | `lofty.api.webhookSubscriptions.create` | `destructive` | Sends one type of event to a URL. The signing secret is in this reply only. |
| `webhookSubscriptions.delete` | `lofty.api.webhookSubscriptions.delete` | `destructive` | Deletes a webhook subscription by ID. Only the user who created the subscription can delete it. |
| `webhookSubscriptions.list` | `lofty.api.webhookSubscriptions.list` | `read` | Lists the webhooks this user created. Signing secrets are not included. |
| `webhookSubscriptions.rotateSecret` | `lofty.api.webhookSubscriptions.rotateSecret` | `destructive` | Creates a new signing secret for a webhook. The old one works for 7 more days. Do not use it on a webhook Corsair set up, because its events stop after those 7 days. |
| `websiteAnalytics.getActivityByHour` | `lofty.api.websiteAnalytics.getActivityByHour` | `read` | Visitors for every weekday (0 = Sunday … 6 = Saturday) and hour (0-23), plus the busiest cell. The period is at most 365 days and defaults to the last 30 days. |
| `websiteAnalytics.getActivityBySource` | `lofty.api.websiteAnalytics.getActivityBySource` | `read` | Average listing-detail views and listing searches per visitor, overall and per traffic source. The period is at most 365 days and defaults to the last 30 days. |
| `websiteAnalytics.getPageViewsByDevice` | `lofty.api.websiteAnalytics.getPageViewsByDevice` | `read` | Desktop and mobile page views, their shares and the share change against the previous period. The period is at most 365 days and defaults to the last 30 days. |
| `websiteAnalytics.getTraffic` | `lofty.api.websiteAnalytics.getTraffic` | `read` | Visitors, page views and page views per visitor for the period, each with the change rate against the previous period (the previous value itself is not available yet and is null). Same numbers as the CRM Traffic Report. The period is at most 365 days and defaults to the last 30 days. |
| `websiteAnalytics.getTrafficByPageType` | `lofty.api.websiteAnalytics.getTrafficByPageType` | `read` | Page views, visitors and page views per visitor broken down by page type (Home, Listing Detail, …) and traffic source. The period is at most 365 days and defaults to the last 30 days. |
| `websiteAnalytics.getTrafficTrend` | `lofty.api.websiteAnalytics.getTrafficTrend` | `read` | Visitors, page views and page views per visitor for every day of the period, dated in the agent's CRM time zone. The period is at most 365 days and defaults to the last 30 days. |
| `websiteAnalytics.getVisitorsBySource` | `lofty.api.websiteAnalytics.getVisitorsBySource` | `read` | Visitors per channel (Direct, Paid, Search Organic, Social Organic, Email, AI, Other) and each channel's share. The period is at most 365 days and defaults to the last 30 days. |
| `websiteAnalytics.getVisitorTypes` | `lofty.api.websiteAnalytics.getVisitorTypes` | `read` | How many visitors were new and how many returning, their shares and how the shares moved against the previous period. The period is at most 365 days and defaults to the last 30 days. |
| `websiteAudit.getIntegrations` | `lofty.api.websiteAudit.getIntegrations` | `read` | Whether Google Search Console, Bing Webmaster Tools and Google Business Profile are connected to your primary website, and whether the NAP (name, address, phone) on the site matches the Business Profile. For Bing, connected means the Bing account is linked and verified means the site is verified. |
| `websiteAudit.getOverview` | `lofty.api.websiteAudit.getOverview` | `read` | Your primary website: id, domain, status, how many pages and how many Feature Areas it has. featureAreaCount is the site's Feature Area count, equal to featuredAreaCount of seo-settings and pageTypeCounts.feature_area of structure. |
| `websiteAudit.getPage` | `lofty.api.websiteAudit.getPage` | `read` | One page of your primary website: the fields of its Audit pages item, including the saved templates, plus its schema JSON. Only pages listed by Audit pages are found. The page carries fetchError when its live fetch failed; "redirected to another domain: …" means the page redirects off the site. |
| `websiteAudit.getSeoSettings` | `lofty.api.websiteAudit.getSeoSettings` | `read` | Site-level SEO settings of your primary website: brand name, intro video link, site keywords and the site's Feature Areas (the first 50 by id, with their total count and version). featuredAreaCount is the site's Feature Area count, equal to featureAreaCount of overview. |
| `websiteAudit.getStructure` | `lofty.api.websiteAudit.getStructure` | `read` | Navigation tree, page counts per type and how the Feature Area pages are linked from the home page of your primary website. |
| `websiteAudit.getTechnicalFiles` | `lofty.api.websiteAudit.getTechnicalFiles` | `read` | Robots.txt, sitemap.xml and llms.txt of your primary website as fetched from the live site: per file whether it exists, HTTP status, size, last-modified and any fetch error; the robots rules grouped by user agent (groups, each with its userAgents and disallow rules) and whether a sitemap is declared; the sitemap URL count. |
| `websiteAudit.listPages` | `lofty.api.websiteAudit.listPages` | `read` | The menu pages of your primary website, the same pages as the CMS SEO > Page SEO table, with their menu label, URL, SEO title, description and keywords (title and description lengths) and their saved templates (rawTitle, rawDescription, rawKeywords), H1, hero image alt, schema types and last update; at most 100. |
| `websiteBuild.collectProfile` | `lofty.api.websiteBuild.collectProfile` | `destructive` | Starts collecting the public profile of the agent for a website build. Follow it with websiteBuild.getStatus. |
| `websiteBuild.getStatus` | `lofty.api.websiteBuild.getStatus` | `read` | Without target: everything you may build a website for, as a list of BuildTarget - each existing website on a Full Website or Hyperlocal Website package (a build takes it down and replaces it), and new when a purchased package has no website yet. |
| `websiteBuild.getUpgrade` | `lofty.api.websiteBuild.getUpgrade` | `read` | What you need before the website can be changed - its content, its pages' SEO, its feature areas, or building one. status is ready when nothing is missing; upgrade when the website is on the Full Website package and can be upgraded; purchase when you has no package that can be changed here; not_offered when the Hyperlocal Website is not sold to your team; needs_permission when only the Edit Own Website permission is missing; use_other when this one cannot be changed but you holds the Hyperlocal Website on another website or package, listed in usable - nothing needs to be bought. |
| `websiteBuild.listTemplates` | `lofty.api.websiteBuild.listTemplates` | `read` | The website templates the target may be built with: Lofty's default templates and the team's own (custom). The three Hyperlocal-only templates are listed only for a Hyperlocal Website target. Returns a list of BuildTemplate. |
| `websiteBuild.preview` | `lofty.api.websiteBuild.preview` | `read` | Runs every check Start a build runs and starts nothing: the package (403004), the edit permission (403003), that a profile exists and that templateId is one of the target's templates. |
| `websiteBuild.start` | `lofty.api.websiteBuild.start` | `destructive` | Builds a new website from the profile. An existing website is taken down and replaced, so check websiteBuild.preview first. |
| `websiteBuild.updateProfile` | `lofty.api.websiteBuild.updateProfile` | `destructive` | Changes the profile used for a website build. For a company owner, the company name and logo in the CRM change too. |
| `websiteDraft.discard` | `lofty.api.websiteDraft.discard` | `destructive` | Throws away every unpublished change in the draft. |
| `websiteDraft.editMenu` | `lofty.api.websiteDraft.editMenu` | `write` | Changes the navigation menu in the draft, one operation after another. |
| `websiteDraft.editPart` | `lofty.api.websiteDraft.editPart` | `write` | Changes fields of the header, the footer or the logo in the draft: data holds only the fields to change (objects merge, arrays and plain values are replaced whole) and unset the dot paths to remove. A field that is a reference to another part cannot be written. |
| `websiteDraft.get` | `lofty.api.websiteDraft.get` | `read` | What is waiting to be published: the pages the draft changes, creates or deletes, each with a previewUrl, plus a previewUrl of the home page and the cmsEditUrl that opens the draft in the CMS editor. globals names the site level parts the draft changes, such as menu. pages and globals are empty when nothing is waiting. |
| `websiteDraft.getCode` | `lofty.api.websiteDraft.getCode` | `read` | The JavaScript and the stylesheet that run on every page of your website, as the draft has them. |
| `websiteDraft.getGuide` | `lofty.api.websiteDraft.getGuide` | `read` | Returns one of the guides on writing website content. |
| `websiteDraft.getPart` | `lofty.api.websiteDraft.getPart` | `read` | The header, the footer, the logo or the navigation menu of your website, as the draft has it (the live one where the draft did not change it). data is the part's settings; baseHash identifies this version and goes back with an edit. |
| `websiteDraft.getTheme` | `lofty.api.websiteDraft.getTheme` | `read` | The theme of your website as the draft has it: vars are the colour and size variables that can be set, known says what each is for, and fonts names the font in use for title, paragraph and button. |
| `websiteDraft.listFonts` | `lofty.api.websiteDraft.listFonts` | `read` | The font families your website can use - the platform's and the ones uploaded for it - each with the fonts it gives headings, body text and buttons when chosen as the font style, and its single fonts by full name. |
| `websiteDraft.listGuides` | `lofty.api.websiteDraft.listGuides` | `read` | What there is to read before writing to a page: guides (how to write a custom code block, where to make a change) and modules, every page module with a summary, its variants (styles) and addBlock, true for the modules the Lofty editor offers to every user in its Add Block panel. |
| `websiteDraft.listTemplates` | `lofty.api.websiteDraft.listTemplates` | `read` | What a page can be created from on your website. pageTemplates are the ordinary pages: template is the key to pass, defaultUrl the address the template suggests, themes the styles the page comes in (the names of the designs that have it) and defaultTheme the one used when none is chosen, which is the site's own design where it has the page. blank is a page with only the header and footer. landingPageTypes are the landing pages, each with what it needs: listingId for a single property or live tour page, listingSource for a multi property page, areaId for a feature area page. |
| `websiteDraft.publish` | `lofty.api.websiteDraft.publish` | `destructive` | Puts every change in the draft live at once. There is no way to publish a single page. A team website passes the change on to the sites of its members. |
| `websiteDraft.replaceCode` | `lofty.api.websiteDraft.replaceCode` | `destructive` | Replaces the JavaScript or stylesheet that runs on every page, in the draft. Read it first with websiteDraft.getCode and send it back with your change. |
| `websiteDraft.updateTheme` | `lofty.api.websiteDraft.updateTheme` | `write` | Changes the theme in the draft. vars sets colour and size variables, only the ones known lists. fontStyle sets one font family for headings, body text and buttons at once; paragraphFont sets a family for the body text; titleFont and buttonFont set a single font by its full name. |
| `websiteLeads.list` | `lofty.api.websiteLeads.list` | `read` | Leads that registered on the website in the period, newest registration first: contact details, when and on which page they registered, the source channel (classified like the Traffic Report), their latest inquiry (registration, message, showing request, form submit or valuation, with the listing and message) and their last visit. total counts every registration of the period; leads holds only the ones you can see in the CRM, so a page can hold fewer than limit. |
| `websiteLeads.listActivities` | `lofty.api.websiteLeads.listActivities` | `read` | One lead's activity on the website in the period, newest first: listings viewed and favorited, searches and saved searches, showing requests, messages, form submits, valuation and seller requests, and registrations. |
| `websitePages.create` | `lofty.api.websitePages.create` | `write` | Creates a page in the draft from a template. See websiteDraft.listTemplates. |
| `websitePages.createLandingPage` | `lofty.api.websitePages.createLandingPage` | `destructive` | Creates a landing page that is live at its address at once. |
| `websitePages.delete` | `lofty.api.websitePages.delete` | `destructive` | Deletes a page in the draft. A landing page is deleted from the live website at once, for good. |
| `websitePages.duplicate` | `lofty.api.websitePages.duplicate` | `destructive` | Copies a page into a new page in the draft. A copy of a landing page is live at once. |
| `websitePages.edit` | `lofty.api.websitePages.edit` | `write` | Applies up to 20 edits to a page in the draft. Nothing is live until websiteDraft.publish. |
| `websitePages.get` | `lofty.api.websitePages.get` | `read` | One published page of your primary website with the list of its modules from top to bottom: each module's index, name (its type), theme, title and size in characters. baseHash identifies this version of the page's content and changes whenever any module changes. |
| `websitePages.getModule` | `lofty.api.websitePages.getModule` | `read` | One module of a published page, by its index in Page content. Without fields the whole module is returned in module, with every string longer than 1500 characters (custom HTML, CSS) and the translation block replaced by a placeholder; elided lists what was left out and how long it is. |
| `websitePages.rename` | `lofty.api.websitePages.rename` | `write` | Changes a page's name in the draft, and the name of the navigation items that link to it. The page's address stays. |
| `websitePages.updateCode` | `lofty.api.websitePages.updateCode` | `destructive` | Sets the CSS or JavaScript of one page. Each replaces the whole stylesheet or script. A landing page changes at once. |
| `websitePages.updateSeo` | `lofty.api.websitePages.updateSeo` | `destructive` | Changes the search title, description or keywords of 1 to 10 live website pages. Each page gets its own result. |

## Auth

Sign in to Lofty with your own developer application. Create it in the Lofty Developer Portal, add the redirect address, and choose the permissions it needs. New applications work for testing right away and need a review by Lofty before other people can use them. Lofty asks people not to share API keys, so this plugin has no API key option.

## Webhooks

Handles 14 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/lofty

## License

Apache-2.0
