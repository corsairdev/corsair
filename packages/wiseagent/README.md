# @corsair-dev/wiseagent

Real estate CRM of Wise Agent: contacts, notes, calls, tasks, calendar, properties, transactions and marketing programs.

## Install

```bash
pnpm add @corsair-dev/wiseagent
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `wiseagent.api.account.get` | `read` | Read who this connection acts for. |
| `calendar.createEvent` | `wiseagent.api.calendar.createEvent` | `write` | Add an event to the calendar of the user. |
| `calendar.list` | `wiseagent.api.calendar.list` | `read` | List the events between two times. Repeating events come as single ones. Attendees hold contacts with a C and vendors with a V in front. |
| `calls.create` | `wiseagent.api.calls.create` | `write` | Put a call to a contact on the call list. |
| `calls.delete` | `wiseagent.api.calls.delete` | `destructive` | Delete a call from the call list. |
| `calls.list` | `wiseagent.api.calls.list` | `read` | List the calls to make for a contact, or read one call. |
| `calls.update` | `wiseagent.api.calls.update` | `write` | Change a call, or mark it as made. |
| `categories.addContacts` | `wiseagent.api.categories.addContacts` | `write` | Put contacts in a category. The account's automations may message the contact. |
| `categories.count` | `wiseagent.api.categories.count` | `read` | Count the contacts in a category. |
| `categories.create` | `wiseagent.api.categories.create` | `write` | Create categories. |
| `categories.list` | `wiseagent.api.categories.list` | `read` | List the categories with the number of contacts in each. |
| `categories.removeContacts` | `wiseagent.api.categories.removeContacts` | `write` | Take contacts out of a category. |
| `contactAddresses.create` | `wiseagent.api.contactAddresses.create` | `write` | Add an extra address to a contact, such as a home they liked. |
| `contactAddresses.list` | `wiseagent.api.contactAddresses.list` | `read` | List the extra addresses of a contact. The main one is in contacts.get. |
| `contactCustomFields.create` | `wiseagent.api.contactCustomFields.create` | `write` | Add a custom field with its value to a contact. A contact can have each name once. |
| `contactNotes.create` | `wiseagent.api.contactNotes.create` | `write` | Add the same note to one or more contacts or vendors. |
| `contactNotes.delete` | `wiseagent.api.contactNotes.delete` | `destructive` | Delete a note. A locked note cannot be deleted. |
| `contactNotes.list` | `wiseagent.api.contactNotes.list` | `read` | List the notes of a contact or vendor. A note can contain HTML. |
| `contactNotes.setCategories` | `wiseagent.api.contactNotes.setCategories` | `write` | Set the categories of a note. A locked note cannot be changed. |
| `contactNotes.update` | `wiseagent.api.contactNotes.update` | `write` | Replace the text and the subject of a note. A locked note cannot be changed. |
| `contacts.assign` | `wiseagent.api.contacts.assign` | `destructive` | Give a contact to a team member, or to someone outside the team by email. Someone outside then sees the contact, and their own lead rules run. With Reassignment the other team members lose it. |
| `contacts.count` | `wiseagent.api.contacts.count` | `read` | Count the contacts that match, with the same filters as contacts.list. |
| `contacts.create` | `wiseagent.api.contacts.create` | `write` | Create a contact. One that is there already is not changed, but gets the new phone numbers and emails: NewContact is false then. The account's automations may message the contact. |
| `contacts.get` | `wiseagent.api.contacts.get` | `read` | Read one contact or vendor. |
| `contacts.list` | `wiseagent.api.contacts.list` | `read` | List the contacts, or find them by one of email, phone, categories, name or nameQuery. The page is full when there are more. |
| `contacts.markDoNotCall` | `wiseagent.api.contacts.markDoNotCall` | `destructive` | Mark a contact as do not call. The API cannot take the mark away again. |
| `contacts.update` | `wiseagent.api.contacts.update` | `write` | Change a contact. Fields you leave out stay. The account's automations may message the contact. |
| `contents.create` | `wiseagent.api.contents.create` | `write` | Create an email template. Nothing is sent. |
| `contents.get` | `wiseagent.api.contents.get` | `read` | Read one email template with its HTML. |
| `contents.list` | `wiseagent.api.contents.list` | `read` | List the email templates. The HTML comes with contents.get. |
| `contents.listCategories` | `wiseagent.api.contents.listCategories` | `read` | List the categories of the email templates. |
| `contents.replace` | `wiseagent.api.contents.replace` | `destructive` | Replace an email template. Later emails that use it have the new text. Send all of it. |
| `files.attach` | `wiseagent.api.files.attach` | `write` | Attach a file of up to 20 MB to a contact or a transaction, from a public address. One with the same name gets a number behind it. |
| `pipelines.list` | `wiseagent.api.pipelines.list` | `read` | List the pipelines a contact can be on. |
| `programs.addContacts` | `wiseagent.api.programs.addContacts` | `destructive` | Put contacts on a marketing program. It then sends them its emails and texts by itself. The API cannot take them off again. |
| `programs.list` | `wiseagent.api.programs.list` | `read` | List the marketing programs, which send emails and tasks over time. |
| `properties.addPhotos` | `wiseagent.api.properties.addPhotos` | `write` | Add photos to a property. |
| `properties.connectContact` | `wiseagent.api.properties.connectContact` | `write` | Link a contact to a property. |
| `properties.create` | `wiseagent.api.properties.create` | `write` | Create a property. |
| `properties.delete` | `wiseagent.api.properties.delete` | `destructive` | Delete a property. To put it away, set Archive with properties.update. |
| `properties.get` | `wiseagent.api.properties.get` | `read` | Read one property, by its ID, MLS number or address. |
| `properties.list` | `wiseagent.api.properties.list` | `read` | List the properties, newest first. |
| `properties.update` | `wiseagent.api.properties.update` | `write` | Change a property. Only the fields you send change, but its street and number are always needed. |
| `searchProfiles.create` | `wiseagent.api.searchProfiles.create` | `write` | Save what a contact is looking for in a property. |
| `searchProfiles.get` | `wiseagent.api.searchProfiles.get` | `read` | Read one search profile. An empty answer means that it is not there. |
| `searchProfiles.list` | `wiseagent.api.searchProfiles.list` | `read` | List what a contact is looking for in a property. |
| `searchProfiles.update` | `wiseagent.api.searchProfiles.update` | `write` | Change a search profile. Wise Agent does not say what happens to fields you leave out, so read it first and send them all, the empty ones too. |
| `sources.list` | `wiseagent.api.sources.list` | `read` | List the sources contacts come from. |
| `tasks.create` | `wiseagent.api.tasks.create` | `write` | Create a task. |
| `tasks.delete` | `wiseagent.api.tasks.delete` | `destructive` | Delete a task. |
| `tasks.list` | `wiseagent.api.tasks.list` | `read` | List the tasks. A CompletedDate in 1900 means that the task is not done. |
| `tasks.update` | `wiseagent.api.tasks.update` | `write` | Change a task, or mark it as done. |
| `team.list` | `wiseagent.api.team.list` | `read` | List the team members of the account. |
| `team.listOutside` | `wiseagent.api.team.listOutside` | `read` | List the people outside the team who can get leads. |
| `transactions.list` | `wiseagent.api.transactions.list` | `read` | List the transactions. A CompletedDate in 1900 means that it is not completed. |
| `transactions.listNotes` | `wiseagent.api.transactions.listNotes` | `read` | List the notes of a transaction. |
| `vendors.list` | `wiseagent.api.vendors.list` | `read` | List the vendors, such as lenders and inspectors, or find them by one of email, phone, types or nameQuery. |
| `webhookSubscriptions.create` | `wiseagent.api.webhookSubscriptions.create` | `destructive` | Let Wise Agent call an address of yours for one kind of event. It sends the event and the IDs, without a signature. |
| `webhookSubscriptions.delete` | `wiseagent.api.webhookSubscriptions.delete` | `destructive` | Delete a webhook. |
| `webhookSubscriptions.list` | `wiseagent.api.webhookSubscriptions.list` | `read` | List the webhooks. Only the host of each address shows. |
| `webhookSubscriptions.replace` | `wiseagent.api.webhookSubscriptions.replace` | `destructive` | Replace a webhook: its event, its address and if it is active. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/wiseagent

## License

Apache-2.0
