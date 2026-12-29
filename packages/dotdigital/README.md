# @corsair-dev/dotdigital

Manage contacts, lists, email and SMS campaigns, and send messages by email, SMS, WhatsApp or push. Read campaign results and run customer chats.

## Install

```bash
pnpm add @corsair-dev/dotdigital
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.emptyRecycleBin` | `dotdigital.api.account.emptyRecycleBin` | `destructive` | Delete everything in the recycle bin for good. |
| `account.get` | `dotdigital.api.account.get` | `read` | Get the account's ID, name, API endpoint and settings. |
| `account.getServerTime` | `dotdigital.api.account.getServerTime` | `read` | Get the server's current time. |
| `analytics.getChats` | `dotdigital.api.analytics.getChats` | `read` | Get chat totals between two times. |
| `analytics.getConversationMessages` | `dotdigital.api.analytics.getConversationMessages` | `read` | Get conversation message totals between two times. |
| `analytics.getDeliveryTimes` | `dotdigital.api.analytics.getDeliveryTimes` | `read` | Get delivery times by channel between two times. |
| `analytics.getInboundSms` | `dotdigital.api.analytics.getInboundSms` | `read` | Get received SMS totals between two times. |
| `analytics.getLiveChats` | `dotdigital.api.analytics.getLiveChats` | `read` | Get the number of new, replied and closed chats now. |
| `analytics.getMessages` | `dotdigital.api.analytics.getMessages` | `read` | Get message totals by channel between two times. |
| `analytics.getOutboundSms` | `dotdigital.api.analytics.getOutboundSms` | `read` | Get sent SMS totals between two times. |
| `analytics.getSessions` | `dotdigital.api.analytics.getSessions` | `read` | Get App Messaging session totals between two times. |
| `analytics.getSmsClicks` | `dotdigital.api.analytics.getSmsClicks` | `read` | Get SMS link clicks between two times. |
| `analytics.getSmsVerifications` | `dotdigital.api.analytics.getSmsVerifications` | `read` | Get SMS code check totals between two times. |
| `analytics.getWhatsappConversations` | `dotdigital.api.analytics.getWhatsappConversations` | `read` | Get WhatsApp conversation totals and cost between two times. |
| `analytics.getWhatsappUsage` | `dotdigital.api.analytics.getWhatsappUsage` | `read` | Get WhatsApp usage in the last 24 hours against the limit. |
| `campaigns.addAttachment` | `dotdigital.api.campaigns.addAttachment` | `destructive` | Attach a document to a campaign. A triggered campaign in use sends it from then on. |
| `campaigns.copy` | `dotdigital.api.campaigns.copy` | `write` | Copy an email campaign to a new draft. |
| `campaigns.create` | `dotdigital.api.campaigns.create` | `write` | Create a draft email campaign. |
| `campaigns.createSplitTest` | `dotdigital.api.campaigns.createSplitTest` | `write` | Create a draft split test campaign. |
| `campaigns.delete` | `dotdigital.api.campaigns.delete` | `destructive` | Delete an email campaign. |
| `campaigns.get` | `dotdigital.api.campaigns.get` | `read` | Get an email campaign with its content, tags and split test options. |
| `campaigns.getContactActivity` | `dotdigital.api.campaigns.getContactActivity` | `read` | Get what one contact did with a campaign. |
| `campaigns.getContactRevenue` | `dotdigital.api.campaigns.getContactRevenue` | `read` | Get one contact's revenue from a campaign. |
| `campaigns.getRevenueSince` | `dotdigital.api.campaigns.getRevenueSince` | `read` | Get a campaign's revenue since a date. |
| `campaigns.getSend` | `dotdigital.api.campaigns.getSend` | `read` | Get the status of a campaign send. |
| `campaigns.getSplitTest` | `dotdigital.api.campaigns.getSplitTest` | `read` | Get the results of a split test campaign. |
| `campaigns.getSummary` | `dotdigital.api.campaigns.getSummary` | `read` | Get a campaign's totals for opens, clicks, bounces and more. |
| `campaigns.list` | `dotdigital.api.campaigns.list` | `read` | List email campaigns, with filters for type, tag, status and date. |
| `campaigns.listActive` | `dotdigital.api.campaigns.listActive` | `read` | List campaigns with activity since a date. |
| `campaigns.listActivity` | `dotdigital.api.campaigns.listActivity` | `read` | List what each contact did with a campaign. |
| `campaigns.listActivitySince` | `dotdigital.api.campaigns.listActivitySince` | `read` | List what each contact did with a campaign since a date. |
| `campaigns.listAttachments` | `dotdigital.api.campaigns.listAttachments` | `read` | List the documents attached to a campaign. |
| `campaigns.listClicks` | `dotdigital.api.campaigns.listClicks` | `read` | List a campaign's link clicks. |
| `campaigns.listClicksSince` | `dotdigital.api.campaigns.listClicksSince` | `read` | List a campaign's link clicks since a date. |
| `campaigns.listClicksWithGroups` | `dotdigital.api.campaigns.listClicksWithGroups` | `read` | List a campaign's link clicks with their link groups. |
| `campaigns.listClicksWithGroupsSince` | `dotdigital.api.campaigns.listClicksWithGroupsSince` | `read` | List a campaign's link clicks with their link groups since a date. |
| `campaigns.listContactClicks` | `dotdigital.api.campaigns.listContactClicks` | `read` | List one contact's link clicks in a campaign. |
| `campaigns.listContactClicksWithGroups` | `dotdigital.api.campaigns.listContactClicksWithGroups` | `read` | List one contact's link clicks with their link groups. |
| `campaigns.listContactOpens` | `dotdigital.api.campaigns.listContactOpens` | `read` | List one contact's opens of a campaign. |
| `campaigns.listContactPageViews` | `dotdigital.api.campaigns.listContactPageViews` | `read` | List one contact's web page views from a campaign. |
| `campaigns.listContactReplies` | `dotdigital.api.campaigns.listContactReplies` | `read` | List one contact's replies to a campaign. |
| `campaigns.listContactRoi` | `dotdigital.api.campaigns.listContactRoi` | `read` | List one contact's tracked sales markers for a campaign. |
| `campaigns.listContactSocialViews` | `dotdigital.api.campaigns.listContactSocialViews` | `read` | List one contact's social bookmark views for a campaign. |
| `campaigns.listFromAddresses` | `dotdigital.api.campaigns.listFromAddresses` | `read` | List the custom from addresses of the account. |
| `campaigns.listHardBounces` | `dotdigital.api.campaigns.listHardBounces` | `read` | List contacts whose address refused a campaign for good. |
| `campaigns.listLists` | `dotdigital.api.campaigns.listLists` | `read` | List the lists a campaign was sent to. |
| `campaigns.listMetrics` | `dotdigital.api.campaigns.listMetrics` | `read` | List results of campaigns sent between two dates. |
| `campaigns.listOpens` | `dotdigital.api.campaigns.listOpens` | `read` | List a campaign's opens. |
| `campaigns.listOpensSince` | `dotdigital.api.campaigns.listOpensSince` | `read` | List a campaign's opens since a date. |
| `campaigns.listPageViewsSince` | `dotdigital.api.campaigns.listPageViewsSince` | `read` | List web page views from a campaign since a date. |
| `campaigns.listRoiSince` | `dotdigital.api.campaigns.listRoiSince` | `read` | List a campaign's tracked sales markers since a date. |
| `campaigns.listSocialViews` | `dotdigital.api.campaigns.listSocialViews` | `read` | List a campaign's social bookmark views. |
| `campaigns.removeAttachment` | `dotdigital.api.campaigns.removeAttachment` | `destructive` | Remove a document from a campaign. |
| `campaigns.send` | `dotdigital.api.campaigns.send` | `destructive` | Send an email campaign to lists, segments or contacts, now or later. |
| `campaigns.sendTimeOptimised` | `dotdigital.api.campaigns.sendTimeOptimised` | `destructive` | Send an email campaign at the best time for each contact. |
| `campaigns.update` | `dotdigital.api.campaigns.update` | `destructive` | Change an email campaign. A triggered campaign in use sends the new version from then on. Send every value you want to keep, since one you leave out can be reset. |
| `chats.assign` | `dotdigital.api.chats.assign` | `write` | Assign a chat to a team or agent. |
| `chats.close` | `dotdigital.api.chats.close` | `write` | Close a chat without the closing message. |
| `chats.closeWithMessage` | `dotdigital.api.chats.closeWithMessage` | `destructive` | Close a chat and send the team's closing message. |
| `chats.create` | `dotdigital.api.chats.create` | `write` | Create a chat for a team. |
| `chats.delete` | `dotdigital.api.chats.delete` | `destructive` | Delete a chat. |
| `chats.get` | `dotdigital.api.chats.get` | `read` | Get a chat. |
| `chats.list` | `dotdigital.api.chats.list` | `read` | List chats. |
| `chats.listEvents` | `dotdigital.api.chats.listEvents` | `read` | List a chat's events in order. |
| `chats.listMessages` | `dotdigital.api.chats.listMessages` | `read` | List a chat's messages, newest events first. |
| `chats.listParticipants` | `dotdigital.api.chats.listParticipants` | `read` | List who is in a chat. |
| `chats.markMessages` | `dotdigital.api.chats.markMessages` | `write` | Mark a chat's messages as delivered or read. |
| `chats.sendForm` | `dotdigital.api.chats.sendForm` | `destructive` | Send a form to a chat. |
| `chats.sendMessage` | `dotdigital.api.chats.sendMessage` | `destructive` | Send a message to a chat. |
| `chats.setChannel` | `dotdigital.api.chats.setChannel` | `destructive` | Move a chat to another channel, which later replies go out on. |
| `chats.update` | `dotdigital.api.chats.update` | `write` | Change a chat's name or description. What you leave out is read first and sent back as it was. |
| `chatSettings.deleteAppMessaging` | `dotdigital.api.chatSettings.deleteAppMessaging` | `destructive` | Remove a team's live chat settings. |
| `chatSettings.deleteTeam` | `dotdigital.api.chatSettings.deleteTeam` | `destructive` | Remove all chat settings of a team. |
| `chatSettings.deleteTeamSettings` | `dotdigital.api.chatSettings.deleteTeamSettings` | `destructive` | Remove a team's general settings, such as its automatic messages. |
| `chatSettings.get` | `dotdigital.api.chatSettings.get` | `read` | Get the chat settings of all teams. |
| `chatSettings.getTeam` | `dotdigital.api.chatSettings.getTeam` | `read` | Get a chat team and its members. |
| `chatSettings.updateAppMessaging` | `dotdigital.api.chatSettings.updateAppMessaging` | `destructive` | Change a team's live chat settings, such as the welcome message visitors get. Send every value you want to keep, since one you leave out can be reset. |
| `chatSettings.updateTeam` | `dotdigital.api.chatSettings.updateTeam` | `destructive` | Change a team's avatar and the automatic messages customers get. Send every value you want to keep, since one you leave out can be reset. |
| `contacts.create` | `dotdigital.api.contacts.create` | `write` | Create a contact, subscribed to email. If your account enforces double opt-in for all signups, Dotdigital emails the contact to confirm. The account's automations may message the customer. |
| `contacts.createWithSubscriptions` | `dotdigital.api.contacts.createWithSubscriptions` | `destructive` | Create a contact and set its channel subscriptions and preferences. The account's automations may message the customer. |
| `contacts.delete` | `dotdigital.api.contacts.delete` | `destructive` | Delete a contact. |
| `contacts.deleteMany` | `dotdigital.api.contacts.deleteMany` | `destructive` | Delete many contacts in one job. |
| `contacts.get` | `dotdigital.api.contacts.get` | `read` | Get a contact by email, mobile number, contact ID or a custom identifier. |
| `contacts.getDeletion` | `dotdigital.api.contacts.getDeletion` | `read` | Get the progress of a contacts.deleteMany job. |
| `contacts.getImport` | `dotdigital.api.contacts.getImport` | `read` | Get the progress and faults of a contacts.import job. |
| `contacts.getImportFaults` | `dotdigital.api.contacts.getImportFaults` | `read` | Download the rejected rows of an older contact import as CSV. |
| `contacts.getScore` | `dotdigital.api.contacts.getScore` | `read` | Get a contact's lead score. |
| `contacts.getSubscriptions` | `dotdigital.api.contacts.getSubscriptions` | `read` | Get a contact's subscription status and preference opt-ins. |
| `contacts.import` | `dotdigital.api.contacts.import` | `destructive` | Create or update many contacts in one job, including their subscriptions. The account's automations may message the customer. |
| `contacts.list` | `dotdigital.api.contacts.list` | `read` | List contacts, with filters for list, segment and date. Deleted contacts are included with status deleted. |
| `contacts.listByPreference` | `dotdigital.api.contacts.listByPreference` | `read` | List contacts opted in to a preference. |
| `contacts.listPreferenceChanges` | `dotdigital.api.contacts.listPreferenceChanges` | `read` | List contacts whose choice for a preference changed since a date. |
| `contacts.listPreferences` | `dotdigital.api.contacts.listPreferences` | `read` | List preferences with a contact's choices. |
| `contacts.listScoreChanges` | `dotdigital.api.contacts.listScoreChanges` | `read` | List lead scores that changed since a date. |
| `contacts.listScores` | `dotdigital.api.contacts.listScores` | `read` | List the lead scores of contacts. |
| `contacts.listSuppressed` | `dotdigital.api.contacts.listSuppressed` | `read` | List contacts suppressed since a date. |
| `contacts.listUnsubscribed` | `dotdigital.api.contacts.listUnsubscribed` | `read` | List contacts who unsubscribed since a date. |
| `contacts.replace` | `dotdigital.api.contacts.replace` | `destructive` | Replace a contact. Identifiers, data fields, lists and preferences you leave out are removed. The account's automations may message the customer. |
| `contacts.resubscribe` | `dotdigital.api.contacts.resubscribe` | `destructive` | Resubscribe an unsubscribed contact. Dotdigital emails them to confirm. The account's automations may message the customer. |
| `contacts.resubscribeWithoutConfirmation` | `dotdigital.api.contacts.resubscribeWithoutConfirmation` | `destructive` | Resubscribe an unsubscribed contact without asking them to confirm. Only use it with proof of consent. The account's automations may message the customer. |
| `contacts.setPreferences` | `dotdigital.api.contacts.setPreferences` | `destructive` | Opt a contact in to or out of preferences. The account's automations may message the customer. |
| `contacts.suppress` | `dotdigital.api.contacts.suppress` | `destructive` | Suppress many contacts, so they get no more email. |
| `contacts.unsubscribe` | `dotdigital.api.contacts.unsubscribe` | `destructive` | Unsubscribe a contact from the whole account. |
| `contacts.update` | `dotdigital.api.contacts.update` | `write` | Change the values you pass for a contact. An email address is changed with contacts.updateSubscriptions, since that can subscribe the new address. If no contact matches and you send a mobile number, Dotdigital creates one. The account's automations may message the customer. |
| `contacts.updateSubscriptions` | `dotdigital.api.contacts.updateSubscriptions` | `destructive` | Change a contact with its channel subscriptions and preferences. It can resubscribe someone. The account's automations may message the customer. |
| `content.delete` | `dotdigital.api.content.delete` | `destructive` | Delete an uploaded file. |
| `content.get` | `dotdigital.api.content.get` | `read` | Download an uploaded file. |
| `content.upload` | `dotdigital.api.content.upload` | `write` | Upload a file for use in messages and get its link. |
| `conversations.addParticipants` | `dotdigital.api.conversations.addParticipants` | `destructive` | Give profiles access to a conversation. |
| `conversations.create` | `dotdigital.api.conversations.create` | `destructive` | Create a conversation. It can be public, and its participants get access at once. |
| `conversations.delete` | `dotdigital.api.conversations.delete` | `destructive` | Delete a conversation. |
| `conversations.get` | `dotdigital.api.conversations.get` | `read` | Get a conversation. |
| `conversations.list` | `dotdigital.api.conversations.list` | `read` | List App Messaging conversations. |
| `conversations.listEvents` | `dotdigital.api.conversations.listEvents` | `read` | List a conversation's events in order. |
| `conversations.listMessages` | `dotdigital.api.conversations.listMessages` | `read` | List a conversation's messages, newest events first. |
| `conversations.listParticipants` | `dotdigital.api.conversations.listParticipants` | `read` | List who is in a conversation. |
| `conversations.markMessages` | `dotdigital.api.conversations.markMessages` | `write` | Mark a conversation's messages as delivered or read. |
| `conversations.removeParticipants` | `dotdigital.api.conversations.removeParticipants` | `destructive` | Remove profiles from a conversation. |
| `conversations.sendMessage` | `dotdigital.api.conversations.sendMessage` | `destructive` | Send a message to a conversation. |
| `conversations.update` | `dotdigital.api.conversations.update` | `destructive` | Change a conversation, including what its roles may do. Send every value you want to keep, since one you leave out can be reset. |
| `customIdentifiers.create` | `dotdigital.api.customIdentifiers.create` | `write` | Create a custom contact identifier. |
| `customIdentifiers.delete` | `dotdigital.api.customIdentifiers.delete` | `destructive` | Delete a custom contact identifier. |
| `customIdentifiers.list` | `dotdigital.api.customIdentifiers.list` | `read` | List custom contact identifiers. |
| `dataFields.create` | `dotdigital.api.dataFields.create` | `write` | Create a private contact data field. |
| `dataFields.createPublic` | `dotdigital.api.dataFields.createPublic` | `destructive` | Create a contact data field that can be shown to contacts. |
| `dataFields.delete` | `dotdigital.api.dataFields.delete` | `destructive` | Delete a contact data field and its values. |
| `dataFields.list` | `dotdigital.api.dataFields.list` | `read` | List contact data fields. |
| `dataFirehose.create` | `dotdigital.api.dataFirehose.create` | `destructive` | Send account events to a storage bucket or file server from now on. |
| `dataFirehose.delete` | `dotdigital.api.dataFirehose.delete` | `destructive` | Delete a Data Firehose configuration. |
| `dataFirehose.get` | `dotdigital.api.dataFirehose.get` | `read` | Get a Data Firehose configuration, without its storage login. |
| `dataFirehose.setStatus` | `dotdigital.api.dataFirehose.setStatus` | `destructive` | Turn a Data Firehose configuration on or off. |
| `dataFirehose.update` | `dotdigital.api.dataFirehose.update` | `destructive` | Change where and which account events are sent. |
| `documents.createFolder` | `dotdigital.api.documents.createFolder` | `write` | Create a document folder inside another one. |
| `documents.list` | `dotdigital.api.documents.list` | `read` | List the documents in a folder. |
| `documents.listFolders` | `dotdigital.api.documents.listFolders` | `read` | List document folders. |
| `documents.upload` | `dotdigital.api.documents.upload` | `write` | Upload a document to a folder. |
| `events.export` | `dotdigital.api.events.export` | `read` | Get the oldest waiting events of an export subscription. They stay in the queue until events.exportNext confirms them. |
| `events.exportNext` | `dotdigital.api.events.exportNext` | `destructive` | Confirm the last page of exported events with its checkPoint, which removes it from the queue, and get the next one. |
| `events.getLargeObject` | `dotdigital.api.events.getLargeObject` | `read` | Download a large value that an exported event refers to. |
| `events.import` | `dotdigital.api.events.import` | `write` | Add custom events to the timelines of contacts. The account's automations may message the customer. |
| `eventSubscriptions.create` | `dotdigital.api.eventSubscriptions.create` | `destructive` | Create an event export subscription. It can send alerts to any email address. |
| `eventSubscriptions.delete` | `dotdigital.api.eventSubscriptions.delete` | `destructive` | Delete an event export subscription with its waiting events. |
| `eventSubscriptions.get` | `dotdigital.api.eventSubscriptions.get` | `read` | Get an event export subscription. |
| `eventSubscriptions.list` | `dotdigital.api.eventSubscriptions.list` | `read` | List event export subscriptions. |
| `eventSubscriptions.update` | `dotdigital.api.eventSubscriptions.update` | `destructive` | Change an event export subscription, including who gets its alerts. |
| `forms.get` | `dotdigital.api.forms.get` | `read` | Get a form. |
| `forms.list` | `dotdigital.api.forms.list` | `read` | List pages and forms. |
| `forms.listActive` | `dotdigital.api.forms.listActive` | `read` | List forms with activity since a date. |
| `forms.listFields` | `dotdigital.api.forms.listFields` | `read` | List a form's pages and fields. |
| `forms.listResponses` | `dotdigital.api.forms.listResponses` | `read` | List the responses to a form. |
| `forms.listResponsesSince` | `dotdigital.api.forms.listResponsesSince` | `read` | List the responses to a form that changed since a date. |
| `images.createFolder` | `dotdigital.api.images.createFolder` | `write` | Create an image folder inside another one. |
| `images.getFolder` | `dotdigital.api.images.getFolder` | `read` | Get an image folder with its subfolders. |
| `images.listFolders` | `dotdigital.api.images.listFolders` | `read` | List image folders. |
| `images.upload` | `dotdigital.api.images.upload` | `write` | Upload an image to a folder. |
| `inboundRules.create` | `dotdigital.api.inboundRules.create` | `destructive` | Create a rule that acts on incoming messages, such as an automatic reply. |
| `inboundRules.delete` | `dotdigital.api.inboundRules.delete` | `destructive` | Delete a rule for incoming messages. |
| `inboundRules.get` | `dotdigital.api.inboundRules.get` | `read` | Get a rule for incoming messages. |
| `inboundRules.list` | `dotdigital.api.inboundRules.list` | `read` | List rules for incoming messages. |
| `inboundRules.update` | `dotdigital.api.inboundRules.update` | `destructive` | Change a rule for incoming messages. Send every value you want to keep, since one you leave out can be reset. |
| `insightData.createCollection` | `dotdigital.api.insightData.createCollection` | `write` | Create an Insight data collection. |
| `insightData.deleteAccountRecord` | `dotdigital.api.insightData.deleteAccountRecord` | `destructive` | Delete a record from an account collection. |
| `insightData.deleteAccountRecords` | `dotdigital.api.insightData.deleteAccountRecords` | `destructive` | Delete many records from an account collection. |
| `insightData.deleteCollection` | `dotdigital.api.insightData.deleteCollection` | `destructive` | Delete a collection with all its records. |
| `insightData.deleteContactRecord` | `dotdigital.api.insightData.deleteContactRecord` | `destructive` | Delete one of a contact's records. |
| `insightData.deleteContactRecords` | `dotdigital.api.insightData.deleteContactRecords` | `destructive` | Delete many of a contact's records. |
| `insightData.emptyCollection` | `dotdigital.api.insightData.emptyCollection` | `destructive` | Delete every record in a collection. |
| `insightData.emptyContactRecords` | `dotdigital.api.insightData.emptyContactRecords` | `destructive` | Delete all of a contact's records in a collection. |
| `insightData.getAccountRecord` | `dotdigital.api.insightData.getAccountRecord` | `read` | Get a record from an account collection. |
| `insightData.getContactRecord` | `dotdigital.api.insightData.getContactRecord` | `read` | Get one of a contact's records. |
| `insightData.getImport` | `dotdigital.api.insightData.getImport` | `read` | Get the progress and faults of an import job. |
| `insightData.getJob` | `dotdigital.api.insightData.getJob` | `read` | Get the progress of a job that deletes or empties data. |
| `insightData.getSchema` | `dotdigital.api.insightData.getSchema` | `read` | Get the schema of a collection. |
| `insightData.import` | `dotdigital.api.insightData.import` | `destructive` | Add many records in one job. A record with a key that exists is overwritten. The account's automations may message the customer. |
| `insightData.listAccountCollections` | `dotdigital.api.insightData.listAccountCollections` | `read` | List collections that belong to the account. |
| `insightData.listAccountRecords` | `dotdigital.api.insightData.listAccountRecords` | `read` | List records in an account collection. |
| `insightData.listAllContactRecords` | `dotdigital.api.insightData.listAllContactRecords` | `read` | List the records of all contacts in a contact collection. |
| `insightData.listCollections` | `dotdigital.api.insightData.listCollections` | `read` | List Insight data collections, such as orders and carts. |
| `insightData.listContactCollections` | `dotdigital.api.insightData.listContactCollections` | `read` | List collections that hold data on a contact. |
| `insightData.listContactRecords` | `dotdigital.api.insightData.listContactRecords` | `read` | List one contact's records in a collection. |
| `insightData.saveAccountRecord` | `dotdigital.api.insightData.saveAccountRecord` | `destructive` | Create a record in an account collection, or replace the whole one with this ID. The account's automations may message the customer. |
| `insightData.saveContactRecord` | `dotdigital.api.insightData.saveContactRecord` | `destructive` | Create one of a contact's records, or replace the whole one with this ID. The account's automations may message the customer. |
| `lists.create` | `dotdigital.api.lists.create` | `write` | Create a private contact list. lists.setVisibility can make it public. |
| `lists.delete` | `dotdigital.api.lists.delete` | `destructive` | Delete a contact list. |
| `lists.get` | `dotdigital.api.lists.get` | `read` | Get a contact list. |
| `lists.list` | `dotdigital.api.lists.list` | `read` | List contact lists. |
| `lists.listCampaigns` | `dotdigital.api.lists.listCampaigns` | `read` | List campaigns sent to a list or segment. |
| `lists.listContactsByPreference` | `dotdigital.api.lists.listContactsByPreference` | `read` | List contacts in a list who opted in to a preference. |
| `lists.listPreferenceChanges` | `dotdigital.api.lists.listPreferenceChanges` | `read` | List contacts in a list whose choice for a preference changed since a date. |
| `lists.listPrivate` | `dotdigital.api.lists.listPrivate` | `read` | List private contact lists. |
| `lists.listPublic` | `dotdigital.api.lists.listPublic` | `read` | List public contact lists. |
| `lists.listScores` | `dotdigital.api.lists.listScores` | `read` | List lead scores of the contacts in a list. |
| `lists.listUnsubscribed` | `dotdigital.api.lists.listUnsubscribed` | `read` | List contacts who left a list since a date. |
| `lists.removeAllContacts` | `dotdigital.api.lists.removeAllContacts` | `destructive` | Remove every contact from a list. |
| `lists.removeContact` | `dotdigital.api.lists.removeContact` | `destructive` | Remove a contact from a list. |
| `lists.removeContacts` | `dotdigital.api.lists.removeContacts` | `destructive` | Remove many contacts from a list. |
| `lists.resubscribeContact` | `dotdigital.api.lists.resubscribeContact` | `destructive` | Resubscribe a contact to a list. Dotdigital emails them to confirm. The account's automations may message the customer. |
| `lists.resubscribeContactWithoutConfirmation` | `dotdigital.api.lists.resubscribeContactWithoutConfirmation` | `destructive` | Resubscribe a contact to a list without asking them to confirm. Only use it with proof of consent. The account's automations may message the customer. |
| `lists.setVisibility` | `dotdigital.api.lists.setVisibility` | `destructive` | Make a contact list public or private. Contacts can join or leave a public list themselves in a preference centre. |
| `lists.unsubscribeContact` | `dotdigital.api.lists.unsubscribeContact` | `destructive` | Unsubscribe a contact from a list. |
| `lists.update` | `dotdigital.api.lists.update` | `write` | Rename a contact list. Its visibility is read first and sent back as it was. |
| `marketingEmail.send` | `dotdigital.api.marketingEmail.send` | `destructive` | Send a marketing email to one contact. |
| `marketingEmail.sendBatch` | `dotdigital.api.marketingEmail.sendBatch` | `destructive` | Send many marketing emails. The reply says which went out. |
| `messages.delete` | `dotdigital.api.messages.delete` | `destructive` | Delete a message. |
| `messages.get` | `dotdigital.api.messages.get` | `read` | Get a message and its delivery status. |
| `messages.redact` | `dotdigital.api.messages.redact` | `destructive` | Remove the content of a message for good. |
| `messages.send` | `dotdigital.api.messages.send` | `destructive` | Send a message by SMS, WhatsApp, push, email or another channel. |
| `messages.sendBatch` | `dotdigital.api.messages.sendBatch` | `destructive` | Send many messages by any channel. |
| `messageTemplates.create` | `dotdigital.api.messageTemplates.create` | `write` | Create a message template. |
| `messageTemplates.delete` | `dotdigital.api.messageTemplates.delete` | `destructive` | Delete a message template. |
| `messageTemplates.get` | `dotdigital.api.messageTemplates.get` | `read` | Get a message template. |
| `messageTemplates.list` | `dotdigital.api.messageTemplates.list` | `read` | List message templates. |
| `messageTemplates.update` | `dotdigital.api.messageTemplates.update` | `destructive` | Change a message template. Anything that uses it sends the new version from then on. Send every value you want to keep, since one you leave out can be reset. |
| `phoneValidation.check` | `dotdigital.api.phoneValidation.check` | `destructive` | Check whether a phone number is live. Dotdigital can charge for each check. |
| `phoneValidation.get` | `dotdigital.api.phoneValidation.get` | `read` | Get the progress of a bulk phone number check. |
| `phoneValidation.getResult` | `dotdigital.api.phoneValidation.getResult` | `read` | Download the results of a bulk phone number check as CSV. |
| `phoneValidation.list` | `dotdigital.api.phoneValidation.list` | `read` | List bulk phone number checks. |
| `phoneValidation.start` | `dotdigital.api.phoneValidation.start` | `destructive` | Check a CSV file of phone numbers. Dotdigital can charge for each number. |
| `preferences.create` | `dotdigital.api.preferences.create` | `write` | Create a marketing preference that contacts don't see. preferences.setVisibility can make it public. |
| `preferences.createCategory` | `dotdigital.api.preferences.createCategory` | `destructive` | Create a category for marketing preferences. Dotdigital wants categories public, so contacts can see its public name. |
| `preferences.delete` | `dotdigital.api.preferences.delete` | `destructive` | Delete a preference, or a category with all its preferences. |
| `preferences.list` | `dotdigital.api.preferences.list` | `read` | List marketing preferences and their categories. |
| `preferences.listChanges` | `dotdigital.api.preferences.listChanges` | `read` | List marketing preferences changed since a date. |
| `preferences.setVisibility` | `dotdigital.api.preferences.setVisibility` | `destructive` | Show a marketing preference to contacts in signup forms and preference centres, or hide it. |
| `preferences.update` | `dotdigital.api.preferences.update` | `write` | Change a marketing preference or category. What you leave out, visibility included, is read first and sent back as it was. |
| `presence.listAgents` | `dotdigital.api.presence.listAgents` | `read` | Get whether chat agents are available. |
| `presence.listUsers` | `dotdigital.api.presence.listUsers` | `read` | Get whether App Messaging users are online. |
| `productRecommendations.list` | `dotdigital.api.productRecommendations.list` | `read` | List product recommendations. |
| `profiles.checkPush` | `dotdigital.api.profiles.checkPush` | `read` | Check which profiles have devices that can get push messages. |
| `profiles.create` | `dotdigital.api.profiles.create` | `write` | Create a messaging profile. |
| `profiles.delete` | `dotdigital.api.profiles.delete` | `destructive` | Delete a profile, and with forget all its data in other services. |
| `profiles.deleteMany` | `dotdigital.api.profiles.deleteMany` | `destructive` | Delete many profiles. |
| `profiles.export` | `dotdigital.api.profiles.export` | `read` | Download profiles as a JSON or CSV file. |
| `profiles.get` | `dotdigital.api.profiles.get` | `read` | Get a messaging profile. |
| `profiles.getDefaultOptIns` | `dotdigital.api.profiles.getDefaultOptIns` | `read` | Get the default opt-in of new profiles for each channel. |
| `profiles.link` | `dotdigital.api.profiles.link` | `write` | Link another profile to this primary profile. |
| `profiles.list` | `dotdigital.api.profiles.list` | `read` | Find messaging profiles. |
| `profiles.listMessages` | `dotdigital.api.profiles.listMessages` | `read` | List the messages sent to and received from a profile. |
| `profiles.optIn` | `dotdigital.api.profiles.optIn` | `destructive` | Opt a profile in to channels, so it can be messaged. |
| `profiles.optOut` | `dotdigital.api.profiles.optOut` | `destructive` | Opt a profile out of channels. |
| `profiles.removeDevice` | `dotdigital.api.profiles.removeDevice` | `destructive` | Remove a profile's device and end its sessions. |
| `profiles.removePrimary` | `dotdigital.api.profiles.removePrimary` | `destructive` | Remove a profile's link to its primary profile. |
| `profiles.replace` | `dotdigital.api.profiles.replace` | `destructive` | Replace a profile. Values you leave out are removed. |
| `profiles.restore` | `dotdigital.api.profiles.restore` | `write` | Restore a deleted profile. |
| `profiles.setPrimary` | `dotdigital.api.profiles.setPrimary` | `write` | Link a profile to the primary profile of the same person. |
| `profiles.unlink` | `dotdigital.api.profiles.unlink` | `destructive` | Remove a linked profile from this primary profile. |
| `profiles.update` | `dotdigital.api.profiles.update` | `write` | Change some values of a profile. |
| `profiles.updateAndRemove` | `dotdigital.api.profiles.updateAndRemove` | `destructive` | Change a profile and delete some of its values. |
| `profiles.updateMany` | `dotdigital.api.profiles.updateMany` | `write` | Create or change many profiles. |
| `programs.enrol` | `dotdigital.api.programs.enrol` | `destructive` | Enrol contacts or lists in a program, which can send them messages. |
| `programs.get` | `dotdigital.api.programs.get` | `read` | Get an automation program. |
| `programs.getEnrolment` | `dotdigital.api.programs.getEnrolment` | `read` | Get the progress of a program enrolment. |
| `programs.getEnrolmentFaults` | `dotdigital.api.programs.getEnrolmentFaults` | `read` | Download the contacts an enrolment refused as CSV. |
| `programs.list` | `dotdigital.api.programs.list` | `read` | List automation programs. |
| `programs.listEnrolments` | `dotdigital.api.programs.listEnrolments` | `read` | List program enrolments by status. |
| `segments.getRefresh` | `dotdigital.api.segments.getRefresh` | `read` | Get the progress of a segment refresh. |
| `segments.list` | `dotdigital.api.segments.list` | `read` | List segments. |
| `segments.refresh` | `dotdigital.api.segments.refresh` | `write` | Recalculate which contacts are in a segment. |
| `sessions.end` | `dotdigital.api.sessions.end` | `destructive` | End an App Messaging session. |
| `sessions.get` | `dotdigital.api.sessions.get` | `read` | Get an App Messaging session. |
| `sms.listKeywords` | `dotdigital.api.sms.listKeywords` | `read` | List the account's SMS keywords. |
| `sms.listNumbers` | `dotdigital.api.sms.listNumbers` | `read` | List the account's own SMS numbers. |
| `sms.listShortcodes` | `dotdigital.api.sms.listShortcodes` | `read` | List the account's SMS shortcodes. |
| `sms.send` | `dotdigital.api.sms.send` | `destructive` | Send a text message to a phone number. |
| `smsCampaigns.copy` | `dotdigital.api.smsCampaigns.copy` | `write` | Copy an SMS campaign to a new draft. |
| `smsCampaigns.create` | `dotdigital.api.smsCampaigns.create` | `write` | Create a draft SMS campaign. |
| `smsCampaigns.delete` | `dotdigital.api.smsCampaigns.delete` | `destructive` | Delete an SMS campaign. |
| `smsCampaigns.get` | `dotdigital.api.smsCampaigns.get` | `read` | Get an SMS campaign. |
| `smsCampaigns.list` | `dotdigital.api.smsCampaigns.list` | `read` | List SMS campaigns. |
| `smsCampaigns.listMetrics` | `dotdigital.api.smsCampaigns.listMetrics` | `read` | List results of SMS campaigns between two dates. |
| `smsCampaigns.update` | `dotdigital.api.smsCampaigns.update` | `destructive` | Change an SMS campaign. A program that uses it sends the new version from then on. Send every value you want to keep, since one you leave out can be reset. |
| `templates.create` | `dotdigital.api.templates.create` | `write` | Create an email template. |
| `templates.get` | `dotdigital.api.templates.get` | `read` | Get an email template with its content. |
| `templates.list` | `dotdigital.api.templates.list` | `read` | List email templates. |
| `templates.update` | `dotdigital.api.templates.update` | `write` | Change an email template. |
| `transactionalEmail.getStats` | `dotdigital.api.transactionalEmail.getStats` | `read` | Get transactional email totals since a date. |
| `transactionalEmail.send` | `dotdigital.api.transactionalEmail.send` | `destructive` | Send a transactional email. |
| `transactionalEmail.sendBatch` | `dotdigital.api.transactionalEmail.sendBatch` | `destructive` | Send many transactional emails. The reply lists only the ones that failed. |
| `transactionalEmail.sendCampaign` | `dotdigital.api.transactionalEmail.sendCampaign` | `destructive` | Send a triggered campaign as a transactional email. |
| `transactionalEmail.sendCampaignBatch` | `dotdigital.api.transactionalEmail.sendCampaignBatch` | `destructive` | Send a triggered campaign as many transactional emails. The reply lists only the ones that failed. |
| `webhooks.create` | `dotdigital.api.webhooks.create` | `destructive` | Create a webhook that sends account events to an address from now on. |
| `webhooks.delete` | `dotdigital.api.webhooks.delete` | `destructive` | Delete a webhook. |
| `webhooks.get` | `dotdigital.api.webhooks.get` | `read` | Get a webhook, without its secret. |
| `webhooks.list` | `dotdigital.api.webhooks.list` | `read` | List webhooks, without their secrets. |
| `webhooks.listEventGroups` | `dotdigital.api.webhooks.listEventGroups` | `read` | List ready-made groups of webhook events. |
| `webhooks.listEvents` | `dotdigital.api.webhooks.listEvents` | `read` | List the events a webhook can send. |
| `webhooks.update` | `dotdigital.api.webhooks.update` | `destructive` | Change a webhook, including where it sends events. Send every value you want to keep, since one you leave out can be reset. |
| `whatsapp.addNumber` | `dotdigital.api.whatsapp.addNumber` | `destructive` | Connect a WhatsApp number to the account. |
| `whatsapp.getNumber` | `dotdigital.api.whatsapp.getNumber` | `read` | Get a WhatsApp number and its limits. |
| `whatsapp.getTemplate` | `dotdigital.api.whatsapp.getTemplate` | `read` | Get a WhatsApp message template. |
| `whatsapp.listNumbers` | `dotdigital.api.whatsapp.listNumbers` | `read` | List WhatsApp numbers. |
| `whatsapp.listTemplates` | `dotdigital.api.whatsapp.listTemplates` | `read` | List WhatsApp message templates. The reply can hold tokens for other pages, but Dotdigital documents no input that takes one. |
| `whatsapp.registerNumber` | `dotdigital.api.whatsapp.registerNumber` | `destructive` | Register a WhatsApp number for use. |
| `whatsapp.removeNumber` | `dotdigital.api.whatsapp.removeNumber` | `destructive` | Remove a WhatsApp number. |

## Auth

In Dotdigital, open **Settings > Access > API users**, create an API user and copy its email address and password.

## Webhooks

Handles 41 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dotdigital

## License

Apache-2.0
