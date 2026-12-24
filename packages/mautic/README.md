# @corsair-dev/mautic

Manage contacts, companies, segments and campaigns on your own Mautic server. Prepare and send emails and texts, and read reports.

## Install

```bash
pnpm add @corsair-dev/mautic
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assets.create` | `mautic.api.assets.create` | `write` | Create a downloadable asset. It starts unpublished. Publish it with the matching update. |
| `assets.delete` | `mautic.api.assets.delete` | `destructive` | Delete an asset for good. |
| `assets.get` | `mautic.api.assets.get` | `read` | Get one asset. |
| `assets.list` | `mautic.api.assets.list` | `read` | List assets. |
| `assets.update` | `mautic.api.assets.update` | `destructive` | Change an asset. Fields you leave out stay. |
| `campaignEvents.get` | `mautic.api.campaignEvents.get` | `read` | Get one campaign step. |
| `campaignEvents.list` | `mautic.api.campaignEvents.list` | `read` | List campaign steps. |
| `campaignEvents.listForContact` | `mautic.api.campaignEvents.listForContact` | `read` | List the campaign steps that ran or are planned for a contact. |
| `campaignEvents.listForContactInCampaign` | `mautic.api.campaignEvents.listForContactInCampaign` | `read` | List the campaign steps that ran or are planned for a contact in one campaign. |
| `campaignEvents.reschedule` | `mautic.api.campaignEvents.reschedule` | `destructive` | Change when a campaign step runs for a contact, or mark it as done. |
| `campaigns.addContact` | `mautic.api.campaigns.addContact` | `destructive` | Put a contact in a campaign, which can then message them. |
| `campaigns.create` | `mautic.api.campaigns.create` | `write` | Create a campaign from its steps and at least one segment or form. It starts unpublished. Publish it with the matching update. |
| `campaigns.delete` | `mautic.api.campaigns.delete` | `destructive` | Delete a campaign for good. |
| `campaigns.export` | `mautic.api.campaigns.export` | `read` | Export a campaign with its emails, forms and segments, for campaigns.import on another server. |
| `campaigns.get` | `mautic.api.campaigns.get` | `read` | Get one campaign. |
| `campaigns.import` | `mautic.api.campaigns.import` | `destructive` | Import campaigns from campaigns.export, with their emails, forms and segments. Existing items with the same ID can be overwritten. |
| `campaigns.list` | `mautic.api.campaigns.list` | `read` | List campaigns. |
| `campaigns.listContacts` | `mautic.api.campaigns.listContacts` | `read` | List the contacts in a campaign. |
| `campaigns.removeContact` | `mautic.api.campaigns.removeContact` | `destructive` | Take a contact out of a campaign, so its next steps no longer run for them. |
| `campaigns.update` | `mautic.api.campaigns.update` | `destructive` | Change a campaign, or start and stop it with isPublished. A published campaign can message contacts. |
| `categories.create` | `mautic.api.categories.create` | `write` | Create a category. |
| `categories.delete` | `mautic.api.categories.delete` | `destructive` | Delete a category for good. |
| `categories.get` | `mautic.api.categories.get` | `read` | Get one category. |
| `categories.list` | `mautic.api.categories.list` | `read` | List categories. |
| `categories.update` | `mautic.api.categories.update` | `write` | Change a category. Fields you leave out stay. |
| `companies.addContact` | `mautic.api.companies.addContact` | `write` | Link a contact to a company. |
| `companies.create` | `mautic.api.companies.create` | `destructive` | Create a company. If one with this name or another unique value exists, Mautic takes that one and erases every field you leave out, score and owner too. Look it up with companies.list first, and change it with companies.update. |
| `companies.delete` | `mautic.api.companies.delete` | `destructive` | Delete a company for good. |
| `companies.get` | `mautic.api.companies.get` | `read` | Get one company. |
| `companies.list` | `mautic.api.companies.list` | `read` | List companies. |
| `companies.removeContact` | `mautic.api.companies.removeContact` | `write` | Unlink a contact from a company. |
| `companies.update` | `mautic.api.companies.update` | `write` | Change a company. Fields you leave out stay. |
| `contacts.addUtmTags` | `mautic.api.contacts.addUtmTags` | `write` | Record campaign tracking tags for a contact. The account's automations may message the customer. |
| `contacts.allowMessages` | `mautic.api.contacts.allowMessages` | `destructive` | Take a contact off the do-not-contact list of a channel, so messages go out again. Only with their consent. |
| `contacts.changeGroupPoints` | `mautic.api.contacts.changeGroupPoints` | `write` | Change a contact's points in one point group. It can start campaigns or point triggers. The account's automations may message the customer. |
| `contacts.changePoints` | `mautic.api.contacts.changePoints` | `write` | Add or subtract a contact's points. It can start campaigns or point triggers. The account's automations may message the customer. |
| `contacts.create` | `mautic.api.contacts.create` | `write` | Create a contact. If a unique field such as email matches, Mautic updates that contact instead. The account's automations may message the customer. |
| `contacts.createMany` | `mautic.api.contacts.createMany` | `write` | Create up to 200 contacts at once. Matching ones are updated instead. Check statusCodes: 201 created, 200 updated, anything else failed. The account's automations may message the customer. |
| `contacts.delete` | `mautic.api.contacts.delete` | `destructive` | Delete a contact for good. |
| `contacts.deleteMany` | `mautic.api.contacts.deleteMany` | `destructive` | Delete up to 200 contacts for good. |
| `contacts.get` | `mautic.api.contacts.get` | `read` | Get one contact. |
| `contacts.getGroupPoints` | `mautic.api.contacts.getGroupPoints` | `read` | Get a contact's points in one point group. |
| `contacts.list` | `mautic.api.contacts.list` | `read` | List contacts, with search, filters and sorting. |
| `contacts.listActivity` | `mautic.api.contacts.listActivity` | `read` | Read a contact's timeline: emails, visits, forms, points and more. |
| `contacts.listAllActivity` | `mautic.api.contacts.listAllActivity` | `read` | Read the timeline of all contacts. |
| `contacts.listAvailableSegments` | `mautic.api.contacts.listAvailableSegments` | `read` | List the segments you can put contacts in. |
| `contacts.listCampaigns` | `mautic.api.contacts.listCampaigns` | `read` | List the campaigns a contact is in. |
| `contacts.listCompanies` | `mautic.api.contacts.listCompanies` | `read` | List a contact's companies. |
| `contacts.listDevices` | `mautic.api.contacts.listDevices` | `read` | List the devices a contact has used. |
| `contacts.listFields` | `mautic.api.contacts.listFields` | `read` | List contact fields with the alias to use in fields. |
| `contacts.listGroupPoints` | `mautic.api.contacts.listGroupPoints` | `read` | List a contact's points per point group. |
| `contacts.listNotes` | `mautic.api.contacts.listNotes` | `read` | List a contact's notes. |
| `contacts.listOwners` | `mautic.api.contacts.listOwners` | `read` | List the users who can own contacts. |
| `contacts.listSegments` | `mautic.api.contacts.listSegments` | `read` | List the segments a contact is in. |
| `contacts.removeUtmTags` | `mautic.api.contacts.removeUtmTags` | `write` | Remove a set of tracking tags from a contact. |
| `contacts.stopMessages` | `mautic.api.contacts.stopMessages` | `write` | Put a contact on the do-not-contact list of a channel, so Mautic stops sending there. |
| `contacts.update` | `mautic.api.contacts.update` | `write` | Change a contact's fields, tags or owner. Fields that identify a contact, such as email, are refused here. The account's automations may message the customer. |
| `contacts.updateAndMerge` | `mautic.api.contacts.updateAndMerge` | `destructive` | Change a contact, email address included. If another contact has the same address, Mautic merges it into this one for good. The account's automations may message the customer. |
| `contacts.updateMany` | `mautic.api.contacts.updateMany` | `write` | Change up to 200 contacts at once. Fields that identify a contact, such as email, are refused here. The account's automations may message the customer. Check statusCodes for the ones that failed. |
| `customFields.create` | `mautic.api.customFields.create` | `write` | Create a contact or company field. |
| `customFields.delete` | `mautic.api.customFields.delete` | `destructive` | Delete a field with its values on every record. |
| `customFields.get` | `mautic.api.customFields.get` | `read` | Get one contact or company field. |
| `customFields.list` | `mautic.api.customFields.list` | `read` | List contact or company fields. |
| `customFields.update` | `mautic.api.customFields.update` | `destructive` | Change a field. isUniqueIdentifier decides which contacts are merged, and isPubliclyUpdatable lets visitors change it. |
| `dashboard.get` | `mautic.api.dashboard.get` | `read` | Read one dashboard figure for a period. |
| `dashboard.listWidgets` | `mautic.api.dashboard.listWidgets` | `read` | List the dashboard figures you can read. |
| `devices.create` | `mautic.api.devices.create` | `write` | Create a contact device. |
| `devices.delete` | `mautic.api.devices.delete` | `destructive` | Delete a contact device for good. |
| `devices.get` | `mautic.api.devices.get` | `read` | Get one contact device. |
| `devices.list` | `mautic.api.devices.list` | `read` | List contact devices. |
| `devices.update` | `mautic.api.devices.update` | `write` | Change a contact device. Fields you leave out stay. |
| `dynamicContent.create` | `mautic.api.dynamicContent.create` | `write` | Create a dynamic content item. It starts unpublished. Publish it with the matching update. |
| `dynamicContent.delete` | `mautic.api.dynamicContent.delete` | `destructive` | Delete a dynamic content item for good. |
| `dynamicContent.get` | `mautic.api.dynamicContent.get` | `read` | Get one dynamic content item. |
| `dynamicContent.list` | `mautic.api.dynamicContent.list` | `read` | List dynamic content items. |
| `dynamicContent.update` | `mautic.api.dynamicContent.update` | `destructive` | Change a dynamic content item. Fields you leave out stay. |
| `emails.create` | `mautic.api.emails.create` | `write` | Create an email. It starts unpublished. Publish it with the matching update. |
| `emails.delete` | `mautic.api.emails.delete` | `destructive` | Delete an email for good. |
| `emails.get` | `mautic.api.emails.get` | `read` | Get one email. |
| `emails.list` | `mautic.api.emails.list` | `read` | List emails. |
| `emails.logReply` | `mautic.api.emails.logReply` | `destructive` | Record that a contact replied to an email, by its tracking hash. Campaigns that wait for a reply go on. |
| `emails.send` | `mautic.api.emails.send` | `destructive` | Send a segment email to everyone in its segments who hasn't had it yet, or only to the segments in lists. The email has to be published, or Mautic answers 404. |
| `emails.sendToContact` | `mautic.api.emails.sendToContact` | `destructive` | Send an email to one contact now. Check success in the reply. |
| `emails.update` | `mautic.api.emails.update` | `destructive` | Change an email or publish it. A published segment email can go out on the next run, and campaigns use the new text. |
| `files.delete` | `mautic.api.files.delete` | `destructive` | Delete a file. Emails and pages that use it lose it. |
| `files.list` | `mautic.api.files.list` | `read` | List the files in Mautic's media or images folder. |
| `files.upload` | `mautic.api.files.upload` | `write` | Upload a file to Mautic's media or images folder. Images are public right away. |
| `focusItems.create` | `mautic.api.focusItems.create` | `write` | Create a focus item: a bar, popup or notification for your site. It starts unpublished. Publish it with the matching update. |
| `focusItems.delete` | `mautic.api.focusItems.delete` | `destructive` | Delete a focus item for good. |
| `focusItems.get` | `mautic.api.focusItems.get` | `read` | Get one focus item. |
| `focusItems.getScript` | `mautic.api.focusItems.getScript` | `read` | Get the script that shows a focus item on your site. |
| `focusItems.list` | `mautic.api.focusItems.list` | `read` | List focus items. |
| `focusItems.update` | `mautic.api.focusItems.update` | `destructive` | Change a focus item. Fields you leave out stay. |
| `forms.create` | `mautic.api.forms.create` | `write` | Create a form. It starts unpublished. Publish it with the matching update. |
| `forms.delete` | `mautic.api.forms.delete` | `destructive` | Delete a form for good. |
| `forms.deleteActions` | `mautic.api.forms.deleteActions` | `destructive` | Delete what happens after a form is submitted. |
| `forms.deleteFields` | `mautic.api.forms.deleteFields` | `destructive` | Delete fields from a form, with their answers. |
| `forms.get` | `mautic.api.forms.get` | `read` | Get one form. |
| `forms.getSubmission` | `mautic.api.forms.getSubmission` | `read` | Get one submission of a form. |
| `forms.list` | `mautic.api.forms.list` | `read` | List forms. |
| `forms.listContactSubmissions` | `mautic.api.forms.listContactSubmissions` | `read` | List one contact's submissions of a form. |
| `forms.listSubmissions` | `mautic.api.forms.listSubmissions` | `read` | List the submissions of a form. |
| `forms.update` | `mautic.api.forms.update` | `destructive` | Change a form. Fields and actions with an id are changed, and ones without are added. Mautic resets what happens after a submission when postAction is missing, so the current one is read first and sent along. |
| `marketingMessages.create` | `mautic.api.marketingMessages.create` | `write` | Create a marketing message, which reaches each contact in the channel they prefer. It starts unpublished. Publish it with the matching update. |
| `marketingMessages.delete` | `mautic.api.marketingMessages.delete` | `destructive` | Delete a marketing message for good. |
| `marketingMessages.get` | `mautic.api.marketingMessages.get` | `read` | Get one marketing message. |
| `marketingMessages.list` | `mautic.api.marketingMessages.list` | `read` | List marketing messages. |
| `marketingMessages.update` | `mautic.api.marketingMessages.update` | `destructive` | Change a marketing message. Fields you leave out stay. |
| `notes.create` | `mautic.api.notes.create` | `write` | Create a contact note. |
| `notes.delete` | `mautic.api.notes.delete` | `destructive` | Delete a contact note for good. |
| `notes.get` | `mautic.api.notes.get` | `read` | Get one contact note. |
| `notes.list` | `mautic.api.notes.list` | `read` | List contact notes. |
| `notes.update` | `mautic.api.notes.update` | `write` | Change a contact note. Fields you leave out stay. |
| `notifications.create` | `mautic.api.notifications.create` | `write` | Create a web notification. It starts unpublished. Publish it with the matching update. |
| `notifications.delete` | `mautic.api.notifications.delete` | `destructive` | Delete a web notification for good. |
| `notifications.get` | `mautic.api.notifications.get` | `read` | Get one web notification. |
| `notifications.list` | `mautic.api.notifications.list` | `read` | List web notifications. |
| `notifications.update` | `mautic.api.notifications.update` | `destructive` | Change a web notification. Fields you leave out stay. |
| `pages.create` | `mautic.api.pages.create` | `write` | Create a landing page. It starts unpublished. Publish it with the matching update. |
| `pages.delete` | `mautic.api.pages.delete` | `destructive` | Delete a landing page for good. |
| `pages.get` | `mautic.api.pages.get` | `read` | Get one landing page. |
| `pages.list` | `mautic.api.pages.list` | `read` | List landing pages. |
| `pages.update` | `mautic.api.pages.update` | `destructive` | Change a landing page. Fields you leave out stay. |
| `pointActions.create` | `mautic.api.pointActions.create` | `write` | Create a point action. It starts unpublished. Publish it with the matching update. |
| `pointActions.delete` | `mautic.api.pointActions.delete` | `destructive` | Delete a point action for good. |
| `pointActions.get` | `mautic.api.pointActions.get` | `read` | Get one point action. |
| `pointActions.list` | `mautic.api.pointActions.list` | `read` | List point actions. |
| `pointActions.listTypes` | `mautic.api.pointActions.listTypes` | `read` | List the things that can earn points. |
| `pointActions.update` | `mautic.api.pointActions.update` | `destructive` | Change a point action. Fields you leave out stay. |
| `pointGroups.create` | `mautic.api.pointGroups.create` | `write` | Create a point group. |
| `pointGroups.delete` | `mautic.api.pointGroups.delete` | `destructive` | Delete a point group with every contact's points in it. |
| `pointGroups.get` | `mautic.api.pointGroups.get` | `read` | Get one point group. |
| `pointGroups.list` | `mautic.api.pointGroups.list` | `read` | List point groups. |
| `pointGroups.update` | `mautic.api.pointGroups.update` | `write` | Change a point group. Fields you leave out stay. |
| `pointInsights.create` | `mautic.api.pointInsights.create` | `destructive` | Create a point insight, which writes the leading point group of each contact to a field, over what is there. |
| `pointInsights.delete` | `mautic.api.pointInsights.delete` | `destructive` | Delete a point insight for good. |
| `pointInsights.get` | `mautic.api.pointInsights.get` | `read` | Get one point insight. |
| `pointInsights.list` | `mautic.api.pointInsights.list` | `read` | List point insights. |
| `pointInsights.update` | `mautic.api.pointInsights.update` | `destructive` | Change a point insight, which writes over the chosen field of each contact. |
| `pointTriggers.create` | `mautic.api.pointTriggers.create` | `write` | Create a point trigger. It starts unpublished. Publish it with the matching update. |
| `pointTriggers.delete` | `mautic.api.pointTriggers.delete` | `destructive` | Delete a point trigger for good. |
| `pointTriggers.get` | `mautic.api.pointTriggers.get` | `read` | Get one point trigger. |
| `pointTriggers.list` | `mautic.api.pointTriggers.list` | `read` | List point triggers. |
| `pointTriggers.listEventTypes` | `mautic.api.pointTriggers.listEventTypes` | `read` | List the things a point trigger can do. |
| `pointTriggers.update` | `mautic.api.pointTriggers.update` | `destructive` | Change a point trigger. Fields you leave out stay. |
| `reports.create` | `mautic.api.reports.create` | `write` | Create a report. Set up scheduled emails of it with reports.update. |
| `reports.delete` | `mautic.api.reports.delete` | `destructive` | Delete a report for good. |
| `reports.list` | `mautic.api.reports.list` | `read` | List reports. |
| `reports.run` | `mautic.api.reports.run` | `read` | Run a report and get its rows. |
| `reports.update` | `mautic.api.reports.update` | `destructive` | Change a report. With isScheduled and toAddress Mautic emails it regularly. |
| `roles.create` | `mautic.api.roles.create` | `destructive` | Create a role. |
| `roles.delete` | `mautic.api.roles.delete` | `destructive` | Delete a role for good. |
| `roles.get` | `mautic.api.roles.get` | `read` | Get one role. |
| `roles.list` | `mautic.api.roles.list` | `read` | List roles. |
| `roles.update` | `mautic.api.roles.update` | `destructive` | Change what a role may do, for every user who has it. |
| `segments.addContact` | `mautic.api.segments.addContact` | `write` | Put a contact in a segment. Campaigns and emails that use the segment then reach them. The account's automations may message the customer. |
| `segments.addContacts` | `mautic.api.segments.addContacts` | `write` | Put several contacts in a segment. Check details for each one. Campaigns and emails that use the segment then reach them. The account's automations may message the customer. |
| `segments.create` | `mautic.api.segments.create` | `write` | Create a segment for yourself. Its filters fill it on the next segment update. segments.update can share it or put it in the preference centre. |
| `segments.delete` | `mautic.api.segments.delete` | `destructive` | Delete a segment for good. |
| `segments.get` | `mautic.api.segments.get` | `read` | Get one segment. |
| `segments.list` | `mautic.api.segments.list` | `read` | List segments. |
| `segments.removeContact` | `mautic.api.segments.removeContact` | `write` | Take a contact out of a segment. The account's automations may message the customer. |
| `segments.update` | `mautic.api.segments.update` | `destructive` | Change a segment. New filters change who is in it, which can start or stop campaigns. |
| `stages.addContact` | `mautic.api.stages.addContact` | `write` | Move a contact to a stage. It can start campaigns. The account's automations may message the customer. |
| `stages.create` | `mautic.api.stages.create` | `write` | Create a stage. |
| `stages.delete` | `mautic.api.stages.delete` | `destructive` | Delete a stage for good. |
| `stages.get` | `mautic.api.stages.get` | `read` | Get one stage. |
| `stages.list` | `mautic.api.stages.list` | `read` | List stages. |
| `stages.removeContact` | `mautic.api.stages.removeContact` | `write` | Clear a contact's stage, whichever stage it is in. The account's automations may message the customer. |
| `stages.update` | `mautic.api.stages.update` | `write` | Change a stage. Fields you leave out stay. |
| `stats.get` | `mautic.api.stats.get` | `read` | Read rows of a raw data table, such as email_stats or page_hits, with filters. |
| `stats.listTables` | `mautic.api.stats.listTables` | `read` | List the raw data tables you can read. |
| `tags.create` | `mautic.api.tags.create` | `write` | Create a tag. If the name is taken, you get that tag as it is. |
| `tags.delete` | `mautic.api.tags.delete` | `destructive` | Delete a tag and take it off every contact. |
| `tags.get` | `mautic.api.tags.get` | `read` | Get one tag. |
| `tags.list` | `mautic.api.tags.list` | `read` | List tags. |
| `tags.update` | `mautic.api.tags.update` | `write` | Change a tag. Fields you leave out stay. |
| `textMessages.create` | `mautic.api.textMessages.create` | `write` | Create a text message. It starts unpublished. Publish it with the matching update. |
| `textMessages.delete` | `mautic.api.textMessages.delete` | `destructive` | Delete a text message for good. |
| `textMessages.get` | `mautic.api.textMessages.get` | `read` | Get one text message. |
| `textMessages.list` | `mautic.api.textMessages.list` | `read` | List text messages. |
| `textMessages.send` | `mautic.api.textMessages.send` | `destructive` | Send a text message to one contact now. Check success and status in the reply. |
| `textMessages.update` | `mautic.api.textMessages.update` | `destructive` | Change a text message or publish it. Campaigns use the new text. |
| `themes.delete` | `mautic.api.themes.delete` | `destructive` | Delete a theme. |
| `themes.download` | `mautic.api.themes.download` | `read` | Download a theme as a zip file. |
| `themes.install` | `mautic.api.themes.install` | `destructive` | Install a theme from a zip file. Themes hold templates that run on your server, so only use ones you trust. |
| `themes.list` | `mautic.api.themes.list` | `read` | List the installed themes. |
| `tweets.create` | `mautic.api.tweets.create` | `write` | Create a tweet template. It starts unpublished. Publish it with the matching update. |
| `tweets.delete` | `mautic.api.tweets.delete` | `destructive` | Delete a tweet template for good. |
| `tweets.get` | `mautic.api.tweets.get` | `read` | Get one tweet template. |
| `tweets.list` | `mautic.api.tweets.list` | `read` | List tweet templates. |
| `tweets.update` | `mautic.api.tweets.update` | `destructive` | Change a tweet template. Fields you leave out stay. |
| `users.checkPermissions` | `mautic.api.users.checkPermissions` | `read` | Check which permissions a user has. It changes nothing. |
| `users.create` | `mautic.api.users.create` | `destructive` | Create a user who can sign in to Mautic with the rights of a role. |
| `users.delete` | `mautic.api.users.delete` | `destructive` | Delete a user, who can no longer sign in. |
| `users.get` | `mautic.api.users.get` | `read` | Get one user. |
| `users.list` | `mautic.api.users.list` | `read` | List users. |
| `users.listRoles` | `mautic.api.users.listRoles` | `read` | List role names with their IDs. |
| `users.me` | `mautic.api.users.me` | `read` | Get the user this connection acts as. |
| `users.update` | `mautic.api.users.update` | `destructive` | Change a user's name, email address, role or whether they can sign in. Mautic's API can't change a username or password. |
| `webhooks.create` | `mautic.api.webhooks.create` | `destructive` | Create a webhook that sends contact data to an address from now on. |
| `webhooks.delete` | `mautic.api.webhooks.delete` | `destructive` | Delete a webhook. |
| `webhooks.get` | `mautic.api.webhooks.get` | `read` | Get one webhook. Its secret is left out. |
| `webhooks.list` | `mautic.api.webhooks.list` | `read` | List webhooks. Their secrets are left out. |
| `webhooks.listTriggers` | `mautic.api.webhooks.listTriggers` | `read` | List the events a webhook can send. |
| `webhooks.update` | `mautic.api.webhooks.update` | `destructive` | Change a webhook, including where it sends contact data. Triggers you pass are added and none are removed. |

## Auth

Turn on the API in Mautic, then create OAuth 2 credentials under **API Credentials** and copy the public and secret key.

## Webhooks

Handles 15 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mautic

## License

Apache-2.0
