# @corsair-dev/bonzo

Work leads in Bonzo: prospects with their notes, tasks, messages and consent, campaigns, pipelines, conversations, team chat, templates, videos, phone numbers and team settings.

## Install

```bash
pnpm add @corsair-dev/bonzo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.deleteAvatar` | `bonzo.api.account.deleteAvatar` | `destructive` | Delete your profile picture. |
| `account.get` | `bonzo.api.account.get` | `read` | Get the person this token belongs to. |
| `account.getNotificationPreferences` | `bonzo.api.account.getNotificationPreferences` | `read` | Get which notifications you get, and where. |
| `account.getSettings` | `bonzo.api.account.getSettings` | `read` | Get your own settings: name, forwarding, timeouts, email footer and links. |
| `account.getUsageTypes` | `bonzo.api.account.getUsageTypes` | `read` | List what the Bonzo tokens of the account are used for. |
| `account.listTimezones` | `bonzo.api.account.listTimezones` | `read` | List the time zones Bonzo knows. |
| `account.setNotificationPreferences` | `bonzo.api.account.setNotificationPreferences` | `write` | Set the channels for one kind of notification to you. The channels you send take the place of those there. |
| `account.setTimezone` | `bonzo.api.account.setTimezone` | `destructive` | Change the time zone your sequences run in, and so the hours at which they send. |
| `account.updateSettings` | `bonzo.api.account.updateSettings` | `destructive` | Change your own settings. phone_forward and email_forward send calls and mail elsewhere. Send every value you want to keep, because Bonzo does not say what happens to those left out. enable_realtor_automation switches an automation for agents on or off, which Bonzo does not explain further. |
| `campaigns.cancelNextEvent` | `bonzo.api.campaigns.cancelNextEvent` | `destructive` | Cancel the next campaign message to a prospect. Later messages of the campaign still go out. |
| `campaigns.get` | `bonzo.api.campaigns.get` | `read` | Get one campaign with its sequence. |
| `campaigns.getNextEvent` | `bonzo.api.campaigns.getNextEvent` | `read` | Get what the campaign sends to a prospect next. |
| `campaigns.list` | `bonzo.api.campaigns.list` | `read` | List campaigns. |
| `campaigns.listSequenceDays` | `bonzo.api.campaigns.listSequenceDays` | `read` | List the days of a sequence with what is sent on each. |
| `chat.addMembers` | `bonzo.api.chat.addMembers` | `destructive` | Add colleagues to a chat room. |
| `chat.createRoom` | `bonzo.api.chat.createRoom` | `destructive` | Create a chat room with colleagues, who see it at once. For type the reference gives numbers without names: read an existing record to see which one you need. |
| `chat.deleteMessage` | `bonzo.api.chat.deleteMessage` | `destructive` | Delete a chat message. |
| `chat.deleteRoom` | `bonzo.api.chat.deleteRoom` | `destructive` | Delete a chat room with its messages. |
| `chat.leaveRoom` | `bonzo.api.chat.leaveRoom` | `destructive` | Leave a chat room. |
| `chat.listDocuments` | `bonzo.api.chat.listDocuments` | `read` | List the documents in a chat room, page by page. |
| `chat.listMessages` | `bonzo.api.chat.listMessages` | `read` | List the messages of a chat room, page by page. |
| `chat.listPhotos` | `bonzo.api.chat.listPhotos` | `read` | List the pictures in a chat room, page by page. |
| `chat.listRooms` | `bonzo.api.chat.listRooms` | `read` | List the chat rooms you are in. |
| `chat.listUsers` | `bonzo.api.chat.listUsers` | `read` | List the colleagues you can chat with. |
| `chat.markRead` | `bonzo.api.chat.markRead` | `write` | Mark a chat message as read. |
| `chat.openDirect` | `bonzo.api.chat.openDirect` | `write` | Open a private chat room with a colleague. |
| `chat.removeMember` | `bonzo.api.chat.removeMember` | `destructive` | Remove a colleague from a chat room. |
| `chat.search` | `bonzo.api.chat.search` | `read` | Search the messages of a chat room. |
| `chat.send` | `bonzo.api.chat.send` | `destructive` | Send a message to everyone in a chat room. |
| `chat.sendGif` | `bonzo.api.chat.sendGif` | `destructive` | Send a GIF from an address to everyone in a chat room. |
| `chat.updateRoom` | `bonzo.api.chat.updateRoom` | `write` | Change the name, description or topic of a chat room. Send every value you want to keep, because Bonzo does not say what happens to those left out. |
| `companies.create` | `bonzo.api.companies.create` | `destructive` | Create a company with its first user, who can then sign in. addons are paid parts of the plan. For superusers of an enterprise. |
| `companies.createUser` | `bonzo.api.companies.createUser` | `destructive` | Create a user in a company, who can then sign in. For superusers of an enterprise. |
| `companies.delete` | `bonzo.api.companies.delete` | `destructive` | Delete a company. For superusers of an enterprise. |
| `companies.get` | `bonzo.api.companies.get` | `read` | Get one company. For superusers of an enterprise. |
| `companies.list` | `bonzo.api.companies.list` | `read` | List all companies. For superusers of an enterprise. |
| `companies.listNames` | `bonzo.api.companies.listNames` | `read` | List the names of all companies. For superusers of an enterprise. |
| `companies.update` | `bonzo.api.companies.update` | `destructive` | Change a company. permissions and addons change what it can do and pays for. Send every value you want to keep, because Bonzo does not say what happens to those left out. For superusers of an enterprise. |
| `compliance.approve` | `bonzo.api.compliance.approve` | `destructive` | Approve a campaign, pipeline or broadcast, which lets it send to prospects, from send_at when given. Once approved it can text, email or call everyone in it. |
| `compliance.list` | `bonzo.api.compliance.list` | `read` | List campaigns, pipelines or broadcasts that wait for a compliance decision. |
| `compliance.reject` | `bonzo.api.compliance.reject` | `destructive` | Reject a campaign, pipeline or broadcast, with a reason for its author. |
| `consent.listOptOutPreferences` | `bonzo.api.consent.listOptOutPreferences` | `read` | List the opt-out choices for dnc or unsubscribed. |
| `consent.listTcpa` | `bonzo.api.consent.listTcpa` | `read` | List the consent to calls and texts (TCPA) on record for a prospect. |
| `consent.setTcpa` | `bonzo.api.consent.setTcpa` | `destructive` | Record whether a prospect consented to calls and texts (TCPA) on a phone number: yes, revoked or no_response. Record only what the prospect said; yes lets the team contact them. |
| `conversations.count` | `bonzo.api.conversations.count` | `read` | Count the conversations. |
| `conversations.createGroup` | `bonzo.api.conversations.createGroup` | `write` | Start a group conversation of prospects and phone numbers. conversations.sendToGroup writes to it. |
| `conversations.getGroupHistory` | `bonzo.api.conversations.getGroupHistory` | `read` | Read the messages of a group conversation, page by page. |
| `conversations.list` | `bonzo.api.conversations.list` | `read` | List conversations with prospects, page by page. |
| `conversations.listGroups` | `bonzo.api.conversations.listGroups` | `read` | List the group conversations a prospect is in. |
| `conversations.markRead` | `bonzo.api.conversations.markRead` | `write` | Mark the conversation with a prospect as read. |
| `conversations.renameGroup` | `bonzo.api.conversations.renameGroup` | `write` | Rename a group conversation. |
| `conversations.sendToGroup` | `bonzo.api.conversations.sendToGroup` | `destructive` | Send a text to everyone in a group conversation, at once or at send_at. |
| `designs.get` | `bonzo.api.designs.get` | `read` | Get the address where a design can be downloaded. |
| `designs.list` | `bonzo.api.designs.list` | `read` | List the designs made in the studio. |
| `favorites.add` | `bonzo.api.favorites.add` | `write` | Mark a sequence, prospect, list or template as a favorite. |
| `favorites.remove` | `bonzo.api.favorites.remove` | `write` | Take the favorite mark off. favorites.add puts it back. |
| `fields.createGroup` | `bonzo.api.fields.createGroup` | `destructive` | Create a group of custom fields. is_public shows it to others, roles says to whom. |
| `fields.createRule` | `bonzo.api.fields.createRule` | `destructive` | Make a field of prospects or loans required or read-only for the team. |
| `fields.deleteGroup` | `bonzo.api.fields.deleteGroup` | `destructive` | Delete a group of custom fields. |
| `fields.deleteRule` | `bonzo.api.fields.deleteRule` | `destructive` | Delete the rule of a field. |
| `fields.duplicateGroup` | `bonzo.api.fields.duplicateGroup` | `write` | Copy a group of custom fields. |
| `fields.getGroup` | `bonzo.api.fields.getGroup` | `read` | Get one group of custom fields. |
| `fields.listAll` | `bonzo.api.fields.listAll` | `read` | List the fields of a prospect that rules can be set for. |
| `fields.listDatasets` | `bonzo.api.fields.listDatasets` | `read` | List the sets of fields of a team. businessEntity is business_entity_id of a prospect. |
| `fields.listForBusiness` | `bonzo.api.fields.listForBusiness` | `read` | List the custom fields of a team. businessEntity is business_entity_id of a prospect. |
| `fields.listGroups` | `bonzo.api.fields.listGroups` | `read` | List the groups of custom fields. |
| `fields.listRules` | `bonzo.api.fields.listRules` | `read` | List which fields of prospects or loans are required or read-only. |
| `fields.moveGroup` | `bonzo.api.fields.moveGroup` | `write` | Change the place of a group of custom fields. |
| `fields.updateGroup` | `bonzo.api.fields.updateGroup` | `destructive` | Change a group of custom fields. is_public and roles decide who sees it. Send every value you want to keep, because Bonzo does not say what happens to those left out. |
| `fields.useGroupTemplate` | `bonzo.api.fields.useGroupTemplate` | `write` | Make a group of custom fields from a template. |
| `imports.getProgress` | `bonzo.api.imports.getProgress` | `read` | Get how far an import is, with its successes and failures. |
| `imports.list` | `bonzo.api.imports.list` | `read` | List the imports of prospects. |
| `imports.listFields` | `bonzo.api.imports.listFields` | `read` | List the columns of an import with its first rows. |
| `imports.retry` | `bonzo.api.imports.retry` | `destructive` | Run an import of prospects again. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves. |
| `leadWebhooks.create` | `bonzo.api.leadWebhooks.create` | `destructive` | Create a webhook that takes in leads from another system and files them in a campaign (sequence_id) or pipeline stage. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves. |
| `leadWebhooks.delete` | `bonzo.api.leadWebhooks.delete` | `destructive` | Delete a webhook that takes in leads. Leads sent to it no longer arrive. |
| `leadWebhooks.get` | `bonzo.api.leadWebhooks.get` | `read` | Get one webhook that takes in leads. |
| `leadWebhooks.getOrCreate` | `bonzo.api.leadWebhooks.getOrCreate` | `destructive` | Get the webhook that takes in leads for an integration, or create it when there is none. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves. |
| `leadWebhooks.list` | `bonzo.api.leadWebhooks.list` | `read` | List the webhooks that take in leads from other systems. |
| `leadWebhooks.update` | `bonzo.api.leadWebhooks.update` | `destructive` | Change a webhook that takes in leads. Send every value you want to keep, because Bonzo does not say what happens to those left out. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves. run_enrichment and run_scrubber have to be sent, so that an update never switches off the do-not-call check by itself. |
| `lists.delete` | `bonzo.api.lists.delete` | `destructive` | Delete a saved list. Bonzo does not say what happens to a broadcast that still uses it: check first. |
| `lists.list` | `bonzo.api.lists.list` | `read` | List saved lists. For type the reference gives numbers without names: read an existing record to see which one you need. |
| `lists.setPinned` | `bonzo.api.lists.setPinned` | `write` | Pin a saved list, or unpin it. |
| `messages.call` | `bonzo.api.messages.call` | `destructive` | Call the prospect with this phone number. |
| `messages.createProspectAndSend` | `bonzo.api.messages.createProspectAndSend` | `destructive` | Create a prospect, or change the one that matches, and text them the message at once. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves. |
| `messages.get` | `bonzo.api.messages.get` | `read` | Get one message. |
| `messages.log` | `bonzo.api.messages.log` | `write` | Add a message or call that happened outside Bonzo to the history of a prospect. A message logged as incoming may count as a reply of the prospect, which pauses their campaign. |
| `messages.sendEmail` | `bonzo.api.messages.sendEmail` | `destructive` | Send an email to a prospect. |
| `messages.sendSms` | `bonzo.api.messages.sendSms` | `destructive` | Send a text to a prospect, with a picture when attachment_url is given. |
| `messages.sendVoicemail` | `bonzo.api.messages.sendVoicemail` | `destructive` | Send a recorded voicemail to a prospect, at once or at send_at. |
| `messages.uploadSmsAttachment` | `bonzo.api.messages.uploadSmsAttachment` | `write` | Upload a file, up to 4 MB, for a text. The reply has its path. |
| `notifications.count` | `bonzo.api.notifications.count` | `read` | Count your unread notifications. |
| `notifications.delete` | `bonzo.api.notifications.delete` | `destructive` | Delete a notification. |
| `notifications.list` | `bonzo.api.notifications.list` | `read` | List your notifications, page by page. paginate is the number on a page. |
| `notifications.markAllRead` | `bonzo.api.notifications.markAllRead` | `write` | Mark all your notifications as read. |
| `notifications.markRead` | `bonzo.api.notifications.markRead` | `write` | Mark a notification as read. |
| `phoneNumbers.buy` | `bonzo.api.phoneNumbers.buy` | `destructive` | Buy a phone number. The account pays for it. |
| `phoneNumbers.list` | `bonzo.api.phoneNumbers.list` | `read` | List the phone numbers of the account. For type the reference gives numbers without names: read an existing record to see which one you need. |
| `phoneNumbers.listAvailable` | `bonzo.api.phoneNumbers.listAvailable` | `read` | List phone numbers that can be bought. |
| `phoneNumbers.transfer` | `bonzo.api.phoneNumbers.transfer` | `destructive` | Move a phone number from one person to another. Calls and texts to it then reach the other person. |
| `pipelines.deleteStageEvent` | `bonzo.api.pipelines.deleteStageEvent` | `destructive` | Delete an event from a pipeline stage. Prospects no longer get it. |
| `pipelines.get` | `bonzo.api.pipelines.get` | `read` | Get one pipeline with its stages. |
| `pipelines.list` | `bonzo.api.pipelines.list` | `read` | List pipelines with their stages. |
| `pipelines.listStageEvents` | `bonzo.api.pipelines.listStageEvents` | `read` | List what a pipeline stage sends or does by itself. |
| `pipelines.listStageProspects` | `bonzo.api.pipelines.listStageProspects` | `read` | List the prospects in a pipeline stage, page by page. |
| `pipelines.moveStageEvent` | `bonzo.api.pipelines.moveStageEvent` | `destructive` | Change the place of an event in a pipeline stage, and so the order in which prospects get its messages. |
| `pipelines.updateStageEvent` | `bonzo.api.pipelines.updateStageEvent` | `destructive` | Change what a pipeline stage sends or does by itself. Prospects in the stage get the new version. Send every value you want to keep, because Bonzo does not say what happens to those left out. The reference gives numbers without names: read an existing record to see which one you need. |
| `prospectNotes.create` | `bonzo.api.prospectNotes.create` | `write` | Add a note to a prospect. It is not sent to the agents of the deal: use prospectNotes.createAndSend for that. |
| `prospectNotes.createAndSend` | `bonzo.api.prospectNotes.createAndSend` | `destructive` | Add a note to a prospect and send it to the listing agent, the buyer agent or both. |
| `prospectNotes.delete` | `bonzo.api.prospectNotes.delete` | `destructive` | Delete a note. |
| `prospectNotes.list` | `bonzo.api.prospectNotes.list` | `read` | List the notes on a prospect. |
| `prospectNotes.update` | `bonzo.api.prospectNotes.update` | `destructive` | Replace the text of a note. A pin or a place in the conversation is lost unless you send it again. It is not sent to the agents of the deal. |
| `prospects.count` | `bonzo.api.prospects.count` | `read` | Count the prospects you can see. |
| `prospects.create` | `bonzo.api.prospects.create` | `destructive` | Create a prospect. Bonzo files it in a campaign. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves. |
| `prospects.createInCampaign` | `bonzo.api.prospects.createInCampaign` | `destructive` | Create a prospect in the campaign you name, which starts sending to them. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves. |
| `prospects.createInPipelineStage` | `bonzo.api.prospects.createInPipelineStage` | `destructive` | Create a prospect in a pipeline stage. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves. |
| `prospects.delete` | `bonzo.api.prospects.delete` | `destructive` | Delete a prospect. Bonzo does not say whether an opt-out survives when the same person is created again: check do-not-contact afterwards. |
| `prospects.enrich` | `bonzo.api.prospects.enrich` | `destructive` | Look up more details about a prospect and add them. This costs Bonzo tokens of the account, 15 for each prospect. |
| `prospects.get` | `bonzo.api.prospects.get` | `read` | Get one prospect with contact details, campaigns, pipeline stage, tags, opt-outs and custom fields. |
| `prospects.getCommunication` | `bonzo.api.prospects.getCommunication` | `read` | Get the messages, calls and activity of a prospect, page by page. |
| `prospects.getFieldGroup` | `bonzo.api.prospects.getFieldGroup` | `read` | Get the values of one field group for a prospect. |
| `prospects.linkIntegration` | `bonzo.api.prospects.linkIntegration` | `write` | Store the id that another system has for this prospect. |
| `prospects.list` | `bonzo.api.prospects.list` | `read` | List prospects, page by page. order is desc for the newest first, or asc. |
| `prospects.listFields` | `bonzo.api.prospects.listFields` | `read` | List the field groups that apply to a prospect. |
| `prospects.listMessages` | `bonzo.api.prospects.listMessages` | `read` | List the messages with a prospect, page by page. |
| `prospects.listSharedUsers` | `bonzo.api.prospects.listSharedUsers` | `read` | List the people a prospect is shared with. |
| `prospects.listTags` | `bonzo.api.prospects.listTags` | `read` | List the tags of prospects. |
| `prospects.moveToCampaign` | `bonzo.api.prospects.moveToCampaign` | `destructive` | Move a prospect to a campaign, which starts sending to them. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves. |
| `prospects.moveToPipelineStage` | `bonzo.api.prospects.moveToPipelineStage` | `destructive` | Move a prospect to a pipeline stage. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves. |
| `prospects.removeFromPipelineStage` | `bonzo.api.prospects.removeFromPipelineStage` | `destructive` | Take a prospect out of a pipeline stage. Putting them back runs the messages of that stage again. |
| `prospects.setDoNotCall` | `bonzo.api.prospects.setDoNotCall` | `destructive` | Turn do-not-contact on or off for a prospect. Turning it off lets Bonzo contact them again: do that only when they agreed. |
| `prospects.setStatus` | `bonzo.api.prospects.setStatus` | `destructive` | Set the campaign status of a prospect: active, responded or non-active. active lets the campaign go on sending. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves. |
| `prospects.update` | `bonzo.api.prospects.update` | `destructive` | Change the details of a prospect. Send every value you want to keep, because Bonzo does not say what happens to those left out. assigned_to gives the prospect to another person. Tags cannot be sent here: look at them afterwards. Bonzo does not say whether an opt-out survives a new phone number or email: check do-not-contact afterwards. |
| `prospectStatuses.create` | `bonzo.api.prospectStatuses.create` | `write` | Create a status for prospects, with sub-statuses if you like. |
| `prospectStatuses.createSubStatus` | `bonzo.api.prospectStatuses.createSubStatus` | `write` | Add a sub-status to a status. |
| `prospectStatuses.delete` | `bonzo.api.prospectStatuses.delete` | `destructive` | Delete a status for prospects. Bonzo does not say what happens to prospects that have it: check first. |
| `prospectStatuses.deleteSubStatus` | `bonzo.api.prospectStatuses.deleteSubStatus` | `destructive` | Delete a sub-status. |
| `prospectStatuses.list` | `bonzo.api.prospectStatuses.list` | `read` | List the statuses of prospects with their sub-statuses. |
| `prospectStatuses.update` | `bonzo.api.prospectStatuses.update` | `write` | Rename a status for prospects. Send every value you want to keep, because Bonzo does not say what happens to those left out. business_tag is one of them. |
| `prospectStatuses.updateSubStatus` | `bonzo.api.prospectStatuses.updateSubStatus` | `write` | Rename a sub-status. |
| `signatures.create` | `bonzo.api.signatures.create` | `write` | Create an email signature. is_primary makes it the one your emails use. |
| `signatures.delete` | `bonzo.api.signatures.delete` | `destructive` | Delete an email signature. |
| `signatures.get` | `bonzo.api.signatures.get` | `read` | Get one email signature. |
| `signatures.list` | `bonzo.api.signatures.list` | `read` | List your email signatures. |
| `signatures.update` | `bonzo.api.signatures.update` | `write` | Replace the content of an email signature. is_primary makes it the one your emails use. Send every value you want to keep, because Bonzo does not say what happens to those left out. name is one of them. |
| `tasks.addDisposition` | `bonzo.api.tasks.addDisposition` | `write` | Give a task an outcome. |
| `tasks.count` | `bonzo.api.tasks.count` | `read` | Count tasks, of one prospect or some people if you like. |
| `tasks.create` | `bonzo.api.tasks.create` | `write` | Create a task, for a prospect or on its own. remind_before and notification_channels set its reminders. |
| `tasks.delete` | `bonzo.api.tasks.delete` | `destructive` | Delete a task. |
| `tasks.get` | `bonzo.api.tasks.get` | `read` | Get one task. |
| `tasks.list` | `bonzo.api.tasks.list` | `read` | List tasks, of one prospect or some people if you like. |
| `tasks.listDispositions` | `bonzo.api.tasks.listDispositions` | `read` | List the outcomes a task can be given. |
| `tasks.removeDisposition` | `bonzo.api.tasks.removeDisposition` | `write` | Take an outcome off a task. tasks.addDisposition puts it back. |
| `tasks.setCompleted` | `bonzo.api.tasks.setCompleted` | `write` | Mark a task as done, or as open again with completed false. |
| `tasks.update` | `bonzo.api.tasks.update` | `destructive` | Change a task. type, title, date, time, frequency and length are always needed. Send every value you want to keep, because Bonzo does not say what happens to those left out. |
| `taskTemplates.create` | `bonzo.api.taskTemplates.create` | `write` | Create a task template. |
| `taskTemplates.delete` | `bonzo.api.taskTemplates.delete` | `destructive` | Delete a task template. |
| `taskTemplates.list` | `bonzo.api.taskTemplates.list` | `read` | List task templates. |
| `taskTemplates.update` | `bonzo.api.taskTemplates.update` | `destructive` | Change a task template. Send every value you want to keep, because Bonzo does not say what happens to those left out. |
| `team.createMember` | `bonzo.api.team.createMember` | `destructive` | Create a user in the team, who can then sign in. Bonzo emails them unless send_password_email is false. purchase_number also buys a phone number. |
| `team.deleteLogo` | `bonzo.api.team.deleteLogo` | `destructive` | Delete the logo of a company. |
| `team.deleteMember` | `bonzo.api.team.deleteMember` | `destructive` | Delete a user of the team. |
| `team.getSettings` | `bonzo.api.team.getSettings` | `read` | Get the settings of a company. |
| `team.listMembers` | `bonzo.api.team.listMembers` | `read` | List or search the people of the team. |
| `team.updateMember` | `bonzo.api.team.updateMember` | `destructive` | Change a user of the team. role, permissions and password change what they can do and how they sign in. Send every value you want to keep, because Bonzo does not say what happens to those left out. |
| `team.updateSettings` | `bonzo.api.team.updateSettings` | `destructive` | Change the settings of a company, among them the disclaimers in every email and text, who messages come from and call recording. Send every value you want to keep, because Bonzo does not say what happens to those left out. enable_email_unsubscribe_header decides whether emails carry the unsubscribe header. |
| `templates.addSmsAttachment` | `bonzo.api.templates.addSmsAttachment` | `destructive` | Add a file to a text template. Later texts made from it carry the file. |
| `templates.copyVoicemail` | `bonzo.api.templates.copyVoicemail` | `destructive` | Put the recording of one voicemail template in another. It takes the place of the recording there. |
| `templates.create` | `bonzo.api.templates.create` | `write` | Create a template that is not public. templates.update can share it. For target_type the reference gives numbers without names: read an existing record to see which one you need. |
| `templates.createFolder` | `bonzo.api.templates.createFolder` | `write` | Create a folder for templates. |
| `templates.delete` | `bonzo.api.templates.delete` | `destructive` | Delete a template. Bonzo does not say what happens to a campaign or pipeline stage that still uses it: check first. |
| `templates.deleteFolder` | `bonzo.api.templates.deleteFolder` | `destructive` | Delete a folder of templates. Bonzo does not say what happens to the templates in it. |
| `templates.list` | `bonzo.api.templates.list` | `read` | List message and task templates. For target_type and visibility the reference gives numbers without names: read an existing record to see which one you need. |
| `templates.listFolders` | `bonzo.api.templates.listFolders` | `read` | List the folders of templates. The reference gives numbers without names: read an existing record to see which one you need. |
| `templates.listMergeTags` | `bonzo.api.templates.listMergeTags` | `read` | List the merge tags that messages can use. |
| `templates.listVoicemails` | `bonzo.api.templates.listVoicemails` | `read` | List the voicemail templates. |
| `templates.removeSmsAttachment` | `bonzo.api.templates.removeSmsAttachment` | `destructive` | Remove a file from a text template. |
| `templates.removeVoicemailRecording` | `bonzo.api.templates.removeVoicemailRecording` | `destructive` | Remove the recording from a voicemail template. |
| `templates.renameFolder` | `bonzo.api.templates.renameFolder` | `write` | Rename a folder of templates. Send every value you want to keep, because Bonzo does not say what happens to those left out. user is one of them. |
| `templates.update` | `bonzo.api.templates.update` | `destructive` | Change a template. is_public shows it to others in Bonzo. Send every value you want to keep, because Bonzo does not say what happens to those left out. The reference gives numbers without names: read an existing record to see which one you need. |
| `verification.buyVetting` | `bonzo.api.verification.buyVetting` | `destructive` | Buy an extra check of a company by the phone carriers. The account pays for it. |
| `verification.listSubmissions` | `bonzo.api.verification.listSubmissions` | `read` | List what was sent to the phone carriers to verify a company. |
| `verification.submit` | `bonzo.api.verification.submit` | `destructive` | Send the details of a company to the phone carriers, so that its calls and texts are trusted. |
| `videos.createFolder` | `bonzo.api.videos.createFolder` | `write` | Create a folder for videos. |
| `videos.delete` | `bonzo.api.videos.delete` | `destructive` | Delete a video for good, or put it in the archive with archive true. |
| `videos.deleteFolder` | `bonzo.api.videos.deleteFolder` | `destructive` | Delete a folder of videos. Bonzo does not say what happens to the videos in it. |
| `videos.list` | `bonzo.api.videos.list` | `read` | List videos. |
| `videos.listFolders` | `bonzo.api.videos.listFolders` | `read` | List the folders of videos. |
| `videos.renameFolder` | `bonzo.api.videos.renameFolder` | `write` | Rename a folder of videos. |
| `videos.update` | `bonzo.api.videos.update` | `destructive` | Change a video. is_public and the share fields decide who can watch it. Send every value you want to keep, because Bonzo does not say what happens to those left out. |
| `voicemails.delete` | `bonzo.api.voicemails.delete` | `destructive` | Delete a recorded voicemail. Bonzo does not say what happens to a campaign or broadcast that still uses it: check first. |
| `voicemails.deleteBroadcast` | `bonzo.api.voicemails.deleteBroadcast` | `destructive` | Delete a voicemail made for a broadcast. Bonzo does not say what happens to a campaign or broadcast that still uses it: check first. |
| `voicemails.list` | `bonzo.api.voicemails.list` | `read` | List your recorded voicemails. |
| `voicemails.update` | `bonzo.api.voicemails.update` | `write` | Rename a recorded voicemail. Whether it is shown (is_visible) cannot be sent here: look at it afterwards. |
| `voicemails.updateBroadcast` | `bonzo.api.voicemails.updateBroadcast` | `write` | Rename a voicemail made for a broadcast. Whether it is shown (is_visible) cannot be sent here: look at it afterwards. |

## Auth

In Bonzo, open Settings, then Integrations, then API, and add a token. It does what you may do, within the scopes you pick.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bonzo

## License

Apache-2.0
