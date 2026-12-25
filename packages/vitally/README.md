# @corsair-dev/vitally

Work with customer success data in Vitally: accounts, users, tasks, notes, projects, meetings, NPS and custom objects.

## Install

```bash
pnpm add @corsair-dev/vitally
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.create` | `vitally.api.accounts.create` | `write` | Add an account. If the externalId exists, Vitally may change that record instead. Upper and lower case count as the same, so look for it with accounts.get first. The workspace's playbooks can react, for example with an email. |
| `accounts.get` | `vitally.api.accounts.get` | `read` | Get one account. |
| `accounts.getHealthScores` | `vitally.api.accounts.getHealthScores` | `read` | Get what the health score of an account is made of. |
| `accounts.list` | `vitally.api.accounts.list` | `read` | List accounts, newest change first. Churned ones are left out unless you ask for them. |
| `accounts.listByOrganization` | `vitally.api.accounts.listByOrganization` | `read` | List the accounts of one organization. |
| `accounts.remove` | `vitally.api.accounts.remove` | `destructive` | Delete an account for good, with the notes, tasks, meetings and conversations that belong only to it. |
| `accounts.update` | `vitally.api.accounts.update` | `write` | Change the name, traits or organization of an account. Money and renewal dates are traits too. The workspace's playbooks can react, for example with an email. |
| `admins.get` | `vitally.api.admins.get` | `read` | Get one team member. |
| `admins.list` | `vitally.api.admins.list` | `read` | List your team members, which Vitally calls admins. |
| `admins.search` | `vitally.api.admins.search` | `read` | Find a team member by email. |
| `conversations.create` | `vitally.api.conversations.create` | `write` | Save a conversation that took place somewhere else. It sends nothing to anyone. If the externalId exists, Vitally may change that conversation instead. Upper and lower case count as the same. |
| `conversations.get` | `vitally.api.conversations.get` | `read` | Get one conversation with its messages. |
| `conversations.list` | `vitally.api.conversations.list` | `read` | List conversations, without their messages, newest change first. |
| `conversations.listByAccount` | `vitally.api.conversations.listByAccount` | `read` | List the conversations of one account, without their messages. |
| `conversations.listByOrganization` | `vitally.api.conversations.listByOrganization` | `read` | List the conversations of one organization, without their messages. |
| `conversations.remove` | `vitally.api.conversations.remove` | `destructive` | Delete a conversation with all its messages. |
| `conversations.update` | `vitally.api.conversations.update` | `write` | Change a saved conversation or add messages to it. A message with an externalId that is there is changed. It sends nothing. |
| `customFields.list` | `vitally.api.customFields.list` | `read` | List the traits of one kind of record. path is the name to use in traits. |
| `customObjectRecords.archive` | `vitally.api.customObjectRecords.archive` | `destructive` | Archive a record of a custom object. customObjectRecords.unarchive brings it back. |
| `customObjectRecords.create` | `vitally.api.customObjectRecords.create` | `write` | Add a record of a custom object for an account, an organization or both. If the externalId exists, Vitally may change that record instead. Upper and lower case count as the same. |
| `customObjectRecords.linkAccount` | `vitally.api.customObjectRecords.linkAccount` | `write` | Link a record of a custom object to an account. created is false when it was linked already. |
| `customObjectRecords.linkOrganization` | `vitally.api.customObjectRecords.linkOrganization` | `write` | Link a record of a custom object to an organization. created is false when it was linked already. |
| `customObjectRecords.list` | `vitally.api.customObjectRecords.list` | `read` | List the records of a custom object. |
| `customObjectRecords.listByAccount` | `vitally.api.customObjectRecords.listByAccount` | `read` | List the records of a custom object for one account. |
| `customObjectRecords.listByOrganization` | `vitally.api.customObjectRecords.listByOrganization` | `read` | List the records of a custom object for one organization. |
| `customObjectRecords.search` | `vitally.api.customObjectRecords.search` | `read` | Find records of a custom object by ID, account, organization or the value of one field. |
| `customObjectRecords.unarchive` | `vitally.api.customObjectRecords.unarchive` | `write` | Bring back an archived record of a custom object. |
| `customObjectRecords.unlinkAccount` | `vitally.api.customObjectRecords.unlinkAccount` | `destructive` | Remove the link between a record of a custom object and an account. |
| `customObjectRecords.unlinkOrganization` | `vitally.api.customObjectRecords.unlinkOrganization` | `destructive` | Remove the link between a record of a custom object and an organization. |
| `customObjectRecords.update` | `vitally.api.customObjectRecords.update` | `write` | Change a record of a custom object. |
| `customObjects.create` | `vitally.api.customObjects.create` | `write` | Make a custom object, which is a new kind of record. |
| `customObjects.get` | `vitally.api.customObjects.get` | `read` | Get one custom object with its fields. |
| `customObjects.list` | `vitally.api.customObjects.list` | `read` | List custom objects, which are your own kinds of records. |
| `customObjects.update` | `vitally.api.customObjects.update` | `destructive` | Change a custom object for the whole workspace. customFields may replace the fields that are there, so send all of them. |
| `meetings.addParticipant` | `vitally.api.meetings.addParticipant` | `write` | Add a participant to a meeting. It invites nobody. |
| `meetings.find` | `vitally.api.meetings.find` | `read` | Find a meeting by calendar event, recording, time or people. Each match says how sure it is. |
| `meetings.get` | `vitally.api.meetings.get` | `read` | Get one meeting, also when it is archived. |
| `meetings.list` | `vitally.api.meetings.list` | `read` | List meetings, newest change first. |
| `meetings.listByAccount` | `vitally.api.meetings.listByAccount` | `read` | List the meetings of one account. |
| `meetings.listByOrganization` | `vitally.api.meetings.listByOrganization` | `read` | List the meetings of one organization. |
| `meetings.remove` | `vitally.api.meetings.remove` | `destructive` | Archive a meeting. This API can't bring it back. |
| `meetings.removeParticipant` | `vitally.api.meetings.removeParticipant` | `destructive` | Take a participant off a meeting. |
| `meetings.save` | `vitally.api.meetings.save` | `destructive` | Add a meeting that took place or will. It invites nobody. If the externalId exists, that meeting is changed instead. |
| `meetings.update` | `vitally.api.meetings.update` | `write` | Change a meeting that is not archived. |
| `messages.create` | `vitally.api.messages.create` | `write` | Save a message in a conversation. It is not sent. If the externalId exists, Vitally may change that message instead. Upper and lower case count as the same. |
| `messages.get` | `vitally.api.messages.get` | `read` | Get one message of a conversation. |
| `messages.remove` | `vitally.api.messages.remove` | `destructive` | Delete a message. |
| `notes.create` | `vitally.api.notes.create` | `write` | Add a note to an account or organization. Your team sees it. |
| `notes.get` | `vitally.api.notes.get` | `read` | Get one note. |
| `notes.list` | `vitally.api.notes.list` | `read` | List notes, newest change first. |
| `notes.listByAccount` | `vitally.api.notes.listByAccount` | `read` | List the notes of one account. |
| `notes.listByOrganization` | `vitally.api.notes.listByOrganization` | `read` | List the notes of one organization. |
| `notes.listCategories` | `vitally.api.notes.listCategories` | `read` | List note categories. |
| `notes.remove` | `vitally.api.notes.remove` | `destructive` | Archive a note. This API can't bring it back. |
| `notes.save` | `vitally.api.notes.save` | `destructive` | Add a note under your own externalId. If a note with that ID exists, Vitally may change it. |
| `notes.update` | `vitally.api.notes.update` | `destructive` | Change a note. tags replaces all its tags, so read the note first and send every tag it should keep. |
| `npsResponses.create` | `vitally.api.npsResponses.create` | `write` | Record an NPS answer that a user gave. It changes your NPS score. |
| `npsResponses.get` | `vitally.api.npsResponses.get` | `read` | Get one NPS answer. |
| `npsResponses.list` | `vitally.api.npsResponses.list` | `read` | List NPS answers, newest change first. |
| `npsResponses.listByAccount` | `vitally.api.npsResponses.listByAccount` | `read` | List the NPS answers from one account. |
| `npsResponses.listByOrganization` | `vitally.api.npsResponses.listByOrganization` | `read` | List the NPS answers from one organization. |
| `npsResponses.remove` | `vitally.api.npsResponses.remove` | `destructive` | Delete an NPS answer. |
| `npsResponses.save` | `vitally.api.npsResponses.save` | `destructive` | Record an NPS answer under your own externalId. If one with that ID exists, it is changed. |
| `npsResponses.update` | `vitally.api.npsResponses.update` | `destructive` | Change an NPS answer. It changes your NPS score. |
| `organizations.create` | `vitally.api.organizations.create` | `write` | Add an organization. If the externalId exists, Vitally may change that record instead. Upper and lower case count as the same, so look for it with organizations.get first. The workspace's playbooks can react, for example with an email. |
| `organizations.get` | `vitally.api.organizations.get` | `read` | Get one organization. |
| `organizations.list` | `vitally.api.organizations.list` | `read` | List organizations, newest change first. |
| `organizations.remove` | `vitally.api.organizations.remove` | `destructive` | Delete an organization for good, with the notes, tasks, meetings and conversations that belong only to it. |
| `organizations.update` | `vitally.api.organizations.update` | `write` | Change the name or traits of an organization. The workspace's playbooks can react, for example with an email. |
| `projects.create` | `vitally.api.projects.create` | `write` | Start a project from a template. What you leave out comes from the template. The template can add tasks and assign people. |
| `projects.get` | `vitally.api.projects.get` | `read` | Get one project. |
| `projects.linkTask` | `vitally.api.projects.linkTask` | `write` | Put a task in a project, or move it to another milestone of it. created is false when it was there already. |
| `projects.list` | `vitally.api.projects.list` | `read` | List projects, newest change first. |
| `projects.listByAccount` | `vitally.api.projects.listByAccount` | `read` | List the projects of one account. |
| `projects.listByOrganization` | `vitally.api.projects.listByOrganization` | `read` | List the projects of one organization. |
| `projects.listCategories` | `vitally.api.projects.listCategories` | `read` | List project categories. |
| `projects.listTemplates` | `vitally.api.projects.listTemplates` | `read` | List project templates. |
| `projects.moveFromAccount` | `vitally.api.projects.moveFromAccount` | `destructive` | Move a project and its tasks from an account to another account or an organization. |
| `projects.moveFromOrganization` | `vitally.api.projects.moveFromOrganization` | `destructive` | Move a project and its tasks from an organization to another organization or an account. |
| `projects.remove` | `vitally.api.projects.remove` | `destructive` | Archive a project. This API can't bring it back. |
| `projects.unlinkTask` | `vitally.api.projects.unlinkTask` | `destructive` | Take a task out of a project. The task stays. |
| `projects.update` | `vitally.api.projects.update` | `write` | Change a project. The workspace's playbooks can react, for example with an email. |
| `surveys.getQuestion` | `vitally.api.surveys.getQuestion` | `read` | Get one question of a custom survey. Answers to choice questions hold the ID of an option listed here. |
| `surveys.getResponse` | `vitally.api.surveys.getResponse` | `read` | Get one answer to a custom survey. |
| `surveys.listResponses` | `vitally.api.surveys.listResponses` | `read` | List the answers to a custom survey. The survey ID is in its address in Vitally, under Settings, Surveys. |
| `tasks.create` | `vitally.api.tasks.create` | `write` | Add a task for an account or organization. The person you assign may get a message. |
| `tasks.get` | `vitally.api.tasks.get` | `read` | Get one task. |
| `tasks.list` | `vitally.api.tasks.list` | `read` | List tasks, newest change first. |
| `tasks.listByAccount` | `vitally.api.tasks.listByAccount` | `read` | List the tasks of one account. |
| `tasks.listByOrganization` | `vitally.api.tasks.listByOrganization` | `read` | List the tasks of one organization. |
| `tasks.listCategories` | `vitally.api.tasks.listCategories` | `read` | List task categories. |
| `tasks.remove` | `vitally.api.tasks.remove` | `destructive` | Archive a task. This API can't bring it back. |
| `tasks.save` | `vitally.api.tasks.save` | `destructive` | Add a task under your own externalId, from a template or with a text for the customer. If a task with that ID exists, it is changed. A template can make the task visible to the customer. |
| `tasks.setCustomerText` | `vitally.api.tasks.setCustomerText` | `destructive` | Set the text of a task that the customer can read. |
| `tasks.update` | `vitally.api.tasks.update` | `write` | Change a task or complete it with completedAt. For the text the customer reads, use tasks.setCustomerText. Send every tag, because a list may replace the ones that are there. |
| `transcripts.get` | `vitally.api.transcripts.get` | `read` | Get one transcript by its own ID. |
| `transcripts.getByMeeting` | `vitally.api.transcripts.getByMeeting` | `read` | Get the transcript of a meeting. |
| `transcripts.list` | `vitally.api.transcripts.list` | `read` | List meeting transcripts, newest change first. |
| `transcripts.setByMeeting` | `vitally.api.transcripts.setByMeeting` | `destructive` | Set the transcript of a meeting. It replaces the one that is there. |
| `transcripts.upload` | `vitally.api.transcripts.upload` | `destructive` | Find a meeting and save its transcript, in place of the one this API saved before. It fails with 409 when several meetings fit. Then use meetings.find and send meetingId. |
| `users.create` | `vitally.api.users.create` | `write` | Add a user of a customer. If the externalId exists, Vitally may change that user instead. Upper and lower case count as the same, so look for them with users.search first. The workspace's playbooks can react, for example with an email. |
| `users.get` | `vitally.api.users.get` | `read` | Get one user. |
| `users.list` | `vitally.api.users.list` | `read` | List the users of your customers, newest change first. Users without a tracked account or organization are left out. |
| `users.listByAccount` | `vitally.api.users.listByAccount` | `read` | List the users of one account. |
| `users.listByOrganization` | `vitally.api.users.listByOrganization` | `read` | List the users of one organization. |
| `users.remove` | `vitally.api.users.remove` | `destructive` | Delete a user now, or on a later day with deleteOn. |
| `users.search` | `vitally.api.users.search` | `read` | Find users by one of externalId, email or email domain. |
| `users.searchByAccount` | `vitally.api.users.searchByAccount` | `read` | Find users of one account by email or externalId. |
| `users.setEmailStatus` | `vitally.api.users.setEmailStatus` | `destructive` | Set whether a user gets email from Vitally. Turn it back on only if the person asked for it. |
| `users.update` | `vitally.api.users.update` | `write` | Change a user, or add them to more accounts or organizations. This API can't take them out of one. For whether they get email, use users.setEmailStatus. The workspace's playbooks can react, for example with an email. |

## Auth

In Vitally, open Settings, then Integrations, then Vitally REST API, turn it on and copy the secret token of a key. The workspace address is where you sign in, such as acme.vitally.io. For the EU data center it ends in vitally-eu.io.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/vitally

## License

Apache-2.0
