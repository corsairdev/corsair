# @corsair-dev/surveysparrow

Create SurveySparrow surveys, send them to contacts, read responses and scores, and handle tickets.

## Install

```bash
pnpm add @corsair-dev/surveysparrow
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `auditLogs.get` | `surveysparrow.api.auditLogs.get` | `read` | Get one audit log entry. |
| `auditLogs.list` | `surveysparrow.api.auditLogs.list` | `read` | List who changed what in the account. Filter by event or date. |
| `auditLogs.listSubscriptions` | `surveysparrow.api.auditLogs.listSubscriptions` | `read` | List the addresses that audit events are sent to. Header values are masked. |
| `auditLogs.subscribe` | `surveysparrow.api.auditLogs.subscribe` | `destructive` | Send audit events of the account to an address from now on. |
| `auditLogs.unsubscribe` | `surveysparrow.api.auditLogs.unsubscribe` | `destructive` | Stop sending an audit event to its address. |
| `channels.clone` | `surveysparrow.api.channels.clone` | `destructive` | Copy a channel with its settings. A copied schedule may send the survey. |
| `channels.create` | `surveysparrow.api.channels.create` | `destructive` | Share a survey. An email or SMS channel sends it to the contacts and lists you name, now or on the schedule you set. People who have reached the limit on how often one person is surveyed are left out, unless ignore_throttled_contacts is true. A link channel makes a public link. |
| `channels.createUniqueLinks` | `surveysparrow.api.channels.createUniqueLinks` | `write` | Make a personal survey link for each contact. Nothing is sent. New people are added as contacts. For links that expire, send a date in expires_at, or a number of days with expiry_type relative. |
| `channels.get` | `surveysparrow.api.channels.get` | `read` | Get one channel. |
| `channels.getSummary` | `surveysparrow.api.channels.getSummary` | `read` | Get how many people were sent, opened and answered a survey through one channel. |
| `channels.list` | `surveysparrow.api.channels.list` | `read` | List the channels a survey is shared through, such as email, SMS and links. For more, raise page while has_next_page is true. |
| `channels.remove` | `surveysparrow.api.channels.remove` | `destructive` | Delete a channel. |
| `channels.update` | `surveysparrow.api.channels.update` | `destructive` | Change a channel, send it to more contacts or change its schedule. For link, SMS, email and offline channels. Send the mode the channel has, because SurveySparrow takes a missing one as BLAST. Only a link or offline channel goes without. Send the schedule too if it is recurring. People who have reached the survey limit are left out, unless ignore_throttled_contacts is true. SurveySparrow doesn't say what happens to fields you leave out, so read the channel first and check it afterwards. |
| `contactLists.create` | `surveysparrow.api.contactLists.create` | `write` | Create a contact list. Add people with contacts.createMany. |
| `contactLists.get` | `surveysparrow.api.contactLists.get` | `read` | Get one contact list. Its contacts come from contacts.list with contact_list_id. |
| `contactLists.list` | `surveysparrow.api.contactLists.list` | `read` | List contact lists. |
| `contactLists.remove` | `surveysparrow.api.contactLists.remove` | `destructive` | Delete a contact list. |
| `contactLists.update` | `surveysparrow.api.contactLists.update` | `write` | Rename a contact list or change its description. |
| `contactProperties.create` | `surveysparrow.api.contactProperties.create` | `write` | Add a property to contacts. |
| `contactProperties.list` | `surveysparrow.api.contactProperties.list` | `read` | List the properties contacts can have. |
| `contactProperties.remove` | `surveysparrow.api.contactProperties.remove` | `destructive` | Delete a contact property. |
| `contactProperties.update` | `surveysparrow.api.contactProperties.update` | `write` | Change the label, description or group of a contact property. Its type stays the same. |
| `contacts.create` | `surveysparrow.api.contacts.create` | `write` | Create a contact. The account's automations may message the contact. |
| `contacts.createMany` | `surveysparrow.api.contacts.createMany` | `write` | Create several contacts at once and add them to lists. If a recurring share uses such a list, they can get its survey. Runs in the background: check contacts.getBatch with the returned token. If the reply has no token, the job still runs but can't be followed. The account's automations may message the contact. |
| `contacts.get` | `surveysparrow.api.contacts.get` | `read` | Get one contact. |
| `contacts.getBatch` | `surveysparrow.api.contacts.getBatch` | `read` | See how a batch of new contacts went. |
| `contacts.list` | `surveysparrow.api.contacts.list` | `read` | List contacts. Search all their properties, or filter by list, status or date. For more, raise page while has_next_page is true. |
| `contacts.listRecentlySurveyed` | `surveysparrow.api.contacts.listRecentlySurveyed` | `read` | Find out which people were sent a survey in the last days, before you send another one. |
| `contacts.remove` | `surveysparrow.api.contacts.remove` | `destructive` | Delete a contact. |
| `contacts.setSubscription` | `surveysparrow.api.contacts.setSubscription` | `destructive` | Unsubscribe a contact from emails, or subscribe them again. Only subscribe someone who agreed to it. |
| `contacts.update` | `surveysparrow.api.contacts.update` | `write` | Change the details of a contact. To unsubscribe or subscribe them, use contacts.setSubscription. SurveySparrow doesn't say what happens to fields you leave out, so read the contact first and check it afterwards. |
| `emailThemes.list` | `surveysparrow.api.emailThemes.list` | `read` | List email themes, to use in an email channel. |
| `employee360.getReport` | `surveysparrow.api.employee360.getReport` | `read` | Get the 360 report of one person. |
| `employee360.invite` | `surveysparrow.api.employee360.invite` | `destructive` | Invite a person, their evaluators and their approver to a 360 survey, now or on a schedule. Send invite_now true, or schedule with the time. |
| `employee360.listApprovers` | `surveysparrow.api.employee360.listApprovers` | `read` | List the approvers of a 360 survey. For more, raise page until you have as many records as count says. |
| `employee360.listEvaluators` | `surveysparrow.api.employee360.listEvaluators` | `read` | List who evaluates one person. For more, raise page until you have as many records as count says. |
| `employee360.listRelations` | `surveysparrow.api.employee360.listRelations` | `read` | List the relations of a 360 survey, such as Peer or Manager. |
| `employee360.listSubjects` | `surveysparrow.api.employee360.listSubjects` | `read` | List the people a 360 survey is about. For more, raise page until you have as many records as count says. |
| `employee360.updateEvaluators` | `surveysparrow.api.employee360.updateEvaluators` | `destructive` | Change the evaluators of one person in a 360 survey. New ones may be invited by email. People you leave out may lose their place, so send everyone who should stay. |
| `expressions.list` | `surveysparrow.api.expressions.list` | `read` | List the calculated expressions of a survey. For more, raise page while has_next_page is true. |
| `folders.create` | `surveysparrow.api.folders.create` | `write` | Create a private survey folder. Open it to others with folders.share. |
| `folders.get` | `surveysparrow.api.folders.get` | `read` | Get one survey folder. |
| `folders.list` | `surveysparrow.api.folders.list` | `read` | List survey folders. For more, raise page until one comes back empty. |
| `folders.remove` | `surveysparrow.api.folders.remove` | `destructive` | Delete a survey folder. Check what is in it first. |
| `folders.rename` | `surveysparrow.api.folders.rename` | `write` | Rename a survey folder. |
| `folders.share` | `surveysparrow.api.folders.share` | `destructive` | Set who can open a survey folder: everyone in the account, or only some teams and users. The lists you send replace the old ones. |
| `languages.create` | `surveysparrow.api.languages.create` | `write` | Add a custom language to the account. |
| `languages.list` | `surveysparrow.api.languages.list` | `read` | List the languages a survey can be translated to, with their codes. |
| `metrics.get` | `surveysparrow.api.metrics.get` | `read` | Get the NPS, CSAT or CES score of a survey, or of all such surveys if you name none. |
| `metrics.listResponses` | `surveysparrow.api.metrics.listResponses` | `read` | List the responses behind a score, such as the detractors of an NPS survey. For more, raise page until one comes back empty. |
| `questions.create` | `surveysparrow.api.questions.create` | `write` | Add a question to a survey. |
| `questions.list` | `surveysparrow.api.questions.list` | `read` | List the questions of a survey with their IDs and choices. For more, raise page while has_next_page is true. |
| `questions.remove` | `surveysparrow.api.questions.remove` | `destructive` | Delete a question from its survey. |
| `questions.update` | `surveysparrow.api.questions.update` | `write` | Change the text or settings of a question. People who answer the survey see it at once. SurveySparrow doesn't say what happens to fields you leave out, so read the question first and check it afterwards. |
| `reminders.create` | `surveysparrow.api.reminders.create` | `destructive` | Send a reminder to contacts who did not answer, or not finish, after the delay you set. For classic, CX and chat surveys sent by email or SMS. |
| `reminders.get` | `surveysparrow.api.reminders.get` | `read` | Get one reminder. |
| `reminders.list` | `surveysparrow.api.reminders.list` | `read` | List the reminders of an email or SMS channel. For more, raise page while has_next_page is true. |
| `reminders.remove` | `surveysparrow.api.reminders.remove` | `destructive` | Delete a reminder, so it is no longer sent. |
| `reports.getPublicLink` | `surveysparrow.api.reports.getPublicLink` | `destructive` | Get a public link to the results of a survey. Anyone with the link can see the responses. |
| `reports.getQuestion` | `surveysparrow.api.reports.getQuestion` | `read` | Get the results of one question. |
| `responses.addAnswers` | `surveysparrow.api.responses.addAnswers` | `write` | Add answers to an unfinished response. |
| `responses.complete` | `surveysparrow.api.responses.complete` | `destructive` | Finish a response. This can start the workflows of the survey, such as emails and webhooks. |
| `responses.create` | `surveysparrow.api.responses.create` | `write` | Store a finished response, for example from a phone call. No workflow of the survey starts. |
| `responses.get` | `surveysparrow.api.responses.get` | `read` | Get one response with its answers. |
| `responses.getBatch` | `surveysparrow.api.responses.getBatch` | `read` | See how an import of responses went. |
| `responses.importMany` | `surveysparrow.api.responses.importMany` | `write` | Import many responses at once. No workflow of the survey starts. Runs in the background: check responses.getBatch with the returned token. If the reply has no token, the job still runs but can't be followed. |
| `responses.list` | `surveysparrow.api.responses.list` | `read` | List the responses to a survey with their answers. Filter by contact, state or date. For more, raise page while has_next_page is true. |
| `responses.listProperties` | `surveysparrow.api.responses.listProperties` | `read` | List the properties a response can have. |
| `responses.remove` | `surveysparrow.api.responses.remove` | `destructive` | Delete a response. SurveySparrow doesn't explain delete_quota, so leave it out unless you know what it does to the quota of the survey. |
| `responses.start` | `surveysparrow.api.responses.start` | `write` | Start an unfinished response. The survey must allow partial submissions. Add answers with responses.addAnswers and end with responses.complete. |
| `responses.submit` | `surveysparrow.api.responses.submit` | `destructive` | Store a finished response and start the workflows of the survey, such as webhooks, survey rules, integrations and notifications. |
| `responses.update` | `surveysparrow.api.responses.update` | `destructive` | Change the answers of a stored response. SurveySparrow doesn't say what happens to answers you leave out, so they may be lost. Read the response first and send every answer. |
| `reviews.get` | `surveysparrow.api.reviews.get` | `read` | Get one review. |
| `reviews.getLocation` | `surveysparrow.api.reviews.getLocation` | `read` | Get one connected review page. |
| `reviews.getPlatform` | `surveysparrow.api.reviews.getPlatform` | `read` | Get one review site. |
| `reviews.list` | `surveysparrow.api.reviews.list` | `read` | List the reviews of one connected page. Filter by rating or date. For more, raise page while has_next_page is true. |
| `reviews.listLocations` | `surveysparrow.api.reviews.listLocations` | `read` | List the review pages connected to the account. reviews.list takes their IDs as app_platform_id. For more, raise page while has_next_page is true. |
| `reviews.listPlatforms` | `surveysparrow.api.reviews.listPlatforms` | `read` | List the review sites SurveySparrow supports. For more, raise page while has_next_page is true. |
| `roles.list` | `surveysparrow.api.roles.list` | `read` | List user roles with their IDs. For more, raise page while has_next_page is true. |
| `sections.create` | `surveysparrow.api.sections.create` | `write` | Add sections to a survey, with or without questions. |
| `sections.remove` | `surveysparrow.api.sections.remove` | `destructive` | Delete a section of a survey. |
| `sections.update` | `surveysparrow.api.sections.update` | `write` | Change the name, position or settings of a section. SurveySparrow doesn't say what happens to fields you leave out, so read the section first and check it afterwards. |
| `surveys.clone` | `surveysparrow.api.surveys.clone` | `write` | Copy a survey. Nothing is sent. |
| `surveys.create` | `surveysparrow.api.surveys.create` | `write` | Create an empty survey that everyone in the account can see. Add questions with questions.create, then send it with channels.create. |
| `surveys.get` | `surveysparrow.api.surveys.get` | `read` | Get one survey with its settings. |
| `surveys.list` | `surveysparrow.api.surveys.list` | `read` | List surveys. Filter by type, folder, archived or date. For more, raise page while has_next_page is true. |
| `surveys.update` | `surveysparrow.api.surveys.update` | `write` | Change the name, theme, welcome text or thank-you pages of a survey. People who open it see the change at once. The thank-you list you send replaces the old one. |
| `surveys.updateSettings` | `surveysparrow.api.surveys.updateSettings` | `destructive` | Change how a live survey works, such as response limits, the closing date or who can answer again, or archive it. |
| `targets.list` | `surveysparrow.api.targets.list` | `read` | List the SMS senders of the account. For more, raise page while has_next_page is true. |
| `teams.create` | `surveysparrow.api.teams.create` | `destructive` | Create a team and put users in it, which gives them what the team can open. |
| `teams.list` | `surveysparrow.api.teams.list` | `read` | List teams. For more, raise page while has_next_page is true. |
| `ticketFields.get` | `surveysparrow.api.ticketFields.get` | `read` | Get one ticket field. |
| `ticketFields.list` | `surveysparrow.api.ticketFields.list` | `read` | List ticket fields with their options, such as the numbers of each status and priority. For more, raise page while has_next_page is true. |
| `tickets.addNote` | `surveysparrow.api.tickets.addNote` | `write` | Add a private note to a ticket. The requester does not see it. An @email isn't accepted here, because it mentions a contact, who may be told. |
| `tickets.changeRequester` | `surveysparrow.api.tickets.changeRequester` | `destructive` | Move a ticket to another requester, who then gets its updates. |
| `tickets.create` | `surveysparrow.api.tickets.create` | `write` | Create a ticket. Name the requester by contact ID, email or phone. An @email in the description mentions that contact, who may be told. The account's automations may message the contact. |
| `tickets.createMany` | `surveysparrow.api.tickets.createMany` | `write` | Create several tickets at once. An @email in a description mentions that contact, who may be told. Runs in the background: check tickets.getBatch with the returned token. If the reply has no token, the job still runs but can't be followed. The account's automations may message the contact. |
| `tickets.get` | `surveysparrow.api.tickets.get` | `read` | Get one ticket. |
| `tickets.getBatch` | `surveysparrow.api.tickets.getBatch` | `read` | See how a batch of new tickets went. |
| `tickets.list` | `surveysparrow.api.tickets.list` | `read` | List tickets. Filter by requester, agent, team, priority, status or date. For more, raise page while has_next_page is true. |
| `tickets.listComments` | `surveysparrow.api.tickets.listComments` | `read` | List the comments of a ticket, private notes included. For more, raise page while has_next_page is true. |
| `tickets.remove` | `surveysparrow.api.tickets.remove` | `destructive` | Delete a ticket. |
| `tickets.reply` | `surveysparrow.api.tickets.reply` | `destructive` | Add a public comment to a ticket. The requester can see it and may get it by email. |
| `tickets.update` | `surveysparrow.api.tickets.update` | `write` | Change the priority, status, agent, team, links or custom fields of a ticket. The child tickets you send replace the old ones, and an empty list removes them all. SurveySparrow doesn't say what happens to fields you leave out, so read the ticket first and check it afterwards. The account's automations may message the contact. |
| `ticketTemplates.list` | `surveysparrow.api.ticketTemplates.list` | `read` | List ticket templates. For more, raise page while has_next_page is true. |
| `translations.create` | `surveysparrow.api.translations.create` | `write` | Add languages to a survey, with or without Google Translate. |
| `translations.export` | `surveysparrow.api.translations.export` | `read` | Get an Excel file with the texts of a survey in one language. The download link works for 60 seconds. |
| `translations.remove` | `surveysparrow.api.translations.remove` | `destructive` | Delete a language of a survey with all its translated texts. |
| `translations.update` | `surveysparrow.api.translations.update` | `destructive` | Replace all texts of a language with those of an Excel file from translations.export, or let Google Translate fill it. People who open the survey see the new texts at once. |
| `users.changeRole` | `surveysparrow.api.users.changeRole` | `destructive` | Give a user another role. The role decides what they can see and do. |
| `users.create` | `surveysparrow.api.users.create` | `destructive` | Give someone access to the account, with the role you choose. They may get an invitation by email. |
| `users.get` | `surveysparrow.api.users.get` | `read` | Get one user. |
| `users.list` | `surveysparrow.api.users.list` | `read` | List the users of the account. For more, raise page while has_next_page is true. |
| `users.remove` | `surveysparrow.api.users.remove` | `destructive` | Remove a user from the account. |
| `users.rename` | `surveysparrow.api.users.rename` | `write` | Change the name of a user. |
| `variables.create` | `surveysparrow.api.variables.create` | `write` | Add a custom variable to a survey. |
| `variables.createMany` | `surveysparrow.api.variables.createMany` | `write` | Add several custom variables to a survey. |
| `variables.list` | `surveysparrow.api.variables.list` | `read` | List the custom variables of a survey. For more, raise page while has_next_page is true. |
| `variables.remove` | `surveysparrow.api.variables.remove` | `destructive` | Delete a custom variable of a survey. |
| `webhooks.create` | `surveysparrow.api.webhooks.create` | `destructive` | Send the responses of a survey to an address from now on. They are not signed, so put a secret in a header that only you know. |
| `webhooks.list` | `surveysparrow.api.webhooks.list` | `read` | List webhooks. Header values are masked, and of the address only the host is shown. For more, raise page while has_next_page is true. |
| `webhooks.remove` | `surveysparrow.api.webhooks.remove` | `destructive` | Delete a webhook. |
| `webhooks.update` | `surveysparrow.api.webhooks.update` | `destructive` | Change the address, headers or body of a webhook. |

## Auth

In SurveySparrow, open Settings → Apps & Integrations, create a private app, choose its scopes and copy the access token. It is shown once. Accounts outside the US also set `region`: eu, uk, ap, sydney, me or ca.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/surveysparrow

## License

Apache-2.0
