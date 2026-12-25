# @corsair-dev/ontraport

Manage Ontraport contacts, tags, tasks, conversations and calendar events. Look up orders and transactions, take payments and refund them.

## Install

```bash
pnpm add @corsair-dev/ontraport
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `automations.get` | `ontraport.api.automations.get` | `read` | Get an automation (called campaign in the API). |
| `automations.list` | `ontraport.api.automations.list` | `read` | List automations (called campaigns in the API). |
| `calendarEvents.create` | `ontraport.api.calendarEvents.create` | `write` | Create a calendar event without guests or reminders. Add them with calendarEvents.update, which asks for approval. |
| `calendarEvents.delete` | `ontraport.api.calendarEvents.delete` | `destructive` | Delete an event, or more of a series with edit_scope. notify_event_guests 1 emails the guests. |
| `calendarEvents.get` | `ontraport.api.calendarEvents.get` | `read` | Get a calendar event. |
| `calendarEvents.list` | `ontraport.api.calendarEvents.list` | `read` | List calendar events. |
| `calendarEvents.listGuests` | `ontraport.api.calendarEvents.listGuests` | `read` | List the guests of calendar events with their answers. |
| `calendarEvents.listPotentialGuests` | `ontraport.api.calendarEvents.listPotentialGuests` | `read` | List people you could invite to an event: contacts, users and custom objects. |
| `calendarEvents.removeGuest` | `ontraport.api.calendarEvents.removeGuest` | `destructive` | Take a guest off one or more events. |
| `calendarEvents.setGuestStatus` | `ontraport.api.calendarEvents.setGuestStatus` | `destructive` | Set a guest's answer for one or more events: 0 unconfirmed, 1 no, 2 maybe, 3 yes. A guest who isn't on the event is added. |
| `calendarEvents.update` | `ontraport.api.calendarEvents.update` | `destructive` | Change an event's time, place, guests or reminders. Guests can be messaged. edit_scope says whether later repeats change too. |
| `calendarEventTypes.create` | `ontraport.api.calendarEventTypes.create` | `write` | Create a calendar event type. |
| `calendarEventTypes.delete` | `ontraport.api.calendarEventTypes.delete` | `destructive` | Delete a calendar event type. |
| `calendarEventTypes.get` | `ontraport.api.calendarEventTypes.get` | `read` | Get a calendar event type. |
| `calendarEventTypes.list` | `ontraport.api.calendarEventTypes.list` | `read` | List calendar event types. |
| `calendarTemplates.create` | `ontraport.api.calendarTemplates.create` | `write` | Create a template for new calendar events. |
| `calendarTemplates.delete` | `ontraport.api.calendarTemplates.delete` | `destructive` | Delete a calendar template. |
| `calendarTemplates.get` | `ontraport.api.calendarTemplates.get` | `read` | Get a calendar template. |
| `calendarTemplates.list` | `ontraport.api.calendarTemplates.list` | `read` | List calendar templates. |
| `calendarTemplates.update` | `ontraport.api.calendarTemplates.update` | `write` | Change a calendar template.  |
| `channels.create` | `ontraport.api.channels.create` | `write` | Create an email or SMS channel and choose the inbox it feeds. |
| `channels.delete` | `ontraport.api.channels.delete` | `destructive` | Delete a channel, so its messages stop arriving. |
| `channels.deleteMany` | `ontraport.api.channels.deleteMany` | `destructive` | Delete several channels, so their messages stop arriving. |
| `channels.get` | `ontraport.api.channels.get` | `read` | Get an inbox channel. |
| `channels.list` | `ontraport.api.channels.list` | `read` | List inbox channels. |
| `channels.update` | `ontraport.api.channels.update` | `write` | Rename a channel. |
| `commissions.get` | `ontraport.api.commissions.get` | `read` | Get a partner commission. |
| `commissions.list` | `ontraport.api.commissions.list` | `read` | List partner commissions. |
| `contacts.create` | `ontraport.api.contacts.create` | `write` | Create a contact, even if the email address is already in use. contacts.saveOrUpdate avoids duplicates. The account's automations may message the customer. |
| `contacts.delete` | `ontraport.api.contacts.delete` | `destructive` | Delete a contact for good. |
| `contacts.deleteMany` | `ontraport.api.contacts.deleteMany` | `destructive` | Delete several contacts for good. |
| `contacts.get` | `ontraport.api.contacts.get` | `read` | Get a contact. |
| `contacts.list` | `ontraport.api.contacts.list` | `read` | List contacts. Choose fields with listFields and filter with condition or search. |
| `contacts.saveOrUpdate` | `ontraport.api.contacts.saveOrUpdate` | `write` | Update the contact with this email address, or create it. Empty text overwrites the saved value. The account's automations may message the customer. |
| `contacts.setConsent` | `ontraport.api.contacts.setConsent` | `destructive` | Stop bulk email or texts for a contact. The API can't opt anyone back in. |
| `contacts.update` | `ontraport.api.contacts.update` | `write` | Change fields of a contact, found by id or unique_id. Fields you leave out stay. The account's automations may message the customer. |
| `conversations.close` | `ontraport.api.conversations.close` | `write` | Close a conversation. |
| `conversations.create` | `ontraport.api.conversations.create` | `write` | Open a conversation with a contact in a channel. Send with conversations.saveDraft and conversations.send. |
| `conversations.delete` | `ontraport.api.conversations.delete` | `destructive` | Delete a conversation. |
| `conversations.deleteMany` | `ontraport.api.conversations.deleteMany` | `destructive` | Delete several conversations. |
| `conversations.get` | `ontraport.api.conversations.get` | `read` | Get a conversation. |
| `conversations.getCounts` | `ontraport.api.conversations.getCounts` | `read` | Count open, closed, unread and unassigned conversations of an inbox. |
| `conversations.list` | `ontraport.api.conversations.list` | `read` | List conversations. |
| `conversations.listMessages` | `ontraport.api.conversations.listMessages` | `read` | Read the messages of a conversation, newest first, 50 at a time. For older ones pass a date one second before the oldest you have. include_logs 0 leaves out activity entries. |
| `conversations.markRead` | `ontraport.api.conversations.markRead` | `write` | Mark a conversation as read for the user of this API key. |
| `conversations.markSpam` | `ontraport.api.conversations.markSpam` | `write` | Mark a conversation as spam. |
| `conversations.markUnread` | `ontraport.api.conversations.markUnread` | `write` | Mark an open conversation as unread for the user of this API key. |
| `conversations.open` | `ontraport.api.conversations.open` | `write` | Open a closed conversation again. |
| `conversations.saveDraft` | `ontraport.api.conversations.saveDraft` | `write` | Save your draft reply, to send later with conversations.send. base_version is the draft_version you last saw, or empty when there was none, so a newer draft isn't lost. The reply has the draft_version and review_token to send it. |
| `conversations.send` | `ontraport.api.conversations.send` | `destructive` | Send your saved draft to the contact by email or web chat. Check status in the reply: only queued means it was accepted. A retry with the same draft_version sends nothing twice. |
| `conversations.unmarkSpam` | `ontraport.api.conversations.unmarkSpam` | `write` | Mark a conversation as not spam. |
| `creditCards.get` | `ontraport.api.creditCards.get` | `read` | Get one saved card. Only its last four digits are returned. |
| `creditCards.list` | `ontraport.api.creditCards.list` | `read` | List contacts' saved cards, by their last four digits. |
| `creditCards.setDefault` | `ontraport.api.creditCards.setDefault` | `destructive` | Make a saved card the one a contact is charged on by default. |
| `customObjects.create` | `ontraport.api.customObjects.create` | `write` | Create a custom object record, even if one like it exists. It can start automations that send messages. The account's automations may message the customer. |
| `customObjects.saveOrUpdate` | `ontraport.api.customObjects.saveOrUpdate` | `write` | Update a custom object record that matches a unique field such as email, or create it. It can start automations that send messages. The account's automations may message the customer. |
| `customObjects.update` | `ontraport.api.customObjects.update` | `write` | Change fields of a custom object record, found by id or unique_id. Fields you leave out stay. It can start automations that send messages. The account's automations may message the customer. |
| `forms.get` | `ontraport.api.forms.get` | `read` | Get a form. |
| `forms.getHtml` | `ontraport.api.forms.getHtml` | `read` | Get the HTML of a form. |
| `forms.list` | `ontraport.api.forms.list` | `read` | List forms. |
| `forms.listBlocks` | `ontraport.api.forms.listBlocks` | `read` | List all form blocks with their IDs, 50 a page. |
| `forms.listBlocksByName` | `ontraport.api.forms.listBlocksByName` | `read` | List the block IDs of a form or landing page, by its name. |
| `forms.save` | `ontraport.api.forms.save` | `destructive` | Create an API form, or change one when id is sent. Submissions can tag people, start automations and email you. An empty list clears a setting. |
| `groups.delete` | `ontraport.api.groups.delete` | `destructive` | Delete a saved group. Its records stay. |
| `groups.get` | `ontraport.api.groups.get` | `read` | Get a saved group. |
| `groups.list` | `ontraport.api.groups.list` | `read` | List saved groups. |
| `inboxes.create` | `ontraport.api.inboxes.create` | `write` | Create an inbox and say who gets its conversations. |
| `inboxes.delete` | `ontraport.api.inboxes.delete` | `destructive` | Delete an inbox. Its conversations move to the default inbox. |
| `inboxes.deleteMany` | `ontraport.api.inboxes.deleteMany` | `destructive` | Delete several inboxes. Their conversations move to the default inbox. |
| `inboxes.get` | `ontraport.api.inboxes.get` | `read` | Get an inbox. |
| `inboxes.list` | `ontraport.api.inboxes.list` | `read` | List inboxes. |
| `inboxes.update` | `ontraport.api.inboxes.update` | `write` | Rename an inbox or change who gets its conversations. |
| `landingPages.get` | `ontraport.api.landingPages.get` | `read` | Get a landing page. |
| `landingPages.getHostedUrl` | `ontraport.api.landingPages.getHostedUrl` | `read` | Get the public address of a landing page. |
| `landingPages.list` | `ontraport.api.landingPages.list` | `read` | List landing pages. |
| `messages.create` | `ontraport.api.messages.create` | `write` | Save an email, SMS or task template. messages.send sends it. type is e-mail (HTML), template (ONTRAmail), sms or task. |
| `messages.get` | `ontraport.api.messages.get` | `read` | Get a message template. |
| `messages.list` | `ontraport.api.messages.list` | `read` | List message templates. |
| `messages.send` | `ontraport.api.messages.send` | `destructive` | Send a saved message or your own text by email or SMS to these records. It goes out right away. Ontraport reads a group_id of 0 as every record, so that is refused. |
| `messages.update` | `ontraport.api.messages.update` | `destructive` | Change a message template. Automations that use it send the new version. transactional_email 1 also reaches people who have unsubscribed. |
| `objects.addFields` | `ontraport.api.objects.addFields` | `write` | Add fields to a record type, in an existing section or a new one with this name. |
| `objects.addTags` | `ontraport.api.objects.addTags` | `write` | Add tags to the records with these IDs. Tags can start automations that send messages. |
| `objects.addTagsByName` | `ontraport.api.objects.addTagsByName` | `write` | Add tags by name to the records with these IDs. A tag that doesn't exist is created. Tags can start automations that send messages. |
| `objects.addTagsInBulk` | `ontraport.api.objects.addTagsInBulk` | `destructive` | Add tags to every record of a saved group. A condition or search narrows it. Tags can start automations that send messages. |
| `objects.addToSequences` | `ontraport.api.objects.addToSequences` | `destructive` | Add records to sequences, which then send their messages. |
| `objects.count` | `ontraport.api.objects.count` | `read` | Count records of an object type, all or by condition, search or group. |
| `objects.create` | `ontraport.api.objects.create` | `destructive` | Create a record of any object type, even if one like it exists. It can be a rule, message or price too, so it asks for approval. Use the operations of that type, or customObjects, where they exist. The account's automations may message the customer. |
| `objects.delete` | `ontraport.api.objects.delete` | `destructive` | Delete one record of any object type for good. |
| `objects.deleteField` | `ontraport.api.objects.deleteField` | `destructive` | Delete a field with its data in every record, or an empty section. |
| `objects.deleteMany` | `ontraport.api.objects.deleteMany` | `destructive` | Delete several records of any object type for good. |
| `objects.findByEmail` | `ontraport.api.objects.findByEmail` | `read` | Find record IDs by email address. all 1 returns every match, otherwise only the first. |
| `objects.get` | `ontraport.api.objects.get` | `read` | Get one record of any object type with all its fields. |
| `objects.getByUniqueId` | `ontraport.api.objects.getByUniqueId` | `read` | Get one record by its Unique ID, the code Ontraport makes for contacts and custom objects. |
| `objects.getFields` | `ontraport.api.objects.getFields` | `read` | List every field of an object type with its real name, label, type and options. Leave out objectID for all types, which is a large reply. |
| `objects.list` | `ontraport.api.objects.list` | `read` | List records of any object type, with your own choice of fields and conditions. |
| `objects.listByTag` | `ontraport.api.objects.listByTag` | `read` | List the records that carry a tag, by tag ID or name. |
| `objects.listSections` | `ontraport.api.objects.listSections` | `read` | List the sections of a record page with their fields and field options, or one section or field. |
| `objects.pause` | `ontraport.api.objects.pause` | `destructive` | Pause rules, sequences or sequence subscribers. objectID says which kind the IDs are, such as 5 for sequences and 6 for rules. |
| `objects.removeFromSequences` | `ontraport.api.objects.removeFromSequences` | `destructive` | Take records out of sequences, so no more of their messages go out. |
| `objects.removeTags` | `ontraport.api.objects.removeTags` | `write` | Remove tags from the records with these IDs. Tags can start automations that send messages. |
| `objects.removeTagsByName` | `ontraport.api.objects.removeTagsByName` | `write` | Remove tags by name from the records with these IDs. Unknown names are ignored. Tags can start automations that send messages. |
| `objects.removeTagsInBulk` | `ontraport.api.objects.removeTagsInBulk` | `destructive` | Remove tags from every record of a saved group. A condition or search narrows it. Tags can start automations that send messages. |
| `objects.saveOrUpdate` | `ontraport.api.objects.saveOrUpdate` | `destructive` | Update a record of any object type that matches a unique field such as email, or create it. It can be a rule, message or price too, so it asks for approval. Use the operations of that type, or customObjects, where they exist. The account's automations may message the customer. |
| `objects.subscribe` | `ontraport.api.objects.subscribe` | `destructive` | Add records to automations or sequences, which then run and can send messages. |
| `objects.unpause` | `ontraport.api.objects.unpause` | `destructive` | Start paused rules, sequences or sequence subscribers again, which can send messages. |
| `objects.unsubscribe` | `ontraport.api.objects.unsubscribe` | `destructive` | Take records out of automations or sequences, so they stop. |
| `objects.update` | `ontraport.api.objects.update` | `destructive` | Change fields of a record of any object type, found by id or unique_id. Fields you leave out stay. It can be a rule, message or price too, so it asks for approval. Use the operations of that type, or customObjects, where they exist. The account's automations may message the customer. |
| `objects.updateFields` | `ontraport.api.objects.updateFields` | `destructive` | Rename fields, change their options or type, or describe a section. Removing or replacing options affects records that use them. |
| `offers.create` | `ontraport.api.offers.create` | `write` | Save an offer: a set of products and prices to reuse in transactions. Names must be unique. |
| `offers.get` | `ontraport.api.offers.get` | `read` | Get an offer. |
| `offers.list` | `ontraport.api.offers.list` | `read` | List offers. |
| `offers.update` | `ontraport.api.offers.update` | `destructive` | Replace an offer's name, visibility or data. New transactions use the new prices. |
| `openOrders.get` | `ontraport.api.openOrders.get` | `read` | Get an open order (a running subscription or payment plan). |
| `openOrders.getDetails` | `ontraport.api.openOrders.getDetails` | `read` | Get an open order's products, prices, card and schedule. |
| `openOrders.list` | `ontraport.api.openOrders.list` | `read` | List open orders (running subscriptions and payment plans). |
| `openOrders.update` | `ontraport.api.openOrders.update` | `destructive` | Replace an open order's products, price or card. The next recurring charges use it. The account's automations may message the customer. |
| `orders.delete` | `ontraport.api.orders.delete` | `destructive` | Delete an order. Ontraport hides it as a past order. |
| `orders.deleteMany` | `ontraport.api.orders.deleteMany` | `destructive` | Delete several orders. Ontraport hides them as past orders. |
| `orders.get` | `ontraport.api.orders.get` | `read` | Get an order. |
| `orders.list` | `ontraport.api.orders.list` | `read` | List orders. |
| `products.create` | `ontraport.api.products.create` | `write` | Create a product to sell through forms and transactions. |
| `products.delete` | `ontraport.api.products.delete` | `destructive` | Delete a product. |
| `products.deleteMany` | `ontraport.api.products.deleteMany` | `destructive` | Delete several products. |
| `products.get` | `ontraport.api.products.get` | `read` | Get a product. |
| `products.list` | `ontraport.api.products.list` | `read` | List products. |
| `products.update` | `ontraport.api.products.update` | `destructive` | Change a product's price or name. Ontraport needs the name every time, so repeat the old one to keep it. |
| `purchaseLogs.get` | `ontraport.api.purchaseLogs.get` | `read` | Get a purchase log entry. |
| `purchaseLogs.list` | `ontraport.api.purchaseLogs.list` | `read` | List purchase log entries. |
| `purchases.get` | `ontraport.api.purchases.get` | `read` | Get a purchase. |
| `purchases.list` | `ontraport.api.purchases.list` | `read` | List purchases. |
| `rules.create` | `ontraport.api.rules.create` | `destructive` | Create a rule that is live right away. events, conditions and actions use Ontraport's own names, such as Contact_added_to_campaign(1). |
| `rules.delete` | `ontraport.api.rules.delete` | `destructive` | Delete a rule for good. |
| `rules.deleteMany` | `ontraport.api.rules.deleteMany` | `destructive` | Delete several rules for good. |
| `rules.get` | `ontraport.api.rules.get` | `read` | Get an automation rule. |
| `rules.list` | `ontraport.api.rules.list` | `read` | List automation rules. |
| `rules.update` | `ontraport.api.rules.update` | `destructive` | Change a rule, or pause it with pause 1. Each value you send replaces the old one. |
| `siteMembers.get` | `ontraport.api.siteMembers.get` | `read` | Get a site member. |
| `siteMembers.list` | `ontraport.api.siteMembers.list` | `read` | List site members. |
| `sites.get` | `ontraport.api.sites.get` | `read` | Get a membership site. |
| `sites.list` | `ontraport.api.sites.list` | `read` | List membership sites. |
| `spamConversations.get` | `ontraport.api.spamConversations.get` | `read` | Get a conversation marked as spam. |
| `spamConversations.list` | `ontraport.api.spamConversations.list` | `read` | List conversations marked as spam. |
| `spamConversations.restore` | `ontraport.api.spamConversations.restore` | `write` | Take conversations off the spam list, so they return to their inboxes. |
| `tags.create` | `ontraport.api.tags.create` | `write` | Create a tag for contacts, or for a custom object with object_type_id. |
| `tags.delete` | `ontraport.api.tags.delete` | `destructive` | Delete a tag and take it off every record. |
| `tags.deleteMany` | `ontraport.api.tags.deleteMany` | `destructive` | Delete several tags and take them off every record. |
| `tags.get` | `ontraport.api.tags.get` | `read` | Get a tag. |
| `tags.list` | `ontraport.api.tags.list` | `read` | List tags with their IDs. |
| `tags.rename` | `ontraport.api.tags.rename` | `write` | Rename a tag on every record that has it. |
| `tagSubscribers.get` | `ontraport.api.tagSubscribers.get` | `read` | Get a record that carries a tag. |
| `tagSubscribers.list` | `ontraport.api.tagSubscribers.list` | `read` | List records that carry a tag. |
| `tasks.assign` | `ontraport.api.tasks.assign` | `write` | Give a saved task message to your team for one or more records. The task owner may be notified. |
| `tasks.cancel` | `ontraport.api.tasks.cancel` | `write` | Cancel tasks. |
| `tasks.complete` | `ontraport.api.tasks.complete` | `write` | Complete tasks, with an outcome and a follow-up task if you like. An outcome can start automations. data can also set the record's fields, as task_form_<field>. The account's automations may message the customer. |
| `tasks.get` | `ontraport.api.tasks.get` | `read` | Get a task. |
| `tasks.list` | `ontraport.api.tasks.list` | `read` | List tasks. |
| `tasks.reschedule` | `ontraport.api.tasks.reschedule` | `write` | Move a task to another date and time. |
| `tasks.update` | `ontraport.api.tasks.update` | `write` | Change a task's owner, due date or status: 0 pending, 1 complete, 2 cancelled. The account's automations may message the customer. |
| `transactions.charge` | `ontraport.api.transactions.charge` | `destructive` | Charge a contact's saved card, or a card token, for products now. A coupon code goes in offer.coupon. result_code 1 in the reply means it worked. A declined charge opens an order that is charged again, unless create_open_order_on_decline is false. The account's automations may message the customer. |
| `transactions.createInvoice` | `ontraport.api.transactions.createInvoice` | `destructive` | Create an invoice for a contact. send_invoice true emails it with a payment page. The account's automations may message the customer. |
| `transactions.get` | `ontraport.api.transactions.get` | `read` | Get a transaction. |
| `transactions.list` | `ontraport.api.transactions.list` | `read` | List transactions. |
| `transactions.listInvoicePayments` | `ontraport.api.transactions.listInvoicePayments` | `read` | List every payment, refund and declined attempt of an invoice. status 0 is money received, and refunds are negative. |
| `transactions.log` | `ontraport.api.transactions.log` | `destructive` | Record a payment that was taken elsewhere, without charging anyone. An invoice can go to the contact unless invoice_template is -1. The account's automations may message the customer. |
| `transactions.markDeclined` | `ontraport.api.transactions.markDeclined` | `destructive` | Mark a transaction as declined. The account's automations may message the customer. |
| `transactions.markPaid` | `ontraport.api.transactions.markPaid` | `destructive` | Mark a transaction as paid, without charging anyone. type: 0 card, 1 bank transfer, 2 card offline, 3 check, 4 other. The account's automations may message the customer. |
| `transactions.payInvoice` | `ontraport.api.transactions.payInvoice` | `destructive` | Pay an open invoice with a contact's saved card, the default one unless cc_id is sent, or with a card token. The account's automations may message the customer. |
| `transactions.refund` | `ontraport.api.transactions.refund` | `destructive` | Refund transactions to the customer. The account's automations may message the customer. |
| `transactions.rerun` | `ontraport.api.transactions.rerun` | `destructive` | Charge transactions again, for example after a declined card. The account's automations may message the customer. |
| `transactions.rerunCommissions` | `ontraport.api.transactions.rerunCommissions` | `destructive` | Work out partner commissions again for transactions. |
| `transactions.resendInvoice` | `ontraport.api.transactions.resendInvoice` | `destructive` | Send the invoices of transactions to the customer again. |
| `transactions.sendToCollections` | `ontraport.api.transactions.sendToCollections` | `destructive` | Mark a transaction as in collections. The account's automations may message the customer. |
| `transactions.void` | `ontraport.api.transactions.void` | `destructive` | Void transactions that have not settled yet. The account's automations may message the customer. |
| `transactions.writeOff` | `ontraport.api.transactions.writeOff` | `destructive` | Write off transactions you no longer expect to be paid. The account's automations may message the customer. |
| `webhookLogs.get` | `ontraport.api.webhookLogs.get` | `read` | Get a webhook delivery, with its custom request header values hidden. |
| `webhookLogs.list` | `ontraport.api.webhookLogs.list` | `read` | List webhook deliveries, with their custom request header values hidden. |
| `webhooks.get` | `ontraport.api.webhooks.get` | `read` | Get a webhook, with its custom header values hidden. |
| `webhooks.list` | `ontraport.api.webhooks.list` | `read` | List webhooks, with their custom header values hidden. |
| `webhooks.subscribe` | `ontraport.api.webhooks.subscribe` | `destructive` | Send an event to an address from now on. Contact data leaves Ontraport unsigned. event names look like object_create(0) or sub_tag(1). |
| `webhooks.unsubscribe` | `ontraport.api.webhooks.unsubscribe` | `destructive` | Stop a webhook for good. |

## Auth

Create an API key under **Administration > Integrations > Ontraport API Instructions and Key Manager**, and copy its App ID too.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ontraport

## License

Apache-2.0
