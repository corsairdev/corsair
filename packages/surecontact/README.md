# @corsair-dev/surecontact

Work with SureContact contacts, companies, deals, campaigns, lists, sequences, tasks, purchases and reports.

## Install

```bash
pnpm add @corsair-dev/surecontact
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `automations.get` | `surecontact.api.automations.get` | `read` | Retrieve an automation workflow by its workspace UUID. |
| `automations.list` | `surecontact.api.automations.list` | `read` | List the automation workflows defined in the workspace. |
| `campaigns.countRecipients` | `surecontact.api.campaigns.countRecipients` | `read` | Get the total number of contacts that match the campaign's recipient filters. Faster than listing recipients when you only need the count. |
| `campaigns.create` | `surecontact.api.campaigns.create` | `destructive` | Create a new campaign as a draft. Only the name is required up front; all other fields (subject, content, recipients, schedule) can be filled in via subsequent updates. Created campaigns always start in `draft` status; sending happens from the UI. |
| `campaigns.delete` | `surecontact.api.campaigns.delete` | `destructive` | Soft-delete a campaign. Drafts, cancelled, and completed campaigns can be deleted. In-progress (sending) campaigns must be cancelled first. This operation removes the selected record or association. |
| `campaigns.deleteMany` | `surecontact.api.campaigns.deleteMany` | `destructive` | Delete campaigns by explicit UUID. This permanently removes the selected campaigns. |
| `campaigns.duplicate` | `surecontact.api.campaigns.duplicate` | `write` | Create a copy of an existing campaign. The new campaign is always created as a draft regardless of the original's status, so you can edit and re-send a previously-sent campaign. |
| `campaigns.estimateRecipients` | `surecontact.api.campaigns.estimateRecipients` | `read` | Get the number of contacts that would be targeted by a given set of recipient filters, without creating a campaign. Useful for sizing an audience before building out the campaign content. |
| `campaigns.get` | `surecontact.api.campaigns.get` | `read` | Get full details of a specific campaign including content, recipients, and stats. |
| `campaigns.getProgress` | `surecontact.api.campaigns.getProgress` | `read` | Get live sending progress for a campaign currently in `sending` status. Returns 400 for campaigns in any other status. Poll this endpoint to watch a send in real time. |
| `campaigns.list` | `surecontact.api.campaigns.list` | `read` | Get all campaigns for the current workspace with optional filtering and pagination. |
| `campaigns.listContacts` | `surecontact.api.campaigns.listContacts` | `read` | Get the contacts a campaign was sent to, including per-contact engagement data (sent, delivered, opened, clicked, bounced, etc.). Paginated. |
| `campaigns.listRecipients` | `surecontact.api.campaigns.listRecipients` | `read` | Get a sample of contacts that match the campaign's recipient filters. Useful for confirming the audience before sending. Returns up to 100 recipients per call. |
| `campaigns.preview` | `surecontact.api.campaigns.preview` | `read` | Render the campaign's HTML and text content with merge tags resolved against a real contact in the workspace. Pass a `contact_uuid` to preview as a specific contact, or omit it to use the first matching recipient. |
| `campaigns.update` | `surecontact.api.campaigns.update` | `destructive` | Update fields on an existing draft campaign. All body fields are optional — only the fields you supply will be changed. Drafts can be progressively built up across multiple update calls. |
| `companies.archive` | `surecontact.api.companies.archive` | `write` | Archive a company to hide it from the active list. Use companies.unarchive to restore it. |
| `companies.create` | `surecontact.api.companies.create` | `write` | Counts against the `companies` plan limit. Triggers the `FirstCompanyCreated` organization milestone on the first successful create per workspace. Company names are unique per workspace (case-insensitive, whitespace-trimmed). Soft-deleted companies free their name for reuse. Pass `contact_uuids` to link existing contacts in the same request. The `data` field always contains the company resource. When `contact_uuids` is provided, a top-level `contacts` key is also returned with `attached`, `skipped`, and `errors`. Per-contact attach failures do not roll back the created company. |
| `companies.createNote` | `surecontact.api.companies.createNote` | `write` | Create note for the selected company in the workspace. |
| `companies.delete` | `surecontact.api.companies.delete` | `destructive` | Deletes the company; pivot links to contacts are preserved and the contact's `company` string column is not affected. This operation removes the selected record or association. |
| `companies.get` | `surecontact.api.companies.get` | `read` | Returns a single company by UUID with createdBy, parentCompany, and customValues eager-loaded. |
| `companies.linkContact` | `surecontact.api.companies.linkContact` | `write` | If `is_primary` is omitted, the link is auto-marked primary when this is the contact's first company link. |
| `companies.linkContacts` | `surecontact.api.companies.linkContacts` | `write` | `is_primary` is only honored when exactly one contact_uuid is provided — for multi-attach it is ignored and the existing auto-promote rule applies (a contact's first company link becomes primary by default). Per-contact failures are collected and reported in the response, so a single bad UUID does not block the rest of the batch. |
| `companies.list` | `surecontact.api.companies.list` | `read` | Returns a paginated, filterable, sortable list of companies in the current workspace. Requires the workspace plan to have the `companies` feature. |
| `companies.listContacts` | `surecontact.api.companies.listContacts` | `read` | Returns a paginated list of contacts the company is linked to, ordered with the primary contact first then by linked_at desc. Each entry includes the pivot data (is_primary, role, linked_via, linked_at) needed to render the company's Linked Contacts tab. Requires the workspace plan to have the `companies` feature. |
| `companies.listDeals` | `surecontact.api.companies.listDeals` | `read` | List deals linked to the specified company. |
| `companies.listNotes` | `surecontact.api.companies.listNotes` | `read` | Get paginated notes for a specific company in reverse chronological order. |
| `companies.listTasks` | `surecontact.api.companies.listTasks` | `read` | List tasks linked to the specified company. |
| `companies.setPrimaryContact` | `surecontact.api.companies.setPrimaryContact` | `write` | Marks this company as the contact's primary link and clears the flag from any other company links the contact has. |
| `companies.unarchive` | `surecontact.api.companies.unarchive` | `write` | Restore an archived company to the active list. |
| `companies.unlinkContact` | `surecontact.api.companies.unlinkContact` | `destructive` | If the contact's primary link is removed, one of the remaining links is promoted to primary automatically. |
| `companies.update` | `surecontact.api.companies.update` | `write` | Setting `logo_url` to a non-empty value flips `logo_source` to `manual` and locks the favicon fetcher from overwriting it. To return to auto-managed, hit POST /companies/{uuid}/logo/reset — sending `logo_url: null` via this endpoint leaves `logo_source` unchanged. Renaming to a name already taken by another non-soft-deleted company in the same workspace returns 422. Compare names case-insensitively after trimming whitespace. |
| `companyCustomFields.get` | `surecontact.api.companyCustomFields.get` | `read` | Retrieve the workspace company custom fields record identified by its UUID. |
| `companyCustomFields.list` | `surecontact.api.companyCustomFields.list` | `read` | Returns the company-scoped custom field schema for the current workspace. Pass `?grouped=true` to receive fields nested under their sections (`sections` + `uncategorized`); the default flat response is unchanged. |
| `companyNotes.delete` | `surecontact.api.companyNotes.delete` | `destructive` | Delete the selected company note from the workspace. This operation removes the selected record or association. |
| `companyNotes.get` | `surecontact.api.companyNotes.get` | `read` | Retrieve the workspace company notes record identified by its UUID. |
| `companyNotes.update` | `surecontact.api.companyNotes.update` | `write` | The note creator can always update their own note; everyone else requires manager+ role on the workspace. |
| `contactActivities.get` | `surecontact.api.contactActivities.get` | `read` | Get details of a specific activity. |
| `contactNotes.delete` | `surecontact.api.contactNotes.delete` | `destructive` | Soft delete a note. Only the note creator or workspace managers can delete notes. This operation removes the selected record or association. |
| `contactNotes.get` | `surecontact.api.contactNotes.get` | `read` | Get details of a specific note. |
| `contactNotes.update` | `surecontact.api.contactNotes.update` | `write` | Update an existing note. Only the note creator or workspace managers can update notes. |
| `contacts.attachLists` | `surecontact.api.contacts.attachLists` | `destructive` | Attach lists for the selected contact in the workspace. |
| `contacts.attachTags` | `surecontact.api.contacts.attachTags` | `destructive` | Attach tags for the selected contact in the workspace. |
| `contacts.createActivity` | `surecontact.api.contacts.createActivity` | `write` | Create a new activity for a contact. This is useful for logging external events or custom integrations. The activity will be attributed to the authenticated user (or API key owner). |
| `contacts.createNote` | `surecontact.api.contacts.createNote` | `write` | Create a new note for a contact. The note will be attributed to the authenticated user (or API key owner for public API). |
| `contacts.delete` | `surecontact.api.contacts.delete` | `destructive` | Delete the selected contact from the workspace. This operation removes the selected record or association. |
| `contacts.detachLists` | `surecontact.api.contacts.detachLists` | `write` | Detach lists for the selected contact in the workspace. |
| `contacts.detachTags` | `surecontact.api.contacts.detachTags` | `write` | Detach tags for the selected contact in the workspace. |
| `contacts.findOrCreate` | `surecontact.api.contacts.findOrCreate` | `destructive` | Find an existing contact by email or create a new one if not found. This is an idempotent operation - calling multiple times with the same email will return the same contact without modifications. Behavior: - If contact with email exists → Return existing contact (no updates to primary fields) - If contact doesn't exist → Create new contact with provided data - If `tag_uuids` or `list_uuids` are provided → Tags/lists are appended to the contact (both new and existing) Use this endpoint when you want to ensure a contact exists without overwriting any existing data. |
| `contacts.get` | `surecontact.api.contacts.get` | `read` | Retrieve the workspace contacts record identified by its UUID. |
| `contacts.getByEmail` | `surecontact.api.contacts.getByEmail` | `read` | Look up a contact by their email address. Returns the contact if found, or a 404 response if no contact exists with the given email. |
| `contacts.identify` | `surecontact.api.contacts.identify` | `destructive` | Creates the contact if it does not exist, or updates its name and phone. |
| `contacts.linkCompanies` | `surecontact.api.contacts.linkCompanies` | `write` | Symmetric counterpart of POST /companies/{uuid}/contacts/bulk-attach. `is_primary` is only honored when exactly one company_uuid is provided — for multi-attach it is ignored and the existing auto-promote rule applies (a contact's first company link becomes primary by default). Per-company failures are collected and reported in the response, so a single bad UUID does not block the rest of the batch. |
| `contacts.list` | `surecontact.api.contacts.list` | `read` | List contacts with optional search and sorting. Follow the page number for additional results. |
| `contacts.listActivities` | `surecontact.api.contacts.listActivities` | `read` | Get paginated activities for a specific contact. Activities are returned in reverse chronological order (newest first). |
| `contacts.listNotes` | `surecontact.api.contacts.listNotes` | `read` | Get paginated notes for a specific contact. Notes are returned in reverse chronological order (newest first). |
| `contacts.resendDoubleOptIn` | `surecontact.api.contacts.resendDoubleOptIn` | `destructive` | Regenerates the opt-in token and re-sends the confirmation email using the workspace's configured opt-in template. Only applies to contacts in the `pending` status. |
| `contacts.startAutomation` | `surecontact.api.contacts.startAutomation` | `destructive` | Manually triggers an active automation for a contact. The automation runs asynchronously through the standard execution pipeline. Both the contact and the automation must belong to the caller's workspace, and the automation must be in `active` status. Sibling of ContactController::startAutomation, which takes the automation_uuid from the request body. This variant takes both entities from the URL — used by the public API. |
| `contacts.update` | `surecontact.api.contacts.update` | `destructive` | Update an existing contact's information. Only the fields provided will be updated. |
| `contacts.updateStatus` | `surecontact.api.contacts.updateStatus` | `destructive` | Change the contact’s email delivery status. Selecting active can reverse an opt-out. |
| `contacts.upsert` | `surecontact.api.contacts.upsert` | `destructive` | Create a new contact or update an existing one based on email address. This is an idempotent operation ideal for syncing contact data from external systems. Behavior: - If contact with email exists → Update with provided data, return with `is_created: false` - If contact doesn't exist → Create new contact, return with `is_created: true` - If `tag_uuids` or `list_uuids` are provided → Tags/lists are appended to the contact (both new and existing) - If `remove_tag_uuids` or `remove_list_uuids` are provided → Those tags/lists are removed from an existing contact (ignored for newly created contacts, and for tags/lists the contact does not have) Use this endpoint when you want to keep contact data synchronized with an external system. |
| `customFields.get` | `surecontact.api.customFields.get` | `read` | Retrieve the workspace custom fields record identified by its UUID. |
| `customFields.list` | `surecontact.api.customFields.list` | `read` | Pass `?grouped=true` to receive fields nested under their sections. The default flat response remains backward-compatible. |
| `dealNotes.delete` | `surecontact.api.dealNotes.delete` | `destructive` | Delete the selected deal note from the workspace. This operation removes the selected record or association. |
| `dealNotes.get` | `surecontact.api.dealNotes.get` | `read` | Retrieve the workspace deal notes record identified by its UUID. |
| `dealNotes.update` | `surecontact.api.dealNotes.update` | `write` | Change the supplied fields on the selected deal note. |
| `deals.attachCompanies` | `surecontact.api.deals.attachCompanies` | `write` | Attach companies for the selected deal in the workspace. |
| `deals.attachContacts` | `surecontact.api.deals.attachContacts` | `write` | Attach contacts for the selected deal in the workspace. |
| `deals.create` | `surecontact.api.deals.create` | `write` | Create a deal in the workspace using the supplied fields. |
| `deals.createNote` | `surecontact.api.deals.createNote` | `write` | Create note for the selected deal in the workspace. |
| `deals.delete` | `surecontact.api.deals.delete` | `destructive` | Delete the selected deal from the workspace. This operation removes the selected record or association. |
| `deals.detachCompanies` | `surecontact.api.deals.detachCompanies` | `write` | Detach companies for the selected deal in the workspace. |
| `deals.detachContacts` | `surecontact.api.deals.detachContacts` | `write` | Detach contacts for the selected deal in the workspace. |
| `deals.get` | `surecontact.api.deals.get` | `read` | Retrieve the workspace deals record identified by its UUID. |
| `deals.list` | `surecontact.api.deals.list` | `read` | List the workspace’s deals using the supplied filters. |
| `deals.listActivities` | `surecontact.api.deals.listActivities` | `read` | List activities for the selected deal in the workspace. |
| `deals.listNotes` | `surecontact.api.deals.listNotes` | `read` | List notes for the selected deal in the workspace. |
| `deals.markLost` | `surecontact.api.deals.markLost` | `write` | Mark the specified deal as lost with a reason and optional notes. |
| `deals.markWon` | `surecontact.api.deals.markWon` | `destructive` | Mark the specified deal as won. |
| `deals.moveStage` | `surecontact.api.deals.moveStage` | `destructive` | Move an existing deal to the specified pipeline stage. |
| `deals.reopen` | `surecontact.api.deals.reopen` | `write` | Reopen a closed deal in the specified stage. |
| `deals.update` | `surecontact.api.deals.update` | `write` | Change the supplied fields on the selected deal. |
| `emails.send` | `surecontact.api.emails.send` | `destructive` | Send a one-off email to a contact. The email is queued and delivered asynchronously. Provide either a raw `subject` + HTML `body`, or a `template_uuid` (with optional `variables` substituted into the template). Caller-provided variables are applied first; standard `@{{contact.*}}` and `@{{workspace.*}}` placeholders are resolved at send time. |
| `emailTemplates.get` | `surecontact.api.emailTemplates.get` | `read` | Retrieve the workspace email templates record identified by its UUID. |
| `emailTemplates.list` | `surecontact.api.emailTemplates.list` | `read` | List the workspace’s email templates using the supplied filters. |
| `events.track` | `surecontact.api.events.track` | `destructive` | Send one event (`email`, `event`, optional `properties`, `url`, `referrer`, `occurred_at`, `idempotency_key`) or a batch of up to 100 as `events: [...]`. Events are processed asynchronously. Re-sending an event with the same `idempotency_key` is safe. |
| `forms.get` | `surecontact.api.forms.get` | `read` | Retrieve the workspace forms record identified by its UUID. |
| `forms.list` | `surecontact.api.forms.list` | `read` | List the workspace’s forms using the supplied filters. |
| `forms.listSubmissions` | `surecontact.api.forms.listSubmissions` | `read` | List submissions for the selected form in the workspace. |
| `lists.addContacts` | `surecontact.api.lists.addContacts` | `destructive` | Add contacts for the selected list in the workspace. |
| `lists.copy` | `surecontact.api.lists.copy` | `write` | Copy for the selected list in the workspace. |
| `lists.create` | `surecontact.api.lists.create` | `destructive` | Create a list in the workspace using the supplied fields. |
| `lists.delete` | `surecontact.api.lists.delete` | `destructive` | Delete the selected list from the workspace. This operation removes the selected record or association. |
| `lists.get` | `surecontact.api.lists.get` | `read` | Retrieve the workspace lists record identified by its UUID. |
| `lists.list` | `surecontact.api.lists.list` | `read` | List the workspace’s lists using the supplied filters. |
| `lists.listContacts` | `surecontact.api.lists.listContacts` | `read` | List contacts in a list. SureContact evaluates dynamic list filters at request time. |
| `lists.listRefreshStatus` | `surecontact.api.lists.listRefreshStatus` | `read` | List refresh status for the selected list in the workspace. |
| `lists.refresh` | `surecontact.api.lists.refresh` | `destructive` | Refresh for the selected list in the workspace. |
| `lists.refreshAll` | `surecontact.api.lists.refreshAll` | `destructive` | Refresh all for the selected list in the workspace. |
| `lists.removeContacts` | `surecontact.api.lists.removeContacts` | `write` | Remove contacts for the selected list in the workspace. |
| `lists.update` | `surecontact.api.lists.update` | `destructive` | Change the supplied fields on the selected list. |
| `pages.create` | `surecontact.api.pages.create` | `destructive` | Create a new landing page as a draft. Optionally initialise it from an existing template. > Tip — building `design_json` programmatically? > Use the SureContact Claude Skills (https://surecontact.com/skills/) to generate a complete, > valid `design_json` payload from a plain-text description. The skill produces ready-to-use > JSON that you can pass directly to this endpoint without touching the visual builder. |
| `pages.delete` | `surecontact.api.pages.delete` | `destructive` | Soft-delete a landing page. The page is removed from the workspace and its public URL is unpublished. This operation removes the selected record or association. |
| `pages.get` | `surecontact.api.pages.get` | `read` | Retrieve a single landing page including its full design JSON. |
| `pages.list` | `surecontact.api.pages.list` | `read` | Get all landing pages for the current workspace with optional filtering and sorting. |
| `pages.update` | `surecontact.api.pages.update` | `destructive` | Update an existing landing page. All fields are optional — only supplied fields are updated. > Tip — building `design_json` programmatically? > Use the SureContact Claude Skills (https://surecontact.com/skills/) to generate a complete, > valid `design_json` payload from a plain-text description. The skill produces ready-to-use > JSON that you can pass directly to this endpoint without touching the visual builder. |
| `pipelines.create` | `surecontact.api.pipelines.create` | `write` | Create a pipeline in the workspace using the supplied fields. |
| `pipelines.createStage` | `surecontact.api.pipelines.createStage` | `write` | Create a stage in the specified pipeline. |
| `pipelines.delete` | `surecontact.api.pipelines.delete` | `destructive` | Delete the selected pipeline from the workspace. This operation removes the selected record or association. |
| `pipelines.deleteStage` | `surecontact.api.pipelines.deleteStage` | `destructive` | Delete the selected stage from its pipeline. This operation removes the selected record or association. |
| `pipelines.get` | `surecontact.api.pipelines.get` | `read` | Retrieve the workspace pipelines record identified by its UUID. |
| `pipelines.list` | `surecontact.api.pipelines.list` | `read` | List the workspace’s pipelines using the supplied filters. |
| `pipelines.listStages` | `surecontact.api.pipelines.listStages` | `read` | Requires ?pipeline_uuid= query param. |
| `pipelines.reorderStages` | `surecontact.api.pipelines.reorderStages` | `write` | Change stage order using a list of stage UUIDs and positions. |
| `pipelines.update` | `surecontact.api.pipelines.update` | `write` | Change the supplied fields on the selected pipeline. |
| `pipelines.updateStage` | `surecontact.api.pipelines.updateStage` | `write` | Change the supplied fields on a pipeline stage. |
| `purchases.cancel` | `surecontact.api.purchases.cancel` | `destructive` | Mark a purchase as cancelled. This updates the status to 'cancelled' and records the cancellation timestamp. |
| `purchases.create` | `surecontact.api.purchases.create` | `destructive` | Track a new purchase for a contact. The contact can be identified by UUID or email. If using email and the contact doesn't exist, a new contact will be created automatically. |
| `purchases.get` | `surecontact.api.purchases.get` | `read` | Retrieve a specific purchase by UUID. |
| `purchases.getContactStats` | `surecontact.api.purchases.getContactStats` | `read` | Retrieve purchase statistics for a specific contact including total purchases, total spent, average order value, and purchase date range. |
| `purchases.list` | `surecontact.api.purchases.list` | `read` | Get paginated list of purchases for the workspace. Purchases are returned in reverse chronological order (newest first). |
| `purchases.listForContact` | `surecontact.api.purchases.listForContact` | `read` | Retrieve purchase history for a specific contact, ordered by most recent first. |
| `purchases.refund` | `surecontact.api.purchases.refund` | `destructive` | Mark a purchase as refunded. This updates the status to 'refunded' and records the refund timestamp. |
| `reports.export` | `surecontact.api.reports.export` | `read` | Downloads report data as CSV or Excel file. |
| `reports.getBounces` | `surecontact.api.reports.getBounces` | `read` | Returns bounce statistics with hard/soft bounce breakdown. |
| `reports.getCampaignsSummary` | `surecontact.api.reports.getCampaignsSummary` | `read` | Returns aggregated metrics across all campaigns. |
| `reports.getContactsGrowth` | `surecontact.api.reports.getContactsGrowth` | `read` | Returns contact growth statistics with optional filtering by tag or list. |
| `reports.getEcommerceProducts` | `surecontact.api.reports.getEcommerceProducts` | `read` | Returns top products by revenue and order count. |
| `reports.getEcommerceRevenue` | `surecontact.api.reports.getEcommerceRevenue` | `read` | Returns revenue statistics including total revenue, orders, AOV, and trends. |
| `reports.getEmailsEngagement` | `surecontact.api.reports.getEmailsEngagement` | `read` | Returns email engagement statistics including opens, clicks, and rates. |
| `reports.getEmailsSending` | `surecontact.api.reports.getEmailsSending` | `read` | Returns email sending statistics including sent, delivered, failed, and bounced counts. |
| `reports.getLinksClicks` | `surecontact.api.reports.getLinksClicks` | `read` | Returns top clicked links with total and unique click counts. |
| `reports.getOverview` | `surecontact.api.reports.getOverview` | `read` | Returns high-level KPIs across contacts, emails, engagement, and revenue with optional comparison to previous period. |
| `reports.getUnsubscribes` | `surecontact.api.reports.getUnsubscribes` | `read` | Returns unsubscribe statistics with optional reasons breakdown. |
| `sequences.enroll` | `surecontact.api.sequences.enroll` | `destructive` | Enrolls a contact in an active sequence. The contact must belong to the caller's workspace and the sequence must be in `active` status. The first sequence email is sent shortly after enrollment. |
| `sequences.get` | `surecontact.api.sequences.get` | `read` | Returns a single sequence by UUID. Returns 404 if the automation exists but is not a sequence (i.e., a workflow). |
| `sequences.list` | `surecontact.api.sequences.list` | `read` | Public-API alias of `index()` filtered to type=sequence. Returns a paginated list of sequences (Automations of type=sequence) in the current workspace. |
| `sequences.unenroll` | `surecontact.api.sequences.unenroll` | `destructive` | Cancels any active executions for the contact in the sequence and marks the subscriber as cancelled. Idempotent — calling on a non-enrolled contact returns success with `cancelled_executions: 0`. |
| `tags.addContacts` | `surecontact.api.tags.addContacts` | `destructive` | Add multiple contacts to a tag. Contacts that already have the tag will be skipped. Maximum 10,000 contacts per request. |
| `tags.create` | `surecontact.api.tags.create` | `write` | Create a new tag in the current workspace. |
| `tags.delete` | `surecontact.api.tags.delete` | `destructive` | Permanently delete a tag. This will remove the tag from all contacts. This operation removes the selected record or association. |
| `tags.get` | `surecontact.api.tags.get` | `read` | Get details of a specific tag. |
| `tags.list` | `surecontact.api.tags.list` | `read` | Get all tags for the current workspace with optional search and sorting. |
| `tags.listContacts` | `surecontact.api.tags.listContacts` | `read` | Get all contacts that have this tag applied. |
| `tags.removeContacts` | `surecontact.api.tags.removeContacts` | `write` | Remove multiple contacts from a tag. Contacts that don't have the tag will be skipped. Maximum 10,000 contacts per request. |
| `tags.update` | `surecontact.api.tags.update` | `write` | Update an existing tag's details. |
| `tasks.attachCompanies` | `surecontact.api.tasks.attachCompanies` | `write` | Attach companies for the selected task in the workspace. |
| `tasks.attachContacts` | `surecontact.api.tasks.attachContacts` | `write` | Attach contacts for the selected task in the workspace. |
| `tasks.complete` | `surecontact.api.tasks.complete` | `write` | Mark the selected task as done. |
| `tasks.create` | `surecontact.api.tasks.create` | `destructive` | Create a task in the workspace using the supplied fields. |
| `tasks.delete` | `surecontact.api.tasks.delete` | `destructive` | Delete the selected task from the workspace. This operation removes the selected record or association. |
| `tasks.detachCompanies` | `surecontact.api.tasks.detachCompanies` | `write` | Detach companies for the selected task in the workspace. |
| `tasks.detachContacts` | `surecontact.api.tasks.detachContacts` | `write` | Detach contacts for the selected task in the workspace. |
| `tasks.get` | `surecontact.api.tasks.get` | `read` | Retrieve the workspace tasks record identified by its UUID. |
| `tasks.list` | `surecontact.api.tasks.list` | `read` | List the workspace’s tasks using the supplied filters. |
| `tasks.reopen` | `surecontact.api.tasks.reopen` | `write` | Mark the selected task as incomplete so it can be worked on again. |
| `tasks.update` | `surecontact.api.tasks.update` | `destructive` | Change the supplied fields on the selected task. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/surecontact

## License

Apache-2.0
