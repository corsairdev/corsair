# @corsair-dev/trengo

Work in the Trengo shared inbox: tickets, messages, internal notes, contacts, WhatsApp templates, sales boards, journeys and reports.

## Install

```bash
pnpm add @corsair-dev/trengo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `boards.createCard` | `trengo.api.boards.createCard` | `write` | Add a card to a board. |
| `boards.deleteCard` | `trengo.api.boards.deleteCard` | `destructive` | Delete a card from a board. |
| `boards.setCardPeople` | `trengo.api.boards.setCardPeople` | `destructive` | Set the owners or the contacts of a card. The list you send takes the place of the one there. What you leave out stays. |
| `boards.updateCard` | `trengo.api.boards.updateCard` | `write` | Rename a card or move it to another stage. What you leave out stays. |
| `channels.listVoice` | `trengo.api.channels.listVoice` | `read` | List the voice channels. Their passwords are left out. |
| `contacts.create` | `trengo.api.contacts.create` | `write` | Add a contact to a channel. If the email or phone number is there already, Trengo adds nobody and returns the contact that has it. It does not say whether the name you send changes that contact. Journeys and rules of the account may message the customer. |
| `contacts.delete` | `trengo.api.contacts.delete` | `destructive` | Delete a contact. |
| `contacts.get` | `trengo.api.contacts.get` | `read` | Get one contact. |
| `contacts.list` | `trengo.api.contacts.list` | `read` | List contacts, or search them by email, phone number or name. |
| `contacts.update` | `trengo.api.contacts.update` | `destructive` | Change the name or the groups of a contact. The groups you send take the place of those there. Trengo does not say what happens to a value you leave out, and contacts.get does not show the groups. So to change only the name, ask which groups the contact is in and send them too. |
| `files.upload` | `trengo.api.files.upload` | `write` | Upload an image (JPEG or PNG, 5 MB), video (MP4, 16 MB) or document (PDF or DOCX, 5 MB) for a WhatsApp template. The reply has the ID and the web address of the file. |
| `journeys.abortRun` | `trengo.api.journeys.abortRun` | `destructive` | Stop a run. It cannot go on afterwards. |
| `journeys.run` | `trengo.api.journeys.run` | `destructive` | Start a journey for a contact. The journey can send messages. An unknown phone number or email becomes a new contact, and attributes change a contact that exists. |
| `journeys.setRunVariables` | `trengo.api.journeys.setRunVariables` | `destructive` | Change variables of a run that is under way. Later messages of the run can use them. |
| `messages.addNote` | `trengo.api.messages.addNote` | `write` | Add an internal note to a ticket. The customer does not get it. |
| `messages.getEmail` | `trengo.api.messages.getEmail` | `read` | Get the full email behind a message, with its original HTML. |
| `messages.list` | `trengo.api.messages.list` | `read` | List the messages and notes of a ticket. |
| `messages.send` | `trengo.api.messages.send` | `destructive` | Send a message to the customer of a ticket, through the channel of the ticket. |
| `profiles.create` | `trengo.api.profiles.create` | `write` | Create a profile, which joins the contacts of one person or company. |
| `reports.getHistogram` | `trengo.api.reports.getHistogram` | `read` | Get one ticket metric over time, by hour, day, week, month or year. |
| `reports.getMetrics` | `trengo.api.reports.getMetrics` | `read` | Get totals for a period, such as new tickets and first response time. Trengo does not name the unit of the times in its reports. Its webhooks give the first response time in seconds. |
| `reports.listAgents` | `trengo.api.reports.listAgents` | `read` | List the performance of each person: replies, assigned and closed tickets, and response times. Trengo does not name the unit of the times in its reports. Its webhooks give the first response time in seconds. |
| `reports.listTickets` | `trengo.api.reports.listTickets` | `read` | List tickets with their resolution and response times. Trengo does not name the unit of the times in its reports. Its webhooks give the first response time in seconds. |
| `tickets.assign` | `trengo.api.tickets.assign` | `write` | Assign a ticket to a person or a team. Journeys and rules of the account may message the customer. |
| `tickets.close` | `trengo.api.tickets.close` | `write` | Close a ticket. This plugin has no operation to open it again. Journeys and rules of the account may message the customer. |
| `tickets.create` | `trengo.api.tickets.create` | `write` | Open a ticket for a contact in a channel. Write to the customer with messages.send. Journeys and rules of the account may message the customer. |
| `tickets.get` | `trengo.api.tickets.get` | `read` | Get one ticket with its custom field values. |
| `tickets.list` | `trengo.api.tickets.list` | `read` | List the tickets this key can see, newest activity first. Filter by status, contact, person, channel or label. |
| `users.list` | `trengo.api.users.list` | `read` | List the people of the account and who is online. |
| `whatsapp.createTemplate` | `trengo.api.whatsapp.createTemplate` | `destructive` | Create a WhatsApp template and submit it to Meta for review. |
| `whatsapp.listTemplates` | `trengo.api.whatsapp.listTemplates` | `read` | List WhatsApp templates with their status and parts. Only ACCEPTED ones can be sent. |
| `whatsapp.sendTemplate` | `trengo.api.whatsapp.sendTemplate` | `destructive` | Send an approved WhatsApp template to a phone number or to the customer of a ticket. WhatsApp charges for some templates. Give recipient_phone_number or ticket_id, not both. |

## Auth

In Trengo, open Settings > Integrations > Rest API and create an API key. A service account key (starts with trsa_) is best for an integration. A personal key (trpat_) acts as you, with your permissions. Older keys without such a start stop working after January 31, 2027.

## Webhooks

Handles 14 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/trengo

## License

Apache-2.0
