# @corsair-dev/agilecrm

Work with Agile CRM contacts, companies, deals, tasks, events, notes, campaigns and help desk tickets (70 operations).

## Install

```bash
pnpm add @corsair-dev/agilecrm
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `campaigns.addContact` | `agilecrm.api.campaigns.addContact` | `destructive` | Adds the contact with this email address to a campaign, which starts sending the campaign's emails to that contact. |
| `campaigns.list` | `agilecrm.api.campaigns.list` | `read` | Lists the email campaigns. Page with page_size and cursor. |
| `campaigns.removeContact` | `agilecrm.api.campaigns.removeContact` | `destructive` | Takes a contact off a campaign (unsubscribes it from that campaign). |
| `companies.list` | `agilecrm.api.companies.list` | `read` | Lists companies. Page with page_size and cursor: the next-page cursor is on the last company. |
| `contacts.addScoreByEmail` | `agilecrm.api.contacts.addScoreByEmail` | `write` | Adds to the lead score of the contact with this email address (a negative score lowers it) and returns the contact. |
| `contacts.addTags` | `agilecrm.api.contacts.addTags` | `write` | Adds tags to a contact by id and returns the contact. |
| `contacts.addTagsByEmail` | `agilecrm.api.contacts.addTagsByEmail` | `write` | Adds tags to the contact with this email address. |
| `contacts.changeOwner` | `agilecrm.api.contacts.changeOwner` | `write` | Makes the user with this email address the owner of a contact and returns the contact. |
| `contacts.create` | `agilecrm.api.contacts.create` | `write` | Creates a contact (type PERSON, the default) or a company (type COMPANY) and returns it. Returns 406 when the plan's contact limit is reached. |
| `contacts.delete` | `agilecrm.api.contacts.delete` | `destructive` | Deletes the contact or company with this id. |
| `contacts.findByEmails` | `agilecrm.api.contacts.findByEmails` | `read` | Looks up several contacts by email address in one call; addresses that match nothing come back as null. |
| `contacts.get` | `agilecrm.api.contacts.get` | `read` | Returns the contact or company with this id (Agile CRM stores both as contacts). Answers with no body when the id does not exist. |
| `contacts.getByEmail` | `agilecrm.api.contacts.getByEmail` | `read` | Returns the contact with this email address, or no body when none matches. |
| `contacts.getByPhone` | `agilecrm.api.contacts.getByPhone` | `read` | Returns the contact with this phone number, or no body when none matches. |
| `contacts.list` | `agilecrm.api.contacts.list` | `read` | Lists the contacts of the account, ordered by creation time. Page with page_size and cursor: the next-page cursor is on the last contact; no cursor means the last page. |
| `contacts.listDeals` | `agilecrm.api.contacts.listDeals` | `read` | Lists the deals related to a contact. |
| `contacts.listDocuments` | `agilecrm.api.contacts.listDocuments` | `read` | Lists the documents related to a contact. |
| `contacts.listEvents` | `agilecrm.api.contacts.listEvents` | `read` | Lists the events related to a contact, sorted by date. |
| `contacts.listTasks` | `agilecrm.api.contacts.listTasks` | `read` | Lists the tasks related to a contact, latest first. |
| `contacts.removeTags` | `agilecrm.api.contacts.removeTags` | `write` | Removes tags from a contact by id and returns the tags the contact still has. |
| `contacts.removeTagsByEmail` | `agilecrm.api.contacts.removeTagsByEmail` | `write` | Removes tags from the contact with this email address. |
| `contacts.search` | `agilecrm.api.contacts.search` | `read` | Searches contacts (type PERSON) or companies (type COMPANY) by keyword across default fields and searchable custom fields. |
| `contacts.setLeadScore` | `agilecrm.api.contacts.setLeadScore` | `write` | Sets the lead score of a contact by id and returns the contact. |
| `contacts.setPropertyByEmail` | `agilecrm.api.contacts.setPropertyByEmail` | `write` | Adds or updates one field of the contact with this email address and returns the contact. |
| `contacts.setStarValue` | `agilecrm.api.contacts.setStarValue` | `write` | Sets the star rating (0 to 5) of a contact by id and returns the contact. |
| `contacts.updateProperties` | `agilecrm.api.contacts.updateProperties` | `write` | Adds or updates fields of a contact or company by id; fields you leave out keep their values. |
| `deals.create` | `agilecrm.api.deals.create` | `write` | Creates a deal and returns it. expected_value, name and milestone are required. |
| `deals.createForEmail` | `agilecrm.api.deals.createForEmail` | `write` | Creates a deal related to the contact with this email address and returns it. |
| `deals.delete` | `agilecrm.api.deals.delete` | `destructive` | Deletes the deal with this id. |
| `deals.get` | `agilecrm.api.deals.get` | `read` | Returns the deal with this id. |
| `deals.list` | `agilecrm.api.deals.list` | `read` | Lists all deals, ordered by creation time. Page with page_size and cursor: the count is on the first deal, the next-page cursor on the last. |
| `deals.listByMilestone` | `agilecrm.api.deals.listByMilestone` | `read` | Lists the deals of the default track, grouped by milestone. |
| `deals.listByTrack` | `agilecrm.api.deals.listByTrack` | `read` | Lists the deals of one track. pipeline_id 0 means the default track and 1 every track. Page with page_size and cursor. |
| `deals.listMine` | `agilecrm.api.deals.listMine` | `read` | Lists the deals owned by the user whose API key is used. |
| `deals.listTrackByMilestone` | `agilecrm.api.deals.listTrackByMilestone` | `read` | Lists the deals of one track grouped by milestone. pipeline_id 0 means the default track. |
| `deals.removeContacts` | `agilecrm.api.deals.removeContacts` | `write` | Unlinks the listed contacts from a deal and returns the deal. |
| `deals.update` | `agilecrm.api.deals.update` | `write` | Updates the fields you send on a deal; other fields keep their values. Returns the deal. |
| `documents.create` | `agilecrm.api.documents.create` | `write` | Adds a document (a link to a file) to contacts or deals and returns it. url is required. |
| `documents.update` | `agilecrm.api.documents.update` | `write` | Updates a document by id and returns it. |
| `events.create` | `agilecrm.api.events.create` | `write` | Creates a calendar event and returns it. |
| `events.delete` | `agilecrm.api.events.delete` | `destructive` | Deletes the event with this id. |
| `events.list` | `agilecrm.api.events.list` | `read` | Lists the events between start and end (epoch seconds). |
| `events.update` | `agilecrm.api.events.update` | `write` | Updates the event with this id and returns it. id is required; use events.create for a new event. |
| `filters.run` | `agilecrm.api.filters.run` | `read` | Returns the contacts, companies or deals matching filter rules (AND rules and OR rules), sorted by global_sort_key. |
| `notes.create` | `agilecrm.api.notes.create` | `write` | Creates a note and relates it to the listed contacts. |
| `notes.createByEmail` | `agilecrm.api.notes.createByEmail` | `write` | Adds a note to the contact with this email address. |
| `notes.createForDeal` | `agilecrm.api.notes.createForDeal` | `write` | Creates a note on the listed deals. Agile CRM answers with the deal, its new note in notes. |
| `notes.deleteForContact` | `agilecrm.api.notes.deleteForContact` | `destructive` | Removes the link between one note and a contact (Agile CRM docs: "Deletes the note of the specific contact. (It will remove the relationship between the note and the contact.)"). The note stays on any other contact it is linked to (checked live 12-08); no documented call links it back. |
| `notes.deleteMany` | `agilecrm.api.notes.deleteMany` | `destructive` | Deletes every note in the id list. |
| `notes.listForContact` | `agilecrm.api.notes.listForContact` | `read` | Lists the notes related to a contact. |
| `notes.listForDeal` | `agilecrm.api.notes.listForDeal` | `read` | Lists the notes related to a deal. |
| `notes.updateForDeal` | `agilecrm.api.notes.updateForDeal` | `write` | Updates a deal note by id. Agile CRM answers with the deal, the note in notes. |
| `tasks.create` | `agilecrm.api.tasks.create` | `write` | Creates a task and returns it. |
| `tasks.createForEmail` | `agilecrm.api.tasks.createForEmail` | `write` | Creates a task related to the contact with this email address and returns it. |
| `tasks.delete` | `agilecrm.api.tasks.delete` | `destructive` | Deletes the task with this id. |
| `tasks.filter` | `agilecrm.api.tasks.filter` | `read` | Lists tasks matching filters. criteria picks what type means: CATEGORY (EMAIL, CALL, FOLLOW_UP, MEETING, MILESTONE, SEND, TWEET, OTHER), STATUS (YET_TO_START, IN_PROGRESS, COMPLETED) or PRIORITY (HIGH, NORMAL, LOW). Page with page_size and cursor. |
| `tasks.get` | `agilecrm.api.tasks.get` | `read` | Returns the task with this id. |
| `tasks.list` | `agilecrm.api.tasks.list` | `read` | Lists all tasks, ordered by creation time. |
| `tasks.listPending` | `agilecrm.api.tasks.listPending` | `read` | Lists the pending tasks due within this many days. |
| `tasks.update` | `agilecrm.api.tasks.update` | `write` | Updates the fields you send on a task; other fields keep their values. Returns the task. |
| `tickets.addMessage` | `agilecrm.api.tickets.addMessage` | `destructive` | Adds a message to a ticket and returns the ticket. A PUBLIC note is a reply that Agile CRM emails to the requester; a PRIVATE note stays internal. |
| `tickets.create` | `agilecrm.api.tickets.create` | `destructive` | Creates a help desk ticket for a requester. Agile CRM may email the requester about it. |
| `tickets.delete` | `agilecrm.api.tickets.delete` | `destructive` | Deletes the ticket with this id. Agile CRM answers {"status": "success"}. |
| `tickets.list` | `agilecrm.api.tickets.list` | `read` | Lists the tickets of a saved ticket view (tickets.listViews gives the ids). Page with page_size and cursor. |
| `tickets.listMessages` | `agilecrm.api.tickets.listMessages` | `read` | Lists the replies and internal notes of a ticket. |
| `tickets.listViews` | `agilecrm.api.tickets.listViews` | `read` | Lists the saved ticket views and their ids. |
| `tracks.create` | `agilecrm.api.tracks.create` | `write` | Creates a deal track and returns it. Name must not be "Default"; milestones is one comma-separated string, each milestone starting with a capital letter. Needs a paid plan: on the Free plan Agile CRM answers 403 "Sorry, Your current plan does not have this option." |
| `tracks.delete` | `agilecrm.api.tracks.delete` | `destructive` | Deletes the deal track with this id. |
| `tracks.list` | `agilecrm.api.tracks.list` | `read` | Lists the deal tracks and their milestones. |
| `tracks.update` | `agilecrm.api.tracks.update` | `write` | Updates the deal track with this id and returns it. id is required; use tracks.create for a new track. Needs a paid plan: on the Free plan Agile CRM answers 403 "Sorry, Your current plan does not have this option." |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/agilecrm

## License

Apache-2.0
