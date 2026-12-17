# @corsair-dev/mailjet

Send Mailjet email, manage contacts and campaigns, edit templates and inspect delivery statistics.

## Install

```bash
pnpm add @corsair-dev/mailjet
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `apikeytotals.list` | `mailjet.api.apikeytotals.list` | `read` | API Key Totals |
| `bouncestatistics.get` | `mailjet.api.bouncestatistics.get` | `read` | Bounce Statistics by ID |
| `bouncestatistics.list` | `mailjet.api.bouncestatistics.list` | `read` | Bounce Statistics |
| `campaigngraphstatistics.get` | `mailjet.api.campaigngraphstatistics.get` | `read` | Campaign Graph Statistics by ID |
| `campaigngraphstatistics.list` | `mailjet.api.campaigngraphstatistics.list` | `read` | Campaign Graph Statistics |
| `campaignoverview.get` | `mailjet.api.campaignoverview.get` | `read` | Campaign Overview by ID |
| `campaignoverview.list` | `mailjet.api.campaignoverview.list` | `read` | Campaign Overview List |
| `campaigns.get` | `mailjet.api.campaigns.get` | `read` | Campaign by ID |
| `campaigns.list` | `mailjet.api.campaigns.list` | `read` | Campaign List |
| `campaigns.update` | `mailjet.api.campaigns.update` | `write` | Update Campaign |
| `campaignstatistics.get` | `mailjet.api.campaignstatistics.get` | `read` | Campaign Statistics by ID |
| `campaignstatistics.list` | `mailjet.api.campaignstatistics.list` | `read` | Campaign Statistics |
| `clickstatistics.list` | `mailjet.api.clickstatistics.list` | `read` | Click Statistics |
| `contactData.delete` | `mailjet.api.contactData.delete` | `destructive` | Delete Contact Data |
| `contactData.get` | `mailjet.api.contactData.get` | `read` | Contact Data by ID |
| `contactData.list` | `mailjet.api.contactData.list` | `read` | Contact Data |
| `contactData.update` | `mailjet.api.contactData.update` | `write` | Update Contact Data |
| `contactMetadata.create` | `mailjet.api.contactMetadata.create` | `write` | Create Contact Metadata |
| `contactMetadata.delete` | `mailjet.api.contactMetadata.delete` | `destructive` | Delete Contact Metadata |
| `contactMetadata.get` | `mailjet.api.contactMetadata.get` | `read` | Contact Metadata by ID |
| `contactMetadata.list` | `mailjet.api.contactMetadata.list` | `read` | Contact Metadata List |
| `contactMetadata.update` | `mailjet.api.contactMetadata.update` | `write` | Update Contact Metadata |
| `contacts.create` | `mailjet.api.contacts.create` | `write` | Create Contact |
| `contacts.delete` | `mailjet.api.contacts.delete` | `destructive` | Delete a contact for GDPR compliance |
| `contacts.get` | `mailjet.api.contacts.get` | `read` | Contact by ID |
| `contacts.getGetcontactslists` | `mailjet.api.contacts.getGetcontactslists` | `read` | Get Contact: Get Contact Lists |
| `contacts.getManagemanycontacts` | `mailjet.api.contacts.getManagemanycontacts` | `read` | Get Contact: Manage Many Contacts |
| `contacts.list` | `mailjet.api.contacts.list` | `read` | List Contacts |
| `contacts.managecontactslists` | `mailjet.api.contacts.managecontactslists` | `destructive` | Contact: Manage Contact Lists |
| `contacts.managemanycontacts` | `mailjet.api.contacts.managemanycontacts` | `destructive` | Contact: Manage Many Contacts |
| `contacts.update` | `mailjet.api.contacts.update` | `write` | Update Contact |
| `contactslistsignup.get` | `mailjet.api.contactslistsignup.get` | `read` | Contact List Signup by ID |
| `contactslistsignup.list` | `mailjet.api.contactslistsignup.list` | `read` | Contact List Signup List |
| `contactstatistics.get` | `mailjet.api.contactstatistics.get` | `read` | Contact Statistics by ID |
| `contactstatistics.list` | `mailjet.api.contactstatistics.list` | `read` | Contact Statistics List |
| `csvimport.create` | `mailjet.api.csvimport.create` | `destructive` | Create CSV Import |
| `csvimport.get` | `mailjet.api.csvimport.get` | `read` | CSV Import by ID |
| `csvimport.update` | `mailjet.api.csvimport.update` | `destructive` | Update CSV Import |
| `dns.check` | `mailjet.api.dns.check` | `write` | DNS: Check |
| `dns.get` | `mailjet.api.dns.get` | `read` | DNS by ID |
| `dns.list` | `mailjet.api.dns.list` | `read` | DNS List |
| `domainstatistics.list` | `mailjet.api.domainstatistics.list` | `read` | Domain Statistics |
| `drafts.create` | `mailjet.api.drafts.create` | `write` | Create Campaign Draft |
| `drafts.createDetailcontent` | `mailjet.api.drafts.createDetailcontent` | `write` | Campaign Draft: Detail Content |
| `drafts.createSchedule` | `mailjet.api.drafts.createSchedule` | `destructive` | Campaign Draft: Schedule |
| `drafts.deleteSchedule` | `mailjet.api.drafts.deleteSchedule` | `destructive` | Delete Campaign Draft: Schedule |
| `drafts.get` | `mailjet.api.drafts.get` | `read` | Campaign Draft by ID |
| `drafts.getDetailcontent` | `mailjet.api.drafts.getDetailcontent` | `read` | Get Campaign Draft: Detail Content |
| `drafts.getSchedule` | `mailjet.api.drafts.getSchedule` | `read` | Get Campaign Draft: Schedule |
| `drafts.getStatus` | `mailjet.api.drafts.getStatus` | `read` | Get Campaign Draft: Status |
| `drafts.list` | `mailjet.api.drafts.list` | `read` | Campaign Draft List |
| `drafts.send` | `mailjet.api.drafts.send` | `destructive` | Campaign Draft: Send |
| `drafts.test` | `mailjet.api.drafts.test` | `destructive` | Campaign Draft: Test |
| `drafts.update` | `mailjet.api.drafts.update` | `write` | Update Campaign Draft |
| `drafts.updateSchedule` | `mailjet.api.drafts.updateSchedule` | `destructive` | Update Campaign Draft: Schedule |
| `email.send` | `mailjet.api.email.send` | `destructive` | Send an email message via Send API v3.1 |
| `email.sendLegacy` | `mailjet.api.email.sendLegacy` | `destructive` | Send an email message via Send API v3 |
| `geostatistics.list` | `mailjet.api.geostatistics.list` | `read` | Geographic Statistics |
| `graphstatistics.list` | `mailjet.api.graphstatistics.list` | `read` | Graph Statistics |
| `images.delete` | `mailjet.api.images.delete` | `destructive` | Delete an image |
| `images.get` | `mailjet.api.images.get` | `read` | Retrieve image metadata |
| `images.list` | `mailjet.api.images.list` | `read` | List image metadata |
| `images.update` | `mailjet.api.images.update` | `write` | Update image metadata |
| `labels.create` | `mailjet.api.labels.create` | `write` | Create a label |
| `labels.delete` | `mailjet.api.labels.delete` | `destructive` | Delete a label |
| `labels.get` | `mailjet.api.labels.get` | `read` | Retrieve a single label |
| `labels.list` | `mailjet.api.labels.list` | `read` | List labels |
| `labels.update` | `mailjet.api.labels.update` | `write` | Update a label |
| `legacyTemplates.create` | `mailjet.api.legacyTemplates.create` | `write` | Create Template |
| `legacyTemplates.createDetailcontent` | `mailjet.api.legacyTemplates.createDetailcontent` | `write` | Template: Detail Content |
| `legacyTemplates.delete` | `mailjet.api.legacyTemplates.delete` | `destructive` | Delete Template |
| `legacyTemplates.get` | `mailjet.api.legacyTemplates.get` | `read` | Template by ID |
| `legacyTemplates.getDetailcontent` | `mailjet.api.legacyTemplates.getDetailcontent` | `read` | Get Template: Detail Content |
| `legacyTemplates.list` | `mailjet.api.legacyTemplates.list` | `read` | Template List |
| `legacyTemplates.update` | `mailjet.api.legacyTemplates.update` | `write` | Update Template |
| `legacyTemplates.updateDetailcontent` | `mailjet.api.legacyTemplates.updateDetailcontent` | `write` | Update Template: Detail Content |
| `listRecipients.create` | `mailjet.api.listRecipients.create` | `write` | Create List Recipient |
| `listRecipients.delete` | `mailjet.api.listRecipients.delete` | `destructive` | Delete List Recipient |
| `listRecipients.get` | `mailjet.api.listRecipients.get` | `read` | List Recipient by ID |
| `listRecipients.list` | `mailjet.api.listRecipients.list` | `read` | List Recipient List |
| `listRecipients.update` | `mailjet.api.listRecipients.update` | `write` | Update List Recipient |
| `listrecipientstatistics.get` | `mailjet.api.listrecipientstatistics.get` | `read` | List Recipient Statistics by ID |
| `listrecipientstatistics.list` | `mailjet.api.listrecipientstatistics.list` | `read` | List Recipient Statistics |
| `lists.create` | `mailjet.api.lists.create` | `write` | Create Contact List |
| `lists.delete` | `mailjet.api.lists.delete` | `destructive` | Delete Contact List |
| `lists.get` | `mailjet.api.lists.get` | `read` | Contact List by ID |
| `lists.getImportlist` | `mailjet.api.lists.getImportlist` | `read` | Get Contact List: Import List |
| `lists.getManagemanycontacts` | `mailjet.api.lists.getManagemanycontacts` | `read` | Get Contact List: Manage Many Contacts |
| `lists.getVerify` | `mailjet.api.lists.getVerify` | `read` | Get Contact List: Verify |
| `lists.importlist` | `mailjet.api.lists.importlist` | `destructive` | Contact List: Import List |
| `lists.list` | `mailjet.api.lists.list` | `read` | List Contact Lists |
| `lists.managecontact` | `mailjet.api.lists.managecontact` | `destructive` | Contact List: Manage Contact |
| `lists.managemanycontacts` | `mailjet.api.lists.managemanycontacts` | `destructive` | Contact List: Manage Many Contacts |
| `lists.update` | `mailjet.api.lists.update` | `write` | Update Contact List |
| `lists.verify` | `mailjet.api.lists.verify` | `destructive` | Contact List: Verify |
| `liststatistics.get` | `mailjet.api.liststatistics.get` | `read` | List Statistics by ID |
| `liststatistics.list` | `mailjet.api.liststatistics.list` | `read` | List Statistics |
| `messagehistory.get` | `mailjet.api.messagehistory.get` | `read` | Message History by ID |
| `messageinformation.get` | `mailjet.api.messageinformation.get` | `read` | Message Information by ID |
| `messageinformation.list` | `mailjet.api.messageinformation.list` | `read` | Message Information |
| `messages.get` | `mailjet.api.messages.get` | `read` | Message by ID |
| `messages.list` | `mailjet.api.messages.list` | `read` | Message List |
| `messagestatistics.get` | `mailjet.api.messagestatistics.get` | `read` | Message Statistics by ID |
| `messagestatistics.list` | `mailjet.api.messagestatistics.list` | `read` | Message Statistics |
| `metaSenders.create` | `mailjet.api.metaSenders.create` | `destructive` | Create Meta Sender |
| `metaSenders.get` | `mailjet.api.metaSenders.get` | `read` | Meta Sender by ID |
| `metaSenders.list` | `mailjet.api.metaSenders.list` | `read` | Meta Sender List |
| `metaSenders.update` | `mailjet.api.metaSenders.update` | `destructive` | Update Metasender |
| `myprofile.get` | `mailjet.api.myprofile.get` | `read` | My Profile |
| `myprofile.update` | `mailjet.api.myprofile.update` | `write` | Update My Profile |
| `newsletters.create` | `mailjet.api.newsletters.create` | `write` | Create Newsletter |
| `newsletters.createDetailcontent` | `mailjet.api.newsletters.createDetailcontent` | `write` | Newsletter: Detail Content |
| `newsletters.createSchedule` | `mailjet.api.newsletters.createSchedule` | `destructive` | Newsletter: Schedule |
| `newsletters.deleteDetailcontent` | `mailjet.api.newsletters.deleteDetailcontent` | `destructive` | Delete Newsletter: Detail Content |
| `newsletters.deleteSchedule` | `mailjet.api.newsletters.deleteSchedule` | `destructive` | Delete Newsletter: Schedule |
| `newsletters.get` | `mailjet.api.newsletters.get` | `read` | Newsletter by ID |
| `newsletters.getDetailcontent` | `mailjet.api.newsletters.getDetailcontent` | `read` | Get Newsletter: Detail Content |
| `newsletters.getSchedule` | `mailjet.api.newsletters.getSchedule` | `read` | Get Newsletter: Schedule |
| `newsletters.getStatus` | `mailjet.api.newsletters.getStatus` | `read` | Get Newsletter: Status |
| `newsletters.list` | `mailjet.api.newsletters.list` | `read` | Newsletter List |
| `newsletters.send` | `mailjet.api.newsletters.send` | `destructive` | Newsletter: Send |
| `newsletters.test` | `mailjet.api.newsletters.test` | `destructive` | Newsletter: Test |
| `newsletters.update` | `mailjet.api.newsletters.update` | `write` | Update Newsletter |
| `newsletters.updateDetailcontent` | `mailjet.api.newsletters.updateDetailcontent` | `write` | Update Newsletter: Detail Content |
| `newsletters.updateSchedule` | `mailjet.api.newsletters.updateSchedule` | `destructive` | Update Newsletter: Schedule |
| `openinformation.get` | `mailjet.api.openinformation.get` | `read` | Open Information by ID |
| `openinformation.list` | `mailjet.api.openinformation.list` | `read` | Open Information |
| `openstatistics.list` | `mailjet.api.openstatistics.list` | `read` | Open Statistics |
| `segments.create` | `mailjet.api.segments.create` | `write` | Create Contact Filter |
| `segments.delete` | `mailjet.api.segments.delete` | `destructive` | Delete Contact Filter |
| `segments.get` | `mailjet.api.segments.get` | `read` | Contact Filter by ID |
| `segments.list` | `mailjet.api.segments.list` | `read` | Contact Filter List |
| `segments.update` | `mailjet.api.segments.update` | `write` | Update Contact Filter |
| `senders.create` | `mailjet.api.senders.create` | `destructive` | Create Sender |
| `senders.delete` | `mailjet.api.senders.delete` | `destructive` | Delete Sender |
| `senders.get` | `mailjet.api.senders.get` | `read` | Sender by ID |
| `senders.list` | `mailjet.api.senders.list` | `read` | Sender List |
| `senders.update` | `mailjet.api.senders.update` | `destructive` | Update Sender |
| `senders.validate` | `mailjet.api.senders.validate` | `destructive` | Sender: Validate |
| `senderstatistics.get` | `mailjet.api.senderstatistics.get` | `read` | Sender Statistics by ID |
| `senderstatistics.list` | `mailjet.api.senderstatistics.list` | `read` | Sender Statistics |
| `statcounters.list` | `mailjet.api.statcounters.list` | `read` | Stat Counters List |
| `statistics.listLinkclick` | `mailjet.api.statistics.listLinkclick` | `read` | Link Click Statistics |
| `statistics.listRecipientesp` | `mailjet.api.statistics.listRecipientesp` | `read` | Recipient ESP Statistics |
| `templates.contentsLock` | `mailjet.api.templates.contentsLock` | `write` | Lock template content |
| `templates.contentsPublish` | `mailjet.api.templates.contentsPublish` | `destructive` | Publish template content |
| `templates.contentsUnlock` | `mailjet.api.templates.contentsUnlock` | `write` | Unlock template content |
| `templates.create` | `mailjet.api.templates.create` | `write` | Create a template |
| `templates.createContents` | `mailjet.api.templates.createContents` | `write` | Create template content |
| `templates.delete` | `mailjet.api.templates.delete` | `destructive` | Delete a template |
| `templates.get` | `mailjet.api.templates.get` | `read` | Retrieve a single template |
| `templates.getContents` | `mailjet.api.templates.getContents` | `read` | List all template content |
| `templates.getContentsByType` | `mailjet.api.templates.getContentsByType` | `read` | Get template content by status |
| `templates.list` | `mailjet.api.templates.list` | `read` | List of templates |
| `templates.update` | `mailjet.api.templates.update` | `write` | Update a template |
| `templates.updateContents` | `mailjet.api.templates.updateContents` | `write` | Update template content |
| `toplinkclicked.list` | `mailjet.api.toplinkclicked.list` | `read` | Top Link Clicked List |
| `user.get` | `mailjet.api.user.get` | `read` | User List |
| `user.update` | `mailjet.api.user.update` | `destructive` | Update User |
| `useragentstatistics.list` | `mailjet.api.useragentstatistics.list` | `read` | User Agent Statistics |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mailjet

## License

Apache-2.0
