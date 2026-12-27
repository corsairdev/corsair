# @corsair-dev/daylite

CRM and projects in Daylite: people, companies, opportunities, projects, appointments, tasks, notes, emails, files and forms.

## Install

```bash
pnpm add @corsair-dev/daylite
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `daylite.api.account.get` | `read` | Read which user and account this connection belongs to, and what it may do. |
| `appointments.changeInvitations` | `daylite.api.appointments.changeInvitations` | `destructive` | Invite people to an appointment, or take them off it. Users who are invited are notified. Guests from outside may not hear of it: Daylite only says that users are notified. Check in Daylite, or tell them. |
| `appointments.create` | `daylite.api.appointments.create` | `write` | Put an appointment in the calendar. Nobody is invited: use appointments.changeInvitations for that. Give utc_start and utc_end, or local_start and local_end with a timezone. Categories and keywords that are not there yet are made. The reply is the address of the new record. |
| `appointments.delete` | `daylite.api.appointments.delete` | `destructive` | Move an appointment to the trash. Called again on one that is in the trash, it deletes it for good. Guests from outside may not hear of the cancellation: Daylite only says that users are notified. Check in Daylite, or tell them. |
| `appointments.get` | `daylite.api.appointments.get` | `read` | Read one appointment. Daylite leaves empty fields out. |
| `appointments.list` | `daylite.api.appointments.list` | `read` | List all appointments with their address and name. In a big database appointments.search is faster. |
| `appointments.search` | `daylite.api.appointments.search` | `read` | Find appointments by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `appointments.update` | `daylite.api.appointments.update` | `write` | Change an appointment. Fields you leave out stay. Lists take add and remove. The people who are invited are not changed. Guests from outside may not hear of a new time or place: Daylite only says that users are notified. Check in Daylite, or tell them. |
| `categories.delete` | `daylite.api.categories.delete` | `destructive` | Delete a category for good. Records that had it are left without one. |
| `categories.get` | `daylite.api.categories.get` | `read` | Read one of the categories. |
| `categories.list` | `daylite.api.categories.list` | `read` | List the categories of a type of record. |
| `companies.create` | `daylite.api.companies.create` | `write` | Create a company. Categories, keywords and labels that are not there yet are made. The reply is the address of the new record. |
| `companies.delete` | `daylite.api.companies.delete` | `destructive` | Move a company to the trash. Called again on one that is in the trash, it deletes it for good. |
| `companies.get` | `daylite.api.companies.get` | `read` | Read one company. Daylite leaves empty fields out. |
| `companies.list` | `daylite.api.companies.list` | `read` | List all companies with their address and name. In a big database companies.search is faster. |
| `companies.search` | `daylite.api.companies.search` | `read` | Find companies by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `companies.update` | `daylite.api.companies.update` | `write` | Change a company. Fields you leave out stay. Lists take add and remove. |
| `companyTypes.list` | `daylite.api.companyTypes.list` | `read` | List the types a company can have. |
| `contacts.create` | `daylite.api.contacts.create` | `write` | Create a contact. Categories, keywords and labels that are not there yet are made. The reply is the address of the new record. |
| `contacts.delete` | `daylite.api.contacts.delete` | `destructive` | Move a contact to the trash. Called again on one that is in the trash, it deletes it for good. |
| `contacts.get` | `daylite.api.contacts.get` | `read` | Read one contact. Daylite leaves empty fields out. |
| `contacts.list` | `daylite.api.contacts.list` | `read` | List all contacts with their address and name. In a big database contacts.search is faster. |
| `contacts.search` | `daylite.api.contacts.search` | `read` | Find contacts by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `contacts.update` | `daylite.api.contacts.update` | `write` | Change a contact. Fields you leave out stay. Lists take add and remove. |
| `emails.create` | `daylite.api.emails.create` | `write` | File an email that was sent or received elsewhere. Nothing is sent. Add its text with emails.setBody. Daylite does not notice when the same email is filed twice. Categories and keywords that are not there yet are made. The reply is the address of the new record. |
| `emails.delete` | `daylite.api.emails.delete` | `destructive` | Move an email to the trash. Called again on one that is in the trash, it deletes it for good. |
| `emails.get` | `daylite.api.emails.get` | `read` | Read one email. Daylite leaves empty fields out. |
| `emails.getBody` | `daylite.api.emails.getBody` | `read` | Read the text of an email, as HTML. |
| `emails.getTotals` | `daylite.api.emails.getTotals` | `read` | Read how many emails there are and how big their texts are together, in bytes. |
| `emails.list` | `daylite.api.emails.list` | `read` | List all emails with their address and name. In a big database emails.search is faster. |
| `emails.search` | `daylite.api.emails.search` | `read` | Find emails by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `emails.searchBodies` | `daylite.api.emails.searchBodies` | `read` | Find emails by words in their text. Similar spellings match too. The best 25 come back, without those in the trash. Texts count as English unless you name the languages. |
| `emails.setBody` | `daylite.api.emails.setBody` | `write` | Add the text to an email that was filed with emails.create. This works once: a different text is refused later. |
| `emails.update` | `daylite.api.emails.update` | `write` | Change an email. Fields you leave out stay. Lists take add and remove. Subject and people of an email can only be changed when Daylite is set to allow it. |
| `extraFields.list` | `daylite.api.extraFields.list` | `read` | List the extra fields of a type of record with the names people gave them. |
| `extraFields.rename` | `daylite.api.extraFields.rename` | `write` | Rename extra fields for everyone in the account. What is saved in them stays. |
| `files.delete` | `daylite.api.files.delete` | `destructive` | Move a file to the trash. Called again on one that is in the trash, it deletes it for good. |
| `files.download` | `daylite.api.files.download` | `read` | Download the content of a file. |
| `files.get` | `daylite.api.files.get` | `read` | Read one file. Daylite leaves empty fields out. |
| `files.list` | `daylite.api.files.list` | `read` | List all files with their address and name. In a big database files.search is faster. |
| `files.search` | `daylite.api.files.search` | `read` | Find files by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `files.update` | `daylite.api.files.update` | `write` | Change the name, the note or the links of a file. Its content cannot be changed: upload a new file for that. |
| `files.upload` | `daylite.api.files.upload` | `write` | Upload a file of up to 50 MB and link it to records. The reply is the address of the file. |
| `formDefinitions.create` | `daylite.api.formDefinitions.create` | `write` | Create a form definition with its fields, 64 at most. |
| `formDefinitions.delete` | `daylite.api.formDefinitions.delete` | `destructive` | Move a form definition to the trash. Called again on one that is in the trash, it deletes it for good. |
| `formDefinitions.get` | `daylite.api.formDefinitions.get` | `read` | Read one of the form definitions, which forms are based on. |
| `formDefinitions.list` | `daylite.api.formDefinitions.list` | `read` | List the form definitions, which forms are based on. |
| `formDefinitions.removeFields` | `daylite.api.formDefinitions.removeFields` | `destructive` | Take fields out of a form definition that everyone uses. Daylite does not say what happens to the answers that forms already hold in them, so read those forms with forms.search first. |
| `formDefinitions.update` | `daylite.api.formDefinitions.update` | `write` | Change a form definition for everyone, or add fields to it. A field whose name is there already is skipped. A list of entities replaces the one that is there. formDefinitions.removeFields takes fields out. |
| `forms.create` | `daylite.api.forms.create` | `write` | Fill in a form, based on a form definition. Keywords that are not there yet are made. The reply is the address of the new record. |
| `forms.delete` | `daylite.api.forms.delete` | `destructive` | Move a form to the trash. Called again on one that is in the trash, it deletes it for good. |
| `forms.get` | `daylite.api.forms.get` | `read` | Read one form. Daylite leaves empty fields out. |
| `forms.list` | `daylite.api.forms.list` | `read` | List all forms with their address and name. In a big database forms.search is faster. |
| `forms.search` | `daylite.api.forms.search` | `read` | Find forms by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `forms.update` | `daylite.api.forms.update` | `write` | Change a form. Fields you leave out stay. Lists take add and remove. |
| `groups.changeSubgroups` | `daylite.api.groups.changeSubgroups` | `write` | Put groups under a group, or take them out. 32 at most, 5 levels deep. |
| `groups.create` | `daylite.api.groups.create` | `write` | Create a group. Categories and keywords that are not there yet are made. The reply is the address of the new record. |
| `groups.delete` | `daylite.api.groups.delete` | `destructive` | Move a group to the trash. Called again on one that is in the trash, it deletes it for good, with its subgroups. |
| `groups.get` | `daylite.api.groups.get` | `read` | Read one group. Daylite leaves empty fields out. |
| `groups.list` | `daylite.api.groups.list` | `read` | List all groups with their address and name. In a big database groups.search is faster. |
| `groups.search` | `daylite.api.groups.search` | `read` | Find groups by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `groups.update` | `daylite.api.groups.update` | `write` | Change a group. Fields you leave out stay. Lists take add and remove. |
| `images.delete` | `daylite.api.images.delete` | `destructive` | Delete the picture of a contact or company for good. |
| `images.get` | `daylite.api.images.get` | `read` | Download the picture of a contact or company as a JPEG. |
| `images.set` | `daylite.api.images.set` | `destructive` | Set the picture of a contact or company, from a JPEG or PNG. It replaces the one that is there. |
| `industries.list` | `daylite.api.industries.list` | `read` | List the industries a company can have. |
| `keywords.delete` | `daylite.api.keywords.delete` | `destructive` | Delete a keyword for good. It is taken off every record. |
| `keywords.get` | `daylite.api.keywords.get` | `read` | Read one of the keywords. |
| `keywords.list` | `daylite.api.keywords.list` | `read` | List the keywords of a type of record. |
| `labels.list` | `daylite.api.labels.list` | `read` | List the labels for emails, phone numbers, addresses and the like. |
| `notes.create` | `daylite.api.notes.create` | `write` | Create a note. Categories and keywords that are not there yet are made. The reply is the address of the new record. |
| `notes.delete` | `daylite.api.notes.delete` | `destructive` | Move a note to the trash. Called again on one that is in the trash, it deletes it for good. |
| `notes.get` | `daylite.api.notes.get` | `read` | Read one note. Daylite leaves empty fields out. |
| `notes.list` | `daylite.api.notes.list` | `read` | List all notes with their address and name. In a big database notes.search is faster. |
| `notes.search` | `daylite.api.notes.search` | `read` | Find notes by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `notes.update` | `daylite.api.notes.update` | `write` | Change a note. Fields you leave out stay. Lists take add and remove. |
| `opportunities.create` | `daylite.api.opportunities.create` | `write` | Create an opportunity. Categories and keywords that are not there yet are made. The reply is the address of the new record. |
| `opportunities.delete` | `daylite.api.opportunities.delete` | `destructive` | Move an opportunity to the trash. Called again on one that is in the trash, it deletes it for good. |
| `opportunities.get` | `daylite.api.opportunities.get` | `read` | Read one opportunity. Daylite leaves empty fields out. |
| `opportunities.list` | `daylite.api.opportunities.list` | `read` | List all opportunities with their address and name. In a big database opportunities.search is faster. |
| `opportunities.search` | `daylite.api.opportunities.search` | `read` | Find opportunities by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `opportunities.update` | `daylite.api.opportunities.update` | `write` | Change an opportunity. Fields you leave out stay. Lists take add and remove. |
| `opportunityTypes.list` | `daylite.api.opportunityTypes.list` | `read` | List the types an opportunity can have. |
| `pipelines.get` | `daylite.api.pipelines.get` | `read` | Read one of the pipelines with their stages. |
| `pipelines.list` | `daylite.api.pipelines.list` | `read` | List the pipelines with their stages. |
| `pipelineStages.get` | `daylite.api.pipelineStages.get` | `read` | Read one of the stages of the pipelines. |
| `pipelineStages.list` | `daylite.api.pipelineStages.list` | `read` | List the stages of the pipelines. |
| `projects.create` | `daylite.api.projects.create` | `write` | Create a project. Categories and keywords that are not there yet are made. The reply is the address of the new record. |
| `projects.delete` | `daylite.api.projects.delete` | `destructive` | Move a project to the trash. Called again on one that is in the trash, it deletes it for good. |
| `projects.get` | `daylite.api.projects.get` | `read` | Read one project. Daylite leaves empty fields out. |
| `projects.list` | `daylite.api.projects.list` | `read` | List all projects with their address and name. In a big database projects.search is faster. |
| `projects.search` | `daylite.api.projects.search` | `read` | Find projects by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `projects.update` | `daylite.api.projects.update` | `write` | Change a project. Fields you leave out stay. Lists take add and remove. |
| `records.count` | `daylite.api.records.count` | `read` | Count the records that match a filter, without those in the trash. The filter is the same as for the search of that type. An empty one counts all. |
| `records.listEmails` | `daylite.api.records.listEmails` | `read` | List the emails that are linked to a record. next has the start of the next page. |
| `records.setOwner` | `daylite.api.records.setOwner` | `destructive` | Give a record to another user. The owner may change its rights and is told about changes. |
| `regions.list` | `daylite.api.regions.list` | `read` | List the regions a company can have. |
| `relationships.create` | `daylite.api.relationships.create` | `write` | Link two contacts or two companies with each other. |
| `relationships.delete` | `daylite.api.relationships.delete` | `destructive` | Delete a relationship for good. The records it links stay. |
| `relationships.get` | `daylite.api.relationships.get` | `read` | Read one of the relationships between two contacts or two companies. |
| `relationships.list` | `daylite.api.relationships.list` | `read` | List the relationships between two contacts or two companies. |
| `relationships.search` | `daylite.api.relationships.search` | `read` | Find relationships between two contacts or two companies by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `relationships.update` | `daylite.api.relationships.update` | `write` | Change the type or the details of a relationship. |
| `relationshipTypes.create` | `daylite.api.relationshipTypes.create` | `write` | Create a type of relationship, named in both directions. Ask the user first, since everyone sees it. |
| `relationshipTypes.get` | `daylite.api.relationshipTypes.get` | `read` | Read one of the types a relationship can have. |
| `relationshipTypes.list` | `daylite.api.relationshipTypes.list` | `read` | List the types a relationship can have. |
| `relationshipTypes.search` | `daylite.api.relationshipTypes.search` | `read` | Find types a relationship can have by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `relationshipTypes.update` | `daylite.api.relationshipTypes.update` | `write` | Change a type of relationship for everyone. |
| `resources.create` | `daylite.api.resources.create` | `write` | Create a resource that appointments can book. |
| `resources.delete` | `daylite.api.resources.delete` | `destructive` | Delete a resource for good. It is taken out of every appointment. |
| `resources.get` | `daylite.api.resources.get` | `read` | Read one of the resources that appointments can book, such as rooms. |
| `resources.list` | `daylite.api.resources.list` | `read` | List the resources that appointments can book, such as rooms. |
| `resources.search` | `daylite.api.resources.search` | `read` | Find resources that appointments can book, such as rooms by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `resources.update` | `daylite.api.resources.update` | `write` | Change a resource. |
| `roles.create` | `daylite.api.roles.create` | `write` | Link a contact or company to a company, opportunity or project, with a title. The user should choose the type, so leave it out unless they did. |
| `roles.delete` | `daylite.api.roles.delete` | `destructive` | Move a role to the trash. Called again on one that is in the trash, it deletes it for good. |
| `roles.get` | `daylite.api.roles.get` | `read` | Read one of the roles: what a contact or company does in a company, opportunity or project. |
| `roles.list` | `daylite.api.roles.list` | `read` | List the roles: what a contact or company does in a company, opportunity or project. |
| `roles.search` | `daylite.api.roles.search` | `read` | Find roles: what a contact or company does in a company, opportunity or project by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `roles.update` | `daylite.api.roles.update` | `write` | Change the type, title or department of a role. |
| `roleTypes.create` | `daylite.api.roleTypes.create` | `write` | Create a type of role. Ask the user first, since everyone sees it. |
| `roleTypes.delete` | `daylite.api.roleTypes.delete` | `destructive` | Delete a type of role for good. |
| `roleTypes.get` | `daylite.api.roleTypes.get` | `read` | Read one of the types a role can have. |
| `roleTypes.list` | `daylite.api.roleTypes.list` | `read` | List the types a role can have. |
| `roleTypes.search` | `daylite.api.roleTypes.search` | `read` | Find types a role can have by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `roleTypes.update` | `daylite.api.roleTypes.update` | `write` | Change a type of role for everyone. A list of entities replaces the one that is there, and the types of record you leave out are switched off. |
| `tasks.changeSubtasks` | `daylite.api.tasks.changeSubtasks` | `write` | Put tasks under a task, or take them out. 32 at most, 5 levels deep. When the task is done, they are marked done too. |
| `tasks.create` | `daylite.api.tasks.create` | `write` | Create a task. Categories and keywords that are not there yet are made. The reply is the address of the new record. |
| `tasks.delete` | `daylite.api.tasks.delete` | `destructive` | Move a task to the trash. Called again on one that is in the trash, it deletes it for good. Its subtasks go along. |
| `tasks.get` | `daylite.api.tasks.get` | `read` | Read one task. Daylite leaves empty fields out. |
| `tasks.list` | `daylite.api.tasks.list` | `read` | List all tasks with their address and name. In a big database tasks.search is faster. |
| `tasks.search` | `daylite.api.tasks.search` | `read` | Find tasks by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `tasks.update` | `daylite.api.tasks.update` | `write` | Change a task. Fields you leave out stay. Lists take add and remove. |
| `teams.get` | `daylite.api.teams.get` | `read` | Read one of the teams. |
| `teams.list` | `daylite.api.teams.list` | `read` | List the teams. |
| `trash.get` | `daylite.api.trash.get` | `read` | Read one record that is in the trash. |
| `trash.list` | `daylite.api.trash.list` | `read` | List what is in the trash. |
| `trash.restore` | `daylite.api.trash.restore` | `write` | Take a record out of the trash. |
| `users.get` | `daylite.api.users.get` | `read` | Read one of the users. |
| `users.list` | `daylite.api.users.list` | `read` | List the users. |
| `users.search` | `daylite.api.users.search` | `read` | Find users by their fields. Each field takes one operator. Fields in one object all have to match, and with several objects one of them has to. next has the start of the next page. |
| `webhookSubscriptions.create` | `daylite.api.webhookSubscriptions.create` | `destructive` | Let Daylite call an address of yours when a record is created, changed, moved to the trash or deleted. It sends only the address of the record, without a signature and without the kind of event: use an address for each event. |
| `webhookSubscriptions.delete` | `daylite.api.webhookSubscriptions.delete` | `destructive` | Delete a webhook. |
| `webhookSubscriptions.get` | `daylite.api.webhookSubscriptions.get` | `read` | Read one webhook. Only the host of its address shows. |
| `webhookSubscriptions.list` | `daylite.api.webhookSubscriptions.list` | `read` | List the webhooks of the account. Only the host of each address shows. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/daylite

## License

Apache-2.0
