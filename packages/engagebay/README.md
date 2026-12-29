# @corsair-dev/engagebay

EngageBay plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/engagebay
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `broadcasts.send` | `engagebay.api.broadcasts.send` | `destructive` | Email a template at once to up to 100 addresses. Write only to people who agreed to get email: EngageBay bans unsolicited bulk email, and does not say if people who unsubscribed are left out. contacts.getByEmail shows an unsubscribeList. Sending it again emails everybody again. The API has no list of broadcasts, so after an error people have to look in EngageBay before anyone sends again. |
| `companies.addContact` | `engagebay.api.companies.addContact` | `destructive` | Link a contact to a company. The API can not take the link away again. |
| `companies.addContactByEmail` | `engagebay.api.companies.addContactByEmail` | `destructive` | Link the contact with an email address to a company. The API can not take the link away again. |
| `companies.create` | `engagebay.api.companies.create` | `write` | Create a company. EngageBay does not say what happens when there is one with the same name or website, so search first. Automations of the account can start on this. EngageBay can raise the fee of the plan when the account holds more data. |
| `companies.delete` | `engagebay.api.companies.delete` | `destructive` | Delete a company. It stays in the Trash of EngageBay for 30 days, where people can bring it back. Then it is gone for good. |
| `companies.get` | `engagebay.api.companies.get` | `read` | Read one company. |
| `companies.list` | `engagebay.api.companies.list` | `read` | List companies. The last record of a page has the cursor of the next one. |
| `companies.search` | `engagebay.api.companies.search` | `read` | Search companies for a word in the fields EngageBay itself has, not in custom fields. At most 100 come back. There is no second page. |
| `companies.update` | `engagebay.api.companies.update` | `write` | Change or add fields of a company. Fields you leave out stay. A phone or email of the same subtype is replaced. A field cannot be removed, but an empty text may empty it. Automations of the account can start on this. |
| `contacts.addScore` | `engagebay.api.contacts.addScore` | `write` | Add to or change the lead score of a contact. EngageBay does not say if the number is added or replaces the score, so read the contact before and after, and do not send it twice. Automations of the account can start on this and message the contact. |
| `contacts.addTags` | `engagebay.api.contacts.addTags` | `write` | Put tags on a contact. The tags it has stay. Automations of the account can start on this and message the contact. |
| `contacts.addTagsByEmail` | `engagebay.api.contacts.addTagsByEmail` | `write` | Put tags on the contact with an email address. The tags it has stay. Automations of the account can start on this and message the contact. |
| `contacts.create` | `engagebay.api.contacts.create` | `write` | Create a contact. EngageBay tells contacts apart by their email address, so look with contacts.getByEmail first. The contact can then get broadcasts of the account. Automations of the account can start on this and message the contact. EngageBay can raise the fee of the plan when the account holds more data. |
| `contacts.createBatch` | `engagebay.api.contacts.createBatch` | `destructive` | Create up to 100 contacts in the background. Success means that EngageBay took the list, not that the contacts are there: look with contacts.getByEmail some minutes later, one call for each. EngageBay does not say if someone who is a contact already is skipped, changed or added twice, so look for them first. Only one batch can run at a time. Automations of the account can start on this and message the contact. EngageBay can raise the fee of the plan when the account holds more data. |
| `contacts.delete` | `engagebay.api.contacts.delete` | `destructive` | Delete a contact. It stays in the Trash of EngageBay for 30 days, where people can bring it back. Then it is gone for good. |
| `contacts.get` | `engagebay.api.contacts.get` | `read` | Read one contact. |
| `contacts.getByEmail` | `engagebay.api.contacts.getByEmail` | `read` | Find the contact with an email address. Capital letters count. The answer is null when EngageBay returns nobody. |
| `contacts.list` | `engagebay.api.contacts.list` | `read` | List contacts. The last record of a page has the cursor of the next one. |
| `contacts.listCalls` | `engagebay.api.contacts.listCalls` | `read` | List the calls with a contact, with the address of the recording where there is one. The last record of a page has the cursor of the next one. |
| `contacts.listNotes` | `engagebay.api.contacts.listNotes` | `read` | List the notes on a contact. The text of a note is HTML. The last record of a page has the cursor of the next one. |
| `contacts.listTags` | `engagebay.api.contacts.listTags` | `read` | List the tags of a contact. |
| `contacts.listTagsByEmail` | `engagebay.api.contacts.listTagsByEmail` | `read` | List the tags of the contact with an email address. |
| `contacts.removeTags` | `engagebay.api.contacts.removeTags` | `write` | Take tags off a contact. Automations of the account can start on this and message the contact. |
| `contacts.removeTagsByEmail` | `engagebay.api.contacts.removeTagsByEmail` | `write` | Take tags off the contact with an email address. A tag it does not have is passed over. Automations of the account can start on this and message the contact. |
| `contacts.search` | `engagebay.api.contacts.search` | `read` | Search contacts for a word in the fields EngageBay itself has, not in custom fields. At most 100 come back. There is no second page. |
| `contacts.setOwner` | `engagebay.api.contacts.setOwner` | `write` | Give a contact to another user of the account. Automations of the account can start on this and message the contact. |
| `contacts.update` | `engagebay.api.contacts.update` | `write` | Change or add fields of a contact. Fields you leave out stay. A phone, website or email of the same subtype is replaced. A field cannot be removed, but an empty text may empty it. The score and tags have calls of their own. After a new primary email address, emails go there. Automations of the account can start on this and message the contact. |
| `customFields.create` | `engagebay.api.customFields.create` | `write` | Add a field to contacts, companies, deals or tickets. The reference does not show how to give the choices of a LIST or MULTICHECKBOX, so people add those in EngageBay. |
| `customFields.list` | `engagebay.api.customFields.list` | `read` | List the fields that people added to contacts, companies, deals or tickets. |
| `customFields.update` | `engagebay.api.customFields.update` | `destructive` | Change a custom field. The plugin reads it first and sends it back whole, because EngageBay does not say what happens to fields that are left out. EngageBay does not say what happens to the values that are saved, for example after a new type. The choices of a LIST or MULTICHECKBOX stay as they are: people change those in EngageBay. |
| `deals.create` | `engagebay.api.deals.create` | `write` | Create a deal. To link it to a contact use deals.createForContact. Automations of the account can start on this and message the contact of the deal. |
| `deals.createForContact` | `engagebay.api.deals.createForContact` | `write` | Create a deal for the contact with an email address. Automations of the account can start on this and message the contact of the deal. |
| `deals.delete` | `engagebay.api.deals.delete` | `destructive` | Delete a deal. It stays in the Trash of EngageBay for 30 days, where people can bring it back. Then it is gone for good. |
| `deals.get` | `engagebay.api.deals.get` | `read` | Read one deal. closed_date is in seconds. |
| `deals.list` | `engagebay.api.deals.list` | `read` | List the deals of one track. Without track_id only those of the default track come back, so go through tracks.list for all deals. The last record of a page has the cursor of the next one. |
| `deals.moveToMilestone` | `engagebay.api.deals.moveToMilestone` | `destructive` | Move a deal to a milestone, in the same track or another one. Won and Lost are milestones too. Automations of the account can start on this and message the contact of the deal. |
| `deals.search` | `engagebay.api.deals.search` | `read` | Search deals for a word in their name or amount, in all tracks. At most 100 come back. There is no second page. |
| `deals.update` | `engagebay.api.deals.update` | `write` | Change the name, amount, description, currency, close date, owner or links of a deal. The plugin reads it first and sends it back whole, because EngageBay does not say what happens to fields that are left out. When that read does not show the linked contacts and companies, ask the person for them: without them the links could be lost. Look at the close date and the description afterwards: EngageBay does not say in which form it takes the date here, and does not show the description in its examples. Use deals.moveToMilestone for another milestone. Automations of the account can start on this and message the contact of the deal. |
| `deals.updateFields` | `engagebay.api.deals.updateFields` | `write` | Change or add custom fields of a deal. Fields you leave out stay. A field cannot be removed, but an empty text may empty it. For the name, amount or date use deals.update. Automations of the account can start on this and message the contact of the deal. |
| `events.create` | `engagebay.api.events.create` | `destructive` | Add an event to the calendar of a user. Times go in seconds here, although the lists show milliseconds. EngageBay does not say if a linked contact gets an email about it. Bookings through a calendar link do send confirmations and reminders. Automations of the account can start on this. |
| `events.list` | `engagebay.api.events.list` | `read` | List the calendar events between two times. All times here are in milliseconds. created_time is in seconds. |
| `events.listForContact` | `engagebay.api.events.listForContact` | `read` | List the calendar events of a contact, by date. Times are in milliseconds. |
| `events.update` | `engagebay.api.events.update` | `destructive` | Change a calendar event. EngageBay does not say if fields you leave out are kept, and there is no call to read one event. So take the event from events.list and send back every field of it that this call takes: name, owner_id, source_type, created_time, contact_ids, company_ids, deal_ids, event_ids, subscriber_id, color, user_data and user_time_zone. Divide start_time and end_time by 1000 and round down. EngageBay does not say if a linked contact gets an email about it. Bookings through a calendar link do send confirmations and reminders. |
| `forms.addContact` | `engagebay.api.forms.addContact` | `destructive` | Put a contact on a form, as if they had filled it in. A form can send an email to confirm the address and an automatic answer, and automations can start on it. |
| `forms.list` | `engagebay.api.forms.list` | `read` | List the web forms, with their HTML and settings. |
| `lists.addContact` | `engagebay.api.lists.addContact` | `destructive` | Add a contact to a static list. Emails that are planned for the list go to the contact too. The API can not take the contact off the list again: people do that in EngageBay. Automations of the account can start on this and message the contact. |
| `lists.list` | `engagebay.api.lists.list` | `read` | List the contact lists. A list with rules is a smart list, which EngageBay fills by itself. |
| `notes.create` | `engagebay.api.notes.create` | `write` | Add a note to a contact, company or deal. The text can be HTML. A name after @ would email that user, so it is refused. Automations of the account can start on this. |
| `products.addToContact` | `engagebay.api.products.addToContact` | `write` | Note on a contact that they have a product. Automations of the account can start on this. |
| `products.create` | `engagebay.api.products.create` | `write` | Create a product. |
| `products.delete` | `engagebay.api.products.delete` | `destructive` | Delete a product. Products are not among the records that EngageBay keeps in the Trash, so count on losing it for good. |
| `products.get` | `engagebay.api.products.get` | `read` | Read one product. |
| `products.getByName` | `engagebay.api.products.getByName` | `read` | Read the product with a name. |
| `products.list` | `engagebay.api.products.list` | `read` | List products. The last record of a page has the cursor of the next one. |
| `products.removeFromContact` | `engagebay.api.products.removeFromContact` | `destructive` | Take a product off a contact. Its subscription date and interval go with it. The product itself stays. |
| `products.replace` | `engagebay.api.products.replace` | `destructive` | Replace a product. EngageBay empties every field that is left out, so all of them are required: read the product first and send back what stays. |
| `products.update` | `engagebay.api.products.update` | `write` | Change the name, price, quantity or custom fields of a product. Fields you leave out stay. Nothing can be removed here. For the discount, currency, picture or description use products.replace. |
| `sequences.addContact` | `engagebay.api.sequences.addContact` | `destructive` | Put a contact into an email sequence. EngageBay then sends them the emails of the sequence by itself. No call takes them out again: that is done in EngageBay. |
| `tags.create` | `engagebay.api.tags.create` | `write` | Add a tag to the account. One that is there already is not added twice. |
| `tags.list` | `engagebay.api.tags.list` | `read` | List the tags of the account. |
| `tasks.create` | `engagebay.api.tasks.create` | `write` | Create a task. The account can be set to email its owner about it. Automations of the account can start on this. |
| `tasks.delete` | `engagebay.api.tasks.delete` | `destructive` | Delete a task. It stays in the Trash of EngageBay for 30 days, where people can bring it back. Then it is gone for good. |
| `tasks.get` | `engagebay.api.tasks.get` | `read` | Read one task. closed_date is when it is due, in seconds. |
| `tasks.list` | `engagebay.api.tasks.list` | `read` | List tasks. closed_date is when a task is due, in seconds. The last record of a page has the cursor of the next one. |
| `tasks.update` | `engagebay.api.tasks.update` | `write` | Change a task, or set its status. The plugin reads it first and sends it back whole, because EngageBay does not say what happens to fields that are left out. When that read does not show the linked contacts and companies, ask the person for them: without them the links could be lost. The account can be set to email a new owner. Automations of the account can start on this. |
| `tickets.create` | `engagebay.api.tickets.create` | `destructive` | Open a ticket for a customer. EngageBay and the automations of the account can email the requester about it. |
| `tickets.delete` | `engagebay.api.tickets.delete` | `destructive` | Delete a ticket. Tickets are not among the records that EngageBay keeps in the Trash, so count on losing it for good. |
| `tickets.get` | `engagebay.api.tickets.get` | `read` | Read one ticket. |
| `tickets.list` | `engagebay.api.tickets.list` | `read` | List tickets. The numbers of status, priority and type are not explained in the reference: read a ticket whose state you know. The last record of a page has the cursor of the next one. |
| `tracks.create` | `engagebay.api.tracks.create` | `write` | Create a deal track with its milestones, in the order you give them. |
| `tracks.get` | `engagebay.api.tracks.get` | `read` | Read one deal track with its milestones. |
| `tracks.list` | `engagebay.api.tracks.list` | `read` | List the deal tracks (pipelines) with their milestones. Two tracks can have a milestone of the same name. |
| `tracks.update` | `engagebay.api.tracks.update` | `destructive` | Rename a deal track or change its milestones. A list of milestones replaces the saved one: take it from tracks.get and keep every milestone that has deals. EngageBay does not say what happens to the deals of one that is missing. The plugin reads it first and sends it back whole, because EngageBay does not say what happens to fields that are left out. |
| `users.getProfile` | `engagebay.api.users.getProfile` | `read` | Read whose key this connection uses. |
| `users.list` | `engagebay.api.users.list` | `read` | List the users of the account. Records and tasks belong to one of them. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/engagebay

## License

Apache-2.0
