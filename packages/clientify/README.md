# @corsair-dev/clientify

Work with contacts, companies, deals, quotes, tasks, products and WhatsApp conversations in Clientify, the CRM for small businesses.

## Install

```bash
pnpm add @corsair-dev/clientify
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `aiAgents.get` | `clientify.api.aiAgents.get` | `read` | Read one AI agent. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `aiAgents.list` | `clientify.api.aiAgents.list` | `read` | List the AI agents that can answer in the inbox. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `automations.get` | `clientify.api.automations.get` | `read` | Read one automation. |
| `automations.list` | `clientify.api.automations.list` | `read` | List the automations with their status. |
| `calls.delete` | `clientify.api.calls.delete` | `destructive` | Delete a recorded call. |
| `calls.get` | `clientify.api.calls.get` | `read` | Read one call. |
| `calls.list` | `clientify.api.calls.list` | `read` | List the calls. |
| `calls.log` | `clientify.api.calls.log` | `write` | Record a call that already took place, by the phone number of the contact. It does not call anybody. The account's own automations may then message the customer. |
| `calls.update` | `clientify.api.calls.update` | `write` | Change a recorded call. |
| `campaigns.get` | `clientify.api.campaigns.get` | `read` | Read one email campaign with its results. |
| `campaigns.list` | `clientify.api.campaigns.list` | `read` | List the email campaigns. |
| `campaigns.listRecipients` | `clientify.api.campaigns.listRecipients` | `read` | List who got a campaign, and who opened or clicked it. |
| `channels.getForwarding` | `clientify.api.channels.getForwarding` | `read` | Read whether a channel forwards its messages to an address. Of the address only the host shows. Clientify stops forwarding after 5 failed deliveries in an hour. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `channels.list` | `clientify.api.channels.list` | `read` | List the inbox channels: WhatsApp, Instagram, Messenger, email and more. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `channels.listTemplates` | `clientify.api.channels.listTemplates` | `read` | List the approved message templates of a channel. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `channels.setForwarding` | `clientify.api.channels.setForwarding` | `destructive` | Forward every message of a channel to an address from now on, or stop it with null. The deliveries carry no signature. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `companies.addAddress` | `clientify.api.companies.addAddress` | `write` | Add an address to a company. |
| `companies.addEmail` | `clientify.api.companies.addEmail` | `write` | Add an email address to a company. |
| `companies.addNote` | `clientify.api.companies.addNote` | `write` | Add a note to a company. Only the team sees it. |
| `companies.addPhone` | `clientify.api.companies.addPhone` | `write` | Add a phone number to a company. |
| `companies.addTag` | `clientify.api.companies.addTag` | `write` | Put a tag on a company. The account's own automations may then message the customer. |
| `companies.addWebsite` | `clientify.api.companies.addWebsite` | `write` | Add a website to a company. |
| `companies.create` | `clientify.api.companies.create` | `write` | Create a company. Look with companies.list first. |
| `companies.delete` | `clientify.api.companies.delete` | `destructive` | Delete a company. It cannot be undone. Clientify does not say what happens to its contacts and deals. |
| `companies.deleteAddress` | `clientify.api.companies.deleteAddress` | `destructive` | Delete an address of a company. |
| `companies.deleteCustomValue` | `clientify.api.companies.deleteCustomValue` | `destructive` | Empty a custom field of a company. |
| `companies.deleteEmail` | `clientify.api.companies.deleteEmail` | `destructive` | Delete an email address of a company. |
| `companies.deletePhone` | `clientify.api.companies.deletePhone` | `destructive` | Delete a phone number of a company. |
| `companies.deleteWebsite` | `clientify.api.companies.deleteWebsite` | `destructive` | Delete a website of a company. |
| `companies.get` | `clientify.api.companies.get` | `read` | Read one company with its contact details, tags and custom fields. |
| `companies.list` | `clientify.api.companies.list` | `read` | List the companies, and search them by name or tax number with query. |
| `companies.listAddresses` | `clientify.api.companies.listAddresses` | `read` | List the addresses of a company. |
| `companies.listCustomValues` | `clientify.api.companies.listCustomValues` | `read` | List the custom field values of a company. |
| `companies.listDeals` | `clientify.api.companies.listDeals` | `read` | List the deals of a company. |
| `companies.listEmails` | `clientify.api.companies.listEmails` | `read` | List the email addresses of a company. |
| `companies.listEmployees` | `clientify.api.companies.listEmployees` | `read` | List the people who work at a company. |
| `companies.listHistory` | `clientify.api.companies.listHistory` | `read` | List the history of a company: notes, calls, emails and changes. |
| `companies.listMeetings` | `clientify.api.companies.listMeetings` | `read` | List the meetings of a company. |
| `companies.listPhones` | `clientify.api.companies.listPhones` | `read` | List the phone numbers of a company. |
| `companies.listTags` | `clientify.api.companies.listTags` | `read` | List the tags of a company. |
| `companies.listTasks` | `clientify.api.companies.listTasks` | `read` | List the tasks of a company. |
| `companies.listWebsites` | `clientify.api.companies.listWebsites` | `read` | List the websites of a company. |
| `companies.logCall` | `clientify.api.companies.logCall` | `write` | Record a call with a company that already took place. It does not call anybody. The account's own automations may then message the customer. |
| `companies.removeTag` | `clientify.api.companies.removeTag` | `write` | Take a tag off a company. |
| `companies.setCustomValue` | `clientify.api.companies.setCustomValue` | `write` | Fill in a custom field of a company. customFields.list has the names. An automation of the account can wait for a field to get a value and then message the customer. |
| `companies.update` | `clientify.api.companies.update` | `write` | Change the name, size or owner of a company. The rest has operations of its own. |
| `companies.updateAddress` | `clientify.api.companies.updateAddress` | `write` | Change an address of a company. |
| `companies.updateEmail` | `clientify.api.companies.updateEmail` | `write` | Change an email address of a company. |
| `companies.updatePhone` | `clientify.api.companies.updatePhone` | `write` | Change a phone number of a company. |
| `companies.updateWebsite` | `clientify.api.companies.updateWebsite` | `write` | Change a website of a company. |
| `companyTags.create` | `clientify.api.companyTags.create` | `write` | Create a company tag. |
| `companyTags.delete` | `clientify.api.companyTags.delete` | `destructive` | Delete a company tag from the account. It comes off every record that has it, and automations that start on it stop. |
| `companyTags.list` | `clientify.api.companyTags.list` | `read` | List the tags for companies. |
| `companyTags.update` | `clientify.api.companyTags.update` | `write` | Rename a company tag, everywhere it is used. |
| `contacts.addAddress` | `clientify.api.contacts.addAddress` | `write` | Add an address to a contact. |
| `contacts.addCompany` | `clientify.api.contacts.addCompany` | `write` | Link a contact to one more company, with their job there. |
| `contacts.addEmail` | `clientify.api.contacts.addEmail` | `write` | Add an email address to a contact. |
| `contacts.addNote` | `clientify.api.contacts.addNote` | `write` | Add a note to a contact. Only the team sees it. |
| `contacts.addPhone` | `clientify.api.contacts.addPhone` | `write` | Add a phone number to a contact. |
| `contacts.addTag` | `clientify.api.contacts.addTag` | `write` | Put a tag on a contact. The account's own automations may then message the customer. |
| `contacts.addWebsite` | `clientify.api.contacts.addWebsite` | `write` | Add a website to a contact. |
| `contacts.create` | `clientify.api.contacts.create` | `write` | Create a contact. Look with contacts.list first, because Clientify does not say what happens when the email exists. Consent and unsubscribing are set with contacts.setConsent. The account's own automations may then message the customer. |
| `contacts.delete` | `clientify.api.contacts.delete` | `destructive` | Delete a contact. It goes to the trash of Clientify. |
| `contacts.deleteAddress` | `clientify.api.contacts.deleteAddress` | `destructive` | Delete an address of a contact. |
| `contacts.deleteCustomValue` | `clientify.api.contacts.deleteCustomValue` | `destructive` | Empty a custom field of a contact. |
| `contacts.deleteEmail` | `clientify.api.contacts.deleteEmail` | `destructive` | Delete an email address of a contact. |
| `contacts.deletePhone` | `clientify.api.contacts.deletePhone` | `destructive` | Delete a phone number of a contact. |
| `contacts.deleteWebsite` | `clientify.api.contacts.deleteWebsite` | `destructive` | Delete a website of a contact. |
| `contacts.get` | `clientify.api.contacts.get` | `read` | Read one contact with emails, phones, addresses, tags, custom fields and deals. |
| `contacts.list` | `clientify.api.contacts.list` | `read` | List the contacts, and search them by name, email, phone or tax number with query. |
| `contacts.listAddresses` | `clientify.api.contacts.listAddresses` | `read` | List the addresses of a contact. |
| `contacts.listAttachments` | `clientify.api.contacts.listAttachments` | `read` | List the files of a contact. |
| `contacts.listAutomations` | `clientify.api.contacts.listAutomations` | `read` | List the automations a contact is in. |
| `contacts.listCompanies` | `clientify.api.contacts.listCompanies` | `read` | List the other companies a contact works for. |
| `contacts.listCustomValues` | `clientify.api.contacts.listCustomValues` | `read` | List the custom field values of a contact. |
| `contacts.listDeals` | `clientify.api.contacts.listDeals` | `read` | List the deals of a contact. |
| `contacts.listEmails` | `clientify.api.contacts.listEmails` | `read` | List the email addresses of a contact. |
| `contacts.listHistory` | `clientify.api.contacts.listHistory` | `read` | List the history of a contact: notes, calls, emails and changes. |
| `contacts.listMeetings` | `clientify.api.contacts.listMeetings` | `read` | List the meetings of a contact. |
| `contacts.listPhoneNumbers` | `clientify.api.contacts.listPhoneNumbers` | `read` | List phone numbers with the contacts they belong to, and search them with query. |
| `contacts.listPhones` | `clientify.api.contacts.listPhones` | `read` | List the phone numbers of a contact. |
| `contacts.listSources` | `clientify.api.contacts.listSources` | `read` | List the sources a contact can come from. |
| `contacts.listStatuses` | `clientify.api.contacts.listStatuses` | `read` | List the statuses a contact can have. |
| `contacts.listTags` | `clientify.api.contacts.listTags` | `read` | List the tags of a contact. |
| `contacts.listTasks` | `clientify.api.contacts.listTasks` | `read` | List the tasks of a contact. |
| `contacts.listTypes` | `clientify.api.contacts.listTypes` | `read` | List the types a contact can have. |
| `contacts.listWebsites` | `clientify.api.contacts.listWebsites` | `read` | List the websites of a contact. |
| `contacts.logCall` | `clientify.api.contacts.logCall` | `write` | Record a call with a contact that already took place. It does not call anybody. The account's own automations may then message the customer. |
| `contacts.merge` | `clientify.api.contacts.merge` | `destructive` | Put 2 to 5 records of the same person together. The first one stays, or the first that came from paid ads. It gets the emails, phones, deals, tasks and notes of the others, and they stay there even when a record is taken out of the trash again. The others go to the trash for 30 days. |
| `contacts.removeCompany` | `clientify.api.contacts.removeCompany` | `write` | Take the link between a contact and one of their other companies away. |
| `contacts.removeTag` | `clientify.api.contacts.removeTag` | `write` | Take a tag off a contact. |
| `contacts.setConsent` | `clientify.api.contacts.setConsent` | `destructive` | Record whether a contact accepts the use of their data, and whether they get emails and WhatsApp messages. Taking off unsubscribed lets campaigns reach them again, so do it only when they asked for it. |
| `contacts.setCustomValue` | `clientify.api.contacts.setCustomValue` | `write` | Fill in a custom field of a contact. customFields.list has the names. An automation of the account can wait for a field to get a value and then message the customer. |
| `contacts.setOwner` | `clientify.api.contacts.setOwner` | `write` | Give a contact to another user of the account. |
| `contacts.setStatus` | `clientify.api.contacts.setStatus` | `destructive` | Give a contact another status, such as customer or lost. Automations of the account can start on it and message the contact. |
| `contacts.update` | `clientify.api.contacts.update` | `write` | Change the details of a contact. What you leave out stays. Emails, phones, addresses, websites, tags and the status have operations of their own. An automation can wait for a field to get a value and then message the contact. |
| `contacts.updateAddress` | `clientify.api.contacts.updateAddress` | `write` | Change an address of a contact. |
| `contacts.updateEmail` | `clientify.api.contacts.updateEmail` | `write` | Change an email address of a contact. |
| `contacts.updatePhone` | `clientify.api.contacts.updatePhone` | `write` | Change a phone number of a contact. |
| `contacts.updateWebsite` | `clientify.api.contacts.updateWebsite` | `write` | Change a website of a contact. |
| `contactTags.create` | `clientify.api.contactTags.create` | `write` | Create a contact tag. |
| `contactTags.delete` | `clientify.api.contactTags.delete` | `destructive` | Delete a contact tag from the account. It comes off every record that has it, and automations that start on it stop. |
| `contactTags.list` | `clientify.api.contactTags.list` | `read` | List the tags for contacts. |
| `contactTags.update` | `clientify.api.contactTags.update` | `write` | Rename a contact tag, everywhere it is used. |
| `conversations.addNote` | `clientify.api.conversations.addNote` | `write` | Add a note to a conversation. Only the team sees it. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.addTags` | `clientify.api.conversations.addTags` | `write` | Put inbox tags on a conversation. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.assign` | `clientify.api.conversations.assign` | `write` | Give a conversation to a user with a seat in the inbox. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.close` | `clientify.api.conversations.close` | `destructive` | Close a conversation. A bot or AI agent in it stops. Each channel can be set to send the customer a survey about the conversation when it is closed, and to let an AI rate it. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.get` | `clientify.api.conversations.get` | `read` | Read one conversation. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.launchAgent` | `clientify.api.conversations.launchAgent` | `destructive` | Let an AI agent take over a conversation. It tries to answer the last message of the customer at once. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.launchChatbot` | `clientify.api.conversations.launchChatbot` | `destructive` | Let a chatbot take over a conversation from its first step. It messages the customer at once. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.list` | `clientify.api.conversations.list` | `read` | List the conversations of the inbox. 15 come back unless you ask for more, up to 100. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.listMessages` | `clientify.api.conversations.listMessages` | `read` | List the messages of a conversation. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.listSavedReplies` | `clientify.api.conversations.listSavedReplies` | `read` | List the saved replies of the team. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.listTags` | `clientify.api.conversations.listTags` | `read` | List the inbox tags. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.markRead` | `clientify.api.conversations.markRead` | `write` | Mark a conversation as read or unread for the team. The customer sees nothing of it. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.removeTag` | `clientify.api.conversations.removeTag` | `write` | Take an inbox tag off a conversation. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.reopen` | `clientify.api.conversations.reopen` | `write` | Open a conversation again. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.sendMessage` | `clientify.api.conversations.sendMessage` | `destructive` | Send a message to the customer in a conversation, at once or at programed_date_time. The bot or AI agent of the conversation stops when a person answers. Outside of 24 hours after the last message of the customer, WhatsApp takes only an approved template. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.setBot` | `clientify.api.conversations.setBot` | `destructive` | Stop the bot or AI agent of a conversation, or let it answer the customer again. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.setFavorite` | `clientify.api.conversations.setFavorite` | `write` | Mark a conversation as a favorite, or take the mark away. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.setSpam` | `clientify.api.conversations.setSpam` | `write` | Mark a conversation as spam, which takes it out of the usual list, or take the mark away. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.snooze` | `clientify.api.conversations.snooze` | `write` | Put a conversation away until a time. It then opens by itself. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `conversations.start` | `clientify.api.conversations.start` | `destructive` | Open a WhatsApp conversation with a contact and send the first message. A template can cost money for each conversation. 10 a minute and 500 a day are allowed. Outside of 24 hours after the last message of the customer, WhatsApp takes only an approved template. It needs the Advanced API add-on, and 60 of these calls are allowed per minute. |
| `customFields.create` | `clientify.api.customFields.create` | `write` | Create a custom field. |
| `customFields.delete` | `clientify.api.customFields.delete` | `destructive` | Delete a custom field. The values on every record can go with it. |
| `customFields.get` | `clientify.api.customFields.get` | `read` | Read one custom field. |
| `customFields.list` | `clientify.api.customFields.list` | `read` | List the custom fields of contacts, companies, deals and more. |
| `customFields.update` | `clientify.api.customFields.update` | `write` | Change the name, help or choices of a custom field. Clientify does not say what happens to saved values when a choice goes away. |
| `deals.addNote` | `clientify.api.deals.addNote` | `write` | Add a note to a deal. Only the team sees it. |
| `deals.addProduct` | `clientify.api.deals.addProduct` | `write` | Add a product to a deal. |
| `deals.addTag` | `clientify.api.deals.addTag` | `write` | Put a tag on a deal. The account's own automations may then message the customer. |
| `deals.close` | `clientify.api.deals.close` | `destructive` | Close a deal as won or lost. Automations of the account may start on it. |
| `deals.create` | `clientify.api.deals.create` | `write` | Create a deal. It enters the first stage of its pipeline unless you name one. The account's own automations may then message the customer. |
| `deals.delete` | `clientify.api.deals.delete` | `destructive` | Delete a deal. |
| `deals.deleteCustomValue` | `clientify.api.deals.deleteCustomValue` | `destructive` | Empty a custom field of a deal. |
| `deals.get` | `clientify.api.deals.get` | `read` | Read one deal with its contact, products, stage and custom fields. |
| `deals.list` | `clientify.api.deals.list` | `read` | List the deals with their total amount, and search them by name, contact or company with query. At most 100 on a page. |
| `deals.listCompanies` | `clientify.api.deals.listCompanies` | `read` | List the companies of a deal. |
| `deals.listContacts` | `clientify.api.deals.listContacts` | `read` | List the contacts of a deal. |
| `deals.listCustomValues` | `clientify.api.deals.listCustomValues` | `read` | List the custom field values of a deal. |
| `deals.listHistory` | `clientify.api.deals.listHistory` | `read` | List the history of a deal: notes, calls, emails and changes. |
| `deals.listMeetings` | `clientify.api.deals.listMeetings` | `read` | List the meetings about a deal. |
| `deals.listProducts` | `clientify.api.deals.listProducts` | `read` | List the products of a deal, with quantity and discount. |
| `deals.listTags` | `clientify.api.deals.listTags` | `read` | List the tags of a deal. |
| `deals.logCall` | `clientify.api.deals.logCall` | `write` | Record a call about a deal that already took place. It does not call anybody. The account's own automations may then message the customer. |
| `deals.move` | `clientify.api.deals.move` | `destructive` | Move a deal to another stage or pipeline. Automations of the account often start on a new stage and can message the customer. |
| `deals.removeProduct` | `clientify.api.deals.removeProduct` | `destructive` | Take a product out of a deal. |
| `deals.removeTag` | `clientify.api.deals.removeTag` | `write` | Take a tag off a deal. |
| `deals.setCustomValue` | `clientify.api.deals.setCustomValue` | `write` | Fill in a custom field of a deal. customFields.list has the names. An automation of the account can wait for a field to get a value and then message the customer. |
| `deals.update` | `clientify.api.deals.update` | `write` | Change the details of a deal. What you leave out stays. Clientify does not say whether products and linked contacts replace the saved ones, so send all of them. deals.move changes the stage and deals.close ends the deal. An owner that Clientify does not know changes nothing. |
| `deals.updateProduct` | `clientify.api.deals.updateProduct` | `write` | Change the quantity or discount of a product in a deal. |
| `dealSources.create` | `clientify.api.dealSources.create` | `write` | Create a deal source. |
| `dealSources.delete` | `clientify.api.dealSources.delete` | `destructive` | Delete a deal source from the account. Clientify does not say what happens to the records that use it. |
| `dealSources.list` | `clientify.api.dealSources.list` | `read` | List the sources of deals. |
| `dealSources.update` | `clientify.api.dealSources.update` | `write` | Rename a deal source, everywhere it is used. |
| `dealTags.create` | `clientify.api.dealTags.create` | `write` | Create a deal tag. |
| `dealTags.delete` | `clientify.api.dealTags.delete` | `destructive` | Delete a deal tag from the account. It comes off every record that has it, and automations that start on it stop. |
| `dealTags.list` | `clientify.api.dealTags.list` | `read` | List the tags for deals. |
| `dealTags.update` | `clientify.api.dealTags.update` | `write` | Rename a deal tag, everywhere it is used. |
| `emailTemplates.create` | `clientify.api.emailTemplates.create` | `write` | Create an email template. It sends nothing. |
| `emailTemplates.createCategory` | `clientify.api.emailTemplates.createCategory` | `write` | Create a category for templates, or get the one that has this name. |
| `emailTemplates.createFolder` | `clientify.api.emailTemplates.createFolder` | `write` | Create a folder for templates. |
| `emailTemplates.delete` | `clientify.api.emailTemplates.delete` | `destructive` | Delete an email template. Clientify does not say what happens to automations that use it. |
| `emailTemplates.get` | `clientify.api.emailTemplates.get` | `read` | Read one template with its text. |
| `emailTemplates.list` | `clientify.api.emailTemplates.list` | `read` | List the email and WhatsApp templates. The ID of one is what automations and quotes.send take. |
| `emailTemplates.listCategories` | `clientify.api.emailTemplates.listCategories` | `read` | List the categories for templates. |
| `emailTemplates.listFolders` | `clientify.api.emailTemplates.listFolders` | `read` | List the folders for templates. |
| `emailTemplates.update` | `clientify.api.emailTemplates.update` | `destructive` | Change an email template. Automations that use it send the new text from then on. |
| `forms.get` | `clientify.api.forms.get` | `read` | Read one web form or chatbot. |
| `forms.list` | `clientify.api.forms.list` | `read` | List the web forms and chatbots that collect contacts. |
| `integrations.get` | `clientify.api.integrations.get` | `read` | Read whether one connection works. |
| `integrations.list` | `clientify.api.integrations.list` | `read` | List the connections to other tools and whether they work. |
| `lossReasons.create` | `clientify.api.lossReasons.create` | `write` | Create a reason for a lost deal. |
| `lossReasons.delete` | `clientify.api.lossReasons.delete` | `destructive` | Delete a reason for a lost deal from the account. Clientify does not say what happens to the records that use it. |
| `lossReasons.list` | `clientify.api.lossReasons.list` | `read` | List the reasons why deals are lost. |
| `lossReasons.update` | `clientify.api.lossReasons.update` | `write` | Rename a reason for a lost deal, everywhere it is used. |
| `notes.list` | `clientify.api.notes.list` | `read` | List the notes of the account, the newest first, with the contact, company or deal they belong to. |
| `orders.create` | `clientify.api.orders.create` | `write` | Record an order from a shop. It is a record in Clientify and charges nobody. The account's own automations may then message the customer. |
| `orders.delete` | `clientify.api.orders.delete` | `destructive` | Delete a recorded shop order. |
| `orders.get` | `clientify.api.orders.get` | `read` | Read one shop order. |
| `orders.list` | `clientify.api.orders.list` | `read` | List the shop orders. |
| `orders.update` | `clientify.api.orders.update` | `write` | Change a recorded shop order. The account's own automations may then message the customer. |
| `pipelines.create` | `clientify.api.pipelines.create` | `write` | Create a pipeline. |
| `pipelines.createStage` | `clientify.api.pipelines.createStage` | `write` | Add a stage to a pipeline. |
| `pipelines.delete` | `clientify.api.pipelines.delete` | `destructive` | Delete a pipeline. Clientify does not say what happens to its deals. |
| `pipelines.deleteStage` | `clientify.api.pipelines.deleteStage` | `destructive` | Delete a stage of a pipeline. In the app Clientify asks which stage its deals go to. The API has no field for that and does not say what happens to them, so move the deals with deals.move first. |
| `pipelines.get` | `clientify.api.pipelines.get` | `read` | Read one pipeline. |
| `pipelines.list` | `clientify.api.pipelines.list` | `read` | List the pipelines. |
| `pipelines.listStages` | `clientify.api.pipelines.listStages` | `read` | List the stages of the pipelines, with their chance of winning. |
| `pipelines.update` | `clientify.api.pipelines.update` | `write` | Rename a pipeline. |
| `pipelines.updateStage` | `clientify.api.pipelines.updateStage` | `write` | Change the name, order or chance of winning of a stage. |
| `products.create` | `clientify.api.products.create` | `write` | Create a product or service. |
| `products.delete` | `clientify.api.products.delete` | `destructive` | Delete a product. Clientify refuses it while a quote or a deal uses the product. |
| `products.get` | `clientify.api.products.get` | `read` | Read one product. |
| `products.list` | `clientify.api.products.list` | `read` | List the products and services, and search them. Clientify returns an empty list for a filter it does not know. |
| `products.listCategories` | `clientify.api.products.listCategories` | `read` | List the product categories. A subcategory names its category in parent. |
| `products.update` | `clientify.api.products.update` | `write` | Change a product, also its price. Quotes and deals that exist keep what they say, as far as Clientify documents it. |
| `proposals.get` | `clientify.api.proposals.get` | `read` | Read one proposal. |
| `proposals.list` | `clientify.api.proposals.list` | `read` | List the proposals, the newest first. |
| `quotes.accept` | `clientify.api.quotes.accept` | `destructive` | Mark a quote as accepted by the customer. It also changes the deal of the quote when the quote says so, and starts the automations of the account for a new quote status. |
| `quotes.cancel` | `clientify.api.quotes.cancel` | `destructive` | Cancel a quote. It also changes the deal of the quote when the quote says so. |
| `quotes.create` | `clientify.api.quotes.create` | `write` | Create a quote with its lines. Nobody gets it until quotes.send or quotes.publish. A user can create 1,000 a month. |
| `quotes.delete` | `clientify.api.quotes.delete` | `destructive` | Delete a quote. |
| `quotes.get` | `clientify.api.quotes.get` | `read` | Read one quote with its lines, taxes and total. Links to its public page and PDF are left out, because whoever has one may be able to accept the quote. |
| `quotes.getStats` | `clientify.api.quotes.getStats` | `read` | Read totals over the quotes. |
| `quotes.list` | `clientify.api.quotes.list` | `read` | List the quotes, which Clientify calls presupuestos or budgets. A wrong name in order_by makes the request fail. |
| `quotes.markPaid` | `clientify.api.quotes.markPaid` | `destructive` | Mark a quote as paid. It takes no money. A quote that is paid already gives an error. It also changes the deal of the quote when the quote says so, and starts the automations of the account for a new quote status. |
| `quotes.publish` | `clientify.api.quotes.publish` | `destructive` | Publish a quote. It also changes the deal of the quote when the quote says so. |
| `quotes.reject` | `clientify.api.quotes.reject` | `destructive` | Mark a quote as rejected by the customer. It also changes the deal of the quote when the quote says so, and starts the automations of the account for a new quote status. |
| `quotes.send` | `clientify.api.quotes.send` | `destructive` | Email a quote to a customer, or send it by WhatsApp with inbox_channel_id. It is sent in the name of owner, at once or at programed_date_time. The quote then has the status sent, also one that was rejected or cancelled. An accepted or paid one keeps its status. |
| `quotes.setDraft` | `clientify.api.quotes.setDraft` | `destructive` | Set a quote back to draft. It also changes the deal of the quote when the quote says so. |
| `quotes.setPending` | `clientify.api.quotes.setPending` | `destructive` | Set a quote back to pending. It also changes the deal of the quote when the quote says so. |
| `quotes.update` | `clientify.api.quotes.update` | `destructive` | Change a quote. New lines replace all the old ones. A customer who has the quote already sees a different one than before. |
| `sectors.create` | `clientify.api.sectors.create` | `write` | Create a company sector. |
| `sectors.delete` | `clientify.api.sectors.delete` | `destructive` | Delete a company sector from the account. Clientify does not say what happens to the records that use it. |
| `sectors.list` | `clientify.api.sectors.list` | `read` | List the company sectors. |
| `sectors.update` | `clientify.api.sectors.update` | `write` | Rename a company sector, everywhere it is used. |
| `signatures.get` | `clientify.api.signatures.get` | `read` | Read one document that was sent for signature. |
| `signatures.getDownload` | `clientify.api.signatures.getDownload` | `read` | Get links to the signed PDF of a finished document and to its certificate. They work for 5 minutes, for anybody who has them. |
| `signatures.list` | `clientify.api.signatures.list` | `read` | List the documents that were sent for signature, with their status. |
| `tasks.complete` | `clientify.api.tasks.complete` | `write` | Mark a task as done. Clientify wants its name with it, from tasks.get. The account's own automations may then message the customer. |
| `tasks.create` | `clientify.api.tasks.create` | `write` | Create a task for a user. No email goes out: tasks.createWithGuests invites people. |
| `tasks.createWithGuests` | `clientify.api.tasks.createWithGuests` | `destructive` | Create a meeting or task with guests. With not_send_mail false Clientify can email them an invitation. |
| `tasks.delete` | `clientify.api.tasks.delete` | `destructive` | Delete a task. It cannot be undone. |
| `tasks.get` | `clientify.api.tasks.get` | `read` | Read one task. |
| `tasks.list` | `clientify.api.tasks.list` | `read` | List the tasks and meetings of the account, the oldest start first. Without status_id all come back, also the completed ones. |
| `tasks.setGuests` | `clientify.api.tasks.setGuests` | `destructive` | Change the guests of a task. With not_send_mail false Clientify can email them. |
| `tasks.update` | `clientify.api.tasks.update` | `write` | Change a task. What you leave out stays, and no email goes out. |
| `taskTypes.create` | `clientify.api.taskTypes.create` | `write` | Create a kind of task. |
| `taskTypes.delete` | `clientify.api.taskTypes.delete` | `destructive` | Delete a kind of task. Clientify does not say what happens to its tasks. |
| `taskTypes.list` | `clientify.api.taskTypes.list` | `read` | List the kinds of task. |
| `taskTypes.listStages` | `clientify.api.taskTypes.listStages` | `read` | List the stages that tasks go through. |
| `taskTypes.update` | `clientify.api.taskTypes.update` | `write` | Change a kind of task. |
| `users.list` | `clientify.api.users.list` | `read` | List the users of the account with their IDs. |
| `webhooks.activate` | `clientify.api.webhooks.activate` | `destructive` | Turn a webhook on again. It sends to its saved address. |
| `webhooks.clear` | `clientify.api.webhooks.clear` | `destructive` | Take the address out of a webhook. The tool behind it gets no more events. |
| `webhooks.deactivate` | `clientify.api.webhooks.deactivate` | `destructive` | Turn a webhook off. Its address stays. |
| `webhooks.get` | `clientify.api.webhooks.get` | `read` | Read one webhook. Of its address only the host shows. |
| `webhooks.list` | `clientify.api.webhooks.list` | `read` | List the six webhooks of the account, one for each kind of record. Of each address only the host shows. |
| `webhooks.set` | `clientify.api.webhooks.set` | `destructive` | Send every change of one kind of record to an address from now on, with the whole record. It works only while that webhook is empty: clear it first with webhooks.clear. |
| `winReasons.create` | `clientify.api.winReasons.create` | `write` | Create a reason for a won deal. |
| `winReasons.delete` | `clientify.api.winReasons.delete` | `destructive` | Delete a reason for a won deal from the account. Clientify does not say what happens to the records that use it. |
| `winReasons.list` | `clientify.api.winReasons.list` | `read` | List the reasons why deals are won. |
| `winReasons.update` | `clientify.api.winReasons.update` | `write` | Rename a reason for a won deal, everywhere it is used. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 12 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/clientify

## License

Apache-2.0
