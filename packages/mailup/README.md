# @corsair-dev/mailup

Manage MailUp lists, recipients, email and text message campaigns, and read their results.

## Install

```bash
pnpm add @corsair-dev/mailup
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `mailup.api.account.get` | `read` | Read the MailUp user and account this connection works with. |
| `account.getDetails` | `mailup.api.account.getDetails` | `read` | Read the plan of the account, when it ends, and the credits that are left for each list. |
| `groups.countRecipients` | `mailup.api.groups.countRecipients` | `read` | Count who is subscribed in a group. |
| `groups.create` | `mailup.api.groups.create` | `write` | Create a group in a list. |
| `groups.delete` | `mailup.api.groups.delete` | `destructive` | Delete a group. |
| `groups.empty` | `mailup.api.groups.empty` | `destructive` | Take everyone out of a group. They stay on the list. |
| `groups.list` | `mailup.api.groups.list` | `read` | List the groups of a list. |
| `groups.listRecipients` | `mailup.api.groups.listRecipients` | `read` | List the people in a group. |
| `groups.update` | `mailup.api.groups.update` | `write` | Rename a group, and set its notes. |
| `imports.get` | `mailup.api.imports.get` | `read` | Read the settings of one import. |
| `imports.getStatus` | `mailup.api.imports.getStatus` | `read` | Read how far an import is, and how many people it added, changed or refused. |
| `imports.list` | `mailup.api.imports.list` | `read` | List the imports of recipients. |
| `lists.countRecipients` | `mailup.api.lists.countRecipients` | `read` | Count who is subscribed to a list. |
| `lists.create` | `mailup.api.lists.create` | `write` | Create a list. MailUp advises against a list per campaign: use groups for that. The other settings come from the list in IdSettings, or from the default list with UseDefaultSettings true. Send one of the two, not both. |
| `lists.delete` | `mailup.api.lists.delete` | `destructive` | Delete a list. MailUp checks the list_guid against the list. It does not say what happens to the messages and groups, so expect to lose them. |
| `lists.get` | `mailup.api.lists.get` | `read` | Read one list with all its settings. |
| `lists.getTemplate` | `mailup.api.lists.getTemplate` | `read` | Read one email template with its HTML. |
| `lists.list` | `mailup.api.lists.list` | `read` | List the mailing lists the user can work with. |
| `lists.listCountries` | `mailup.api.lists.listCountries` | `read` | List the country codes for lists. |
| `lists.listTemplates` | `mailup.api.lists.listTemplates` | `read` | List the email templates of a list. |
| `lists.listTimezones` | `mailup.api.lists.listTimezones` | `read` | List the time zone codes for lists. |
| `messageAttachments.add` | `mailup.api.messageAttachments.add` | `write` | Add a file of up to 10 MB to an email message. It refuses a slot that holds a file already. The reply lists all attachments of the message. |
| `messageAttachments.delete` | `mailup.api.messageAttachments.delete` | `destructive` | Take the attachment out of a slot of an email message. |
| `messageAttachments.list` | `mailup.api.messageAttachments.list` | `read` | List the attachments of an email message with the slot each one is in. |
| `messages.copy` | `mailup.api.messages.copy` | `write` | Copy an email message. Nothing is sent. |
| `messages.create` | `mailup.api.messages.create` | `write` | Create an email message in a list. Nothing is sent. |
| `messages.createFromTemplate` | `mailup.api.messages.createFromTemplate` | `write` | Create an email message from a template of the list. Nothing is sent. |
| `messages.delete` | `mailup.api.messages.delete` | `destructive` | Delete an email message. |
| `messages.get` | `mailup.api.messages.get` | `read` | Read one email message with its HTML. |
| `messages.list` | `mailup.api.messages.list` | `read` | List the email messages of a list. |
| `messages.listAll` | `mailup.api.messages.listAll` | `read` | List the email messages of every list. |
| `messages.listArchived` | `mailup.api.messages.listArchived` | `read` | List the archived messages of a list. |
| `messages.listPublished` | `mailup.api.messages.listPublished` | `read` | List the messages of a list that anyone can read online, with their addresses. |
| `messages.listSendHistory` | `mailup.api.messages.listSendHistory` | `read` | List when a message was sent, by which sender and to how many people. |
| `messages.sendToGroup` | `mailup.api.messages.sendToGroup` | `destructive` | Email a message to everyone in a group who is subscribed. |
| `messages.sendToList` | `mailup.api.messages.sendToList` | `destructive` | Email a message to everyone who is subscribed to the list, or to some groups of it. Before it sends, it checks that the groups belong to the list, because MailUp would ignore a wrong one and send to everyone. Do not delete groups of the list while it sends: MailUp has no way to check and send in one step. |
| `messages.sendToRecipient` | `mailup.api.messages.sendToRecipient` | `destructive` | Email a message to one person, such as a test to yourself. |
| `messages.setOnlineVisibility` | `mailup.api.messages.setOnlineVisibility` | `destructive` | Publish a message on the public web page of the list, or take it off. |
| `messages.update` | `mailup.api.messages.update` | `destructive` | Replace the content and settings of an email message. Read it with messages.get and send everything back with your changes. A sending on hold goes out with the new text. With an empty Tags the old tags stay. |
| `messageStats.countBounces` | `mailup.api.messageStats.countBounces` | `read` | Count the bounces of an email message. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `messageStats.countClicks` | `mailup.api.messageStats.countClicks` | `read` | Count the clicks in an email message. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `messageStats.countRecipients` | `mailup.api.messageStats.countRecipients` | `read` | Count who got an email message. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `messageStats.countUnsubscriptions` | `mailup.api.messageStats.countUnsubscriptions` | `read` | Count who unsubscribed because of an email message. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `messageStats.countViews` | `mailup.api.messageStats.countViews` | `read` | Count the opens of an email message. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `messageStats.listBounces` | `mailup.api.messageStats.listBounces` | `read` | List whose address bounced, and how. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `messageStats.listClicks` | `mailup.api.messageStats.listClicks` | `read` | List who clicked in an email message. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `messageStats.listLinkClicks` | `mailup.api.messageStats.listLinkClicks` | `read` | List the links of an email message with who clicked each one. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `messageStats.listLinks` | `mailup.api.messageStats.listLinks` | `read` | List the links of an email message with their clicks. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `messageStats.listRecipients` | `mailup.api.messageStats.listRecipients` | `read` | List who got an email message. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `messageStats.listUnsubscriptions` | `mailup.api.messageStats.listUnsubscriptions` | `read` | List who unsubscribed because of an email message. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `messageStats.listViews` | `mailup.api.messageStats.listViews` | `read` | List who opened an email message, and how often. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `messageTags.create` | `mailup.api.messageTags.create` | `write` | Create a tag for messages of a list. |
| `messageTags.delete` | `mailup.api.messageTags.delete` | `destructive` | Delete a tag from a list. |
| `messageTags.list` | `mailup.api.messageTags.list` | `read` | List the tags for messages of a list. |
| `messageTags.rename` | `mailup.api.messageTags.rename` | `write` | Rename a tag, or turn it off. |
| `recipientFields.list` | `mailup.api.recipientFields.list` | `read` | List the personal fields of the account with their IDs, such as FirstName. |
| `recipients.add` | `mailup.api.recipients.add` | `write` | Subscribe a person to a list. Someone who left the list stays unsubscribed, but the fields you send are saved in every case. The reply is the recipient ID. Automatic emails of the account can go to the person. |
| `recipients.addToGroup` | `mailup.api.recipients.addToGroup` | `write` | Subscribe a person to the list of a group, and put them in the group. The fields you send are saved in every case. Automatic emails of the account can go to the person. |
| `recipients.addWithConfirmation` | `mailup.api.recipients.addWithConfirmation` | `destructive` | Add a person to a list as pending, and email them a request to confirm. This is the only way back for someone who left the list. |
| `recipients.deleteEverywhere` | `mailup.api.recipients.deleteEverywhere` | `destructive` | Remove a person from every list, with the record that they joined or left. The reply says for each list whether it worked. To stop emails, unsubscribe them instead. |
| `recipients.deleteFromList` | `mailup.api.recipients.deleteFromList` | `destructive` | Remove a person from a list, with the record that they joined or left. To stop emails, unsubscribe them instead. |
| `recipients.find` | `mailup.api.recipients.find` | `read` | Find a person by email address or by mobile number, whether subscribed or not. |
| `recipients.get` | `mailup.api.recipients.get` | `read` | Read one person with their fields, and the lists they are on, left or have to confirm. |
| `recipients.importAsUnsubscribed` | `mailup.api.recipients.importAsUnsubscribed` | `destructive` | Mark up to 5,000 people as unsubscribed from a list, in the background. New addresses are added as unsubscribed. MailUp runs one import at a time. The reply is the import ID for imports.getStatus. |
| `recipients.importToGroup` | `mailup.api.recipients.importToGroup` | `write` | Subscribe up to 5,000 people to the list of a group, and put them in the group, in the background. MailUp runs one import at a time. The reply is the import ID for imports.getStatus. Automatic emails of the account can go to the people. |
| `recipients.importToList` | `mailup.api.recipients.importToList` | `write` | Subscribe up to 5,000 people to a list in the background. People who left the list stay unsubscribed. MailUp runs one import at a time. The reply is the import ID for imports.getStatus. Automatic emails of the account can go to the people. |
| `recipients.joinGroup` | `mailup.api.recipients.joinGroup` | `write` | Put a person in a group without changing whether they are subscribed. |
| `recipients.leaveGroup` | `mailup.api.recipients.leaveGroup` | `write` | Take a person out of a group. They stay on the list. |
| `recipients.listGroups` | `mailup.api.recipients.listGroups` | `read` | List the groups a person is in on one list. |
| `recipients.listPending` | `mailup.api.recipients.listPending` | `read` | List who still has to confirm the subscription to a list. |
| `recipients.listSubscribed` | `mailup.api.recipients.listSubscribed` | `read` | List who is subscribed to a list. |
| `recipients.listSubscriptions` | `mailup.api.recipients.listSubscriptions` | `read` | List when a person joined and left each list. |
| `recipients.listUnsubscribed` | `mailup.api.recipients.listUnsubscribed` | `read` | List who left a list. |
| `recipients.subscribe` | `mailup.api.recipients.subscribe` | `write` | Subscribe a person who is in the account to one more list. It does not bring back someone who left that list. Automatic emails of the account can go to the person. |
| `recipients.unsubscribe` | `mailup.api.recipients.unsubscribe` | `destructive` | Unsubscribe a person from a list. Only they can come back, by confirming an email. |
| `recipients.unsubscribeFromLists` | `mailup.api.recipients.unsubscribeFromLists` | `destructive` | Unsubscribe a person from several lists. Only they can come back, by confirming an email. |
| `recipients.update` | `mailup.api.recipients.update` | `write` | Change the fields of a person on every list. Send the present name and mobile number to keep them. null means there is none. |
| `recipientStats.listBounces` | `mailup.api.recipientStats.listBounces` | `read` | List the messages that bounced for a person. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `recipientStats.listClicks` | `mailup.api.recipientStats.listClicks` | `read` | List the messages a person clicked in. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `recipientStats.listDeliveries` | `mailup.api.recipientStats.listDeliveries` | `read` | List the messages a person got. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `recipientStats.listUnsubscriptions` | `mailup.api.recipientStats.listUnsubscriptions` | `read` | List which messages made a person unsubscribe. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `recipientStats.listViews` | `mailup.api.recipientStats.listViews` | `read` | List the messages a person opened. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty. |
| `sendings.delete` | `mailup.api.sendings.delete` | `destructive` | Delete an email sending. Stop one that is running or scheduled first. MailUp allows one stop or delete every 30 seconds. |
| `sendings.getEarliestTime` | `mailup.api.sendings.getEarliestTime` | `read` | Read the earliest time a sending on hold can be scheduled for. |
| `sendings.listOnHold` | `mailup.api.sendings.listOnHold` | `read` | List the email sendings that are on hold without a time. |
| `sendings.listRunning` | `mailup.api.sendings.listRunning` | `read` | List the email sendings that are being sent now. |
| `sendings.listScheduled` | `mailup.api.sendings.listScheduled` | `read` | List the email sendings that are scheduled for later. |
| `sendings.schedule` | `mailup.api.sendings.schedule` | `destructive` | Schedule a email sending that is on hold. It goes to all its people at that time, and the time cannot be changed afterwards. |
| `sendings.start` | `mailup.api.sendings.start` | `destructive` | Start a email sending that is on hold. It goes to all its people now. |
| `sendings.stop` | `mailup.api.sendings.stop` | `destructive` | Stop an email sending that is running or scheduled. MailUp allows one stop or delete every 30 seconds. |
| `smsMessages.create` | `mailup.api.smsMessages.create` | `write` | Create a text message in a list. Nothing is sent. |
| `smsMessages.delete` | `mailup.api.smsMessages.delete` | `destructive` | Delete a text message. |
| `smsMessages.get` | `mailup.api.smsMessages.get` | `read` | Read one text message. |
| `smsMessages.getReport` | `mailup.api.smsMessages.getReport` | `read` | Read how many texts a message sent, what they cost and how long it took. |
| `smsMessages.list` | `mailup.api.smsMessages.list` | `read` | List the text messages of a list. |
| `smsMessages.listReportDetails` | `mailup.api.smsMessages.listReportDetails` | `read` | List what happened to each text of a message. |
| `smsMessages.sendToGroup` | `mailup.api.smsMessages.sendToGroup` | `destructive` | Text a message to everyone in a group who is subscribed to texts. It uses SMS credits, which cost money. |
| `smsMessages.sendToList` | `mailup.api.smsMessages.sendToList` | `destructive` | Text a message to everyone who is subscribed to texts on the list. It uses SMS credits, which cost money. |
| `smsMessages.sendToRecipient` | `mailup.api.smsMessages.sendToRecipient` | `destructive` | Text a message to one person. It uses SMS credits, which cost money. |
| `smsMessages.update` | `mailup.api.smsMessages.update` | `destructive` | Replace a text message. Read it with smsMessages.get and send everything back with your changes. A sending on hold goes out with the new text. |
| `smsRecipients.add` | `mailup.api.smsRecipients.add` | `write` | Subscribe a mobile number to the texts of a list. The reply is the recipient ID. Automatic messages of the account can go to the person. |
| `smsRecipients.listSubscribed` | `mailup.api.smsRecipients.listSubscribed` | `read` | List who is subscribed to texts on a list. |
| `smsRecipients.listUnsubscribed` | `mailup.api.smsRecipients.listUnsubscribed` | `read` | List who left the texts of a list. |
| `smsRecipients.subscribe` | `mailup.api.smsRecipients.subscribe` | `write` | Subscribe a person who is in the account to the texts of a list. |
| `smsRecipients.unsubscribe` | `mailup.api.smsRecipients.unsubscribe` | `destructive` | Unsubscribe a person from the texts of a list. |
| `smsSendings.getEarliestTime` | `mailup.api.smsSendings.getEarliestTime` | `read` | Read the earliest time a sending on hold can be scheduled for. |
| `smsSendings.listOnHold` | `mailup.api.smsSendings.listOnHold` | `read` | List the text message sendings that are on hold without a time. |
| `smsSendings.listRunning` | `mailup.api.smsSendings.listRunning` | `read` | List the text message sendings that are being sent now. |
| `smsSendings.listScheduled` | `mailup.api.smsSendings.listScheduled` | `read` | List the text message sendings that are scheduled for later. |
| `smsSendings.schedule` | `mailup.api.smsSendings.schedule` | `destructive` | Schedule a text message sending that is on hold. It goes to all its people at that time, and the time cannot be changed afterwards. Text messages use credits. |
| `smsSendings.start` | `mailup.api.smsSendings.start` | `destructive` | Start a text message sending that is on hold. It goes to all its people now. Text messages use credits. |
| `trustedSenders.list` | `mailup.api.trustedSenders.list` | `read` | List the addresses emails can come from, and which are still waiting for approval. |
| `trustedSenders.request` | `mailup.api.trustedSenders.request` | `destructive` | Ask to send emails from an address. MailUp emails that address a link to approve it. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mailup

## License

Apache-2.0
