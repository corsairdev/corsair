# @corsair-dev/getaccept

Create, send and track documents for signing in GetAccept, with templates, envelopes, contacts, products, videos and teams.

## Install

```bash
pnpm add @corsair-dev/getaccept
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getSettings` | `getaccept.api.account.getSettings` | `read` | Read the settings of the company. |
| `account.listFeatures` | `getaccept.api.account.listFeatures` | `read` | List what the GetAccept plan of the company includes. |
| `account.listNotifications` | `getaccept.api.account.listNotifications` | `read` | List your newest notifications. |
| `account.test` | `getaccept.api.account.test` | `read` | Check the sign-in and read which user and company it belongs to. |
| `attachments.list` | `getaccept.api.attachments.list` | `read` | List the attachments you can add to documents. |
| `attachments.listForDocument` | `getaccept.api.attachments.listForDocument` | `read` | List the attachments of a document or template. |
| `attachments.upload` | `getaccept.api.attachments.upload` | `write` | Upload a file of up to 20 MB that you can attach to many documents. Pass its id in documents.create. |
| `attachments.uploadToDocument` | `getaccept.api.attachments.uploadToDocument` | `destructive` | Put a file in an attachment slot of a document that nobody has signed. Recipients of a sent document can see it. |
| `comments.create` | `getaccept.api.comments.create` | `destructive` | Write a chat message on a document. Its recipients can read it and get an email. |
| `comments.list` | `getaccept.api.comments.list` | `read` | List the chat messages on a document. |
| `comments.listLatest` | `getaccept.api.comments.listLatest` | `read` | List the last chat message on each document, newest first. |
| `contacts.create` | `getaccept.api.contacts.create` | `destructive` | Add a contact with an email address or a mobile number. If one with that email exists, it is changed instead: title, mobile, note, phone and company details you leave out are cleared. |
| `contacts.delete` | `getaccept.api.contacts.delete` | `destructive` | Delete a contact. |
| `contacts.list` | `getaccept.api.contacts.list` | `read` | List contacts. Search by name, company or email. |
| `dataProperties.create` | `getaccept.api.dataProperties.create` | `write` | Define a custom data property for documents. |
| `dataProperties.delete` | `getaccept.api.dataProperties.delete` | `destructive` | Delete a custom data property. New documents can no longer use it. |
| `dataProperties.list` | `getaccept.api.dataProperties.list` | `read` | List the custom data properties documents can have. |
| `dataProperties.update` | `getaccept.api.dataProperties.update` | `write` | Edit a custom data property. |
| `documentData.create` | `getaccept.api.documentData.create` | `write` | Add custom data to a document. Define the property first with dataProperties.create. |
| `documentData.delete` | `getaccept.api.documentData.delete` | `destructive` | Delete a custom data value from a document. |
| `documentData.get` | `getaccept.api.documentData.get` | `read` | Read one custom data value of a document. |
| `documentData.list` | `getaccept.api.documentData.list` | `read` | List the custom data of a document. |
| `documentData.update` | `getaccept.api.documentData.update` | `write` | Change a custom data value of a document. |
| `documents.archiveSigned` | `getaccept.api.documents.archiveSigned` | `write` | Add a document that was signed somewhere else to the archive, with its dates and company. |
| `documents.create` | `getaccept.api.documents.create` | `write` | Create a draft document. Use file_ids from files.upload, or a template_id. Wait until documents.getStatus says draft, then send it with documents.send. |
| `documents.createAndSend` | `getaccept.api.documents.createAndSend` | `destructive` | Create a document and email it to its recipients, now or at scheduled_sending_time. Use file_ids from files.upload, or a template_id. |
| `documents.createVersion` | `getaccept.api.documents.createVersion` | `destructive` | Make a new copy of a sent document to edit. With recall_original the old one is taken back. |
| `documents.download` | `getaccept.api.documents.download` | `read` | Download a document as a PDF. A signed document includes its signatures. |
| `documents.forward` | `getaccept.api.documents.forward` | `destructive` | Send a document to another person, as a copy or with the right to sign. |
| `documents.get` | `getaccept.api.documents.get` | `read` | Read one document with its recipients and status. |
| `documents.getByExternalId` | `getaccept.api.documents.getByExternalId` | `read` | Read one of your own documents by the ID you gave it. |
| `documents.getLatest` | `getaccept.api.documents.getLatest` | `read` | Read the newest document. |
| `documents.getStatus` | `getaccept.api.documents.getStatus` | `read` | Read the status of a document, with the reason if a recipient rejected it. |
| `documents.list` | `getaccept.api.documents.list` | `read` | List documents. Set showall for the whole company and showteam for your team. Raise offset by limit to read more. |
| `documents.listEvents` | `getaccept.api.documents.listEvents` | `read` | List what happened to a document: sent, opened, signed and more. |
| `documents.listLog` | `getaccept.api.documents.listLog` | `read` | Read the detailed log of a document. |
| `documents.listPages` | `getaccept.api.documents.listPages` | `read` | List the pages of a document. |
| `documents.listPageTimes` | `getaccept.api.documents.listPageTimes` | `read` | Read how many seconds each recipient spent on each page. |
| `documents.markLost` | `getaccept.api.documents.markLost` | `destructive` | Mark the deal of a document as lost. |
| `documents.markSigned` | `getaccept.api.documents.markSigned` | `destructive` | Mark a document as signed, with a signed file from files.upload if you have one. This cannot be undone. |
| `documents.preview` | `getaccept.api.documents.preview` | `read` | Make a preview of a document or template with test data. Nothing is sent or saved. |
| `documents.publishRevision` | `getaccept.api.documents.publishRevision` | `destructive` | Show recipients the current content of a document that is already out. With send_document they get an email. |
| `documents.recallOrDelete` | `getaccept.api.documents.recallOrDelete` | `destructive` | Take back a sent document so nobody can sign it, or delete one for good if it was never sent or is already taken back. |
| `documents.seal` | `getaccept.api.documents.seal` | `destructive` | Lock a document and get a personal signing link for each recipient. GetAccept sends no email, so share the links yourself. |
| `documents.send` | `getaccept.api.documents.send` | `destructive` | Email a document to its recipients to read or sign. It must have the status draft. |
| `documents.sendToRecipients` | `getaccept.api.documents.sendToRecipients` | `destructive` | Email a sealed document to some of its recipients. |
| `documents.setExpiration` | `getaccept.api.documents.setExpiration` | `destructive` | Change when a document expires. Recipients get a message if you set send_notification. |
| `documents.update` | `getaccept.api.documents.update` | `destructive` | Change a document: value, tags, dates, who can see it or who gets the signed copy. What you can change depends on its status. |
| `documentTypes.list` | `getaccept.api.documentTypes.list` | `read` | List the document types of the company, such as sales or HR. |
| `emailTemplates.create` | `getaccept.api.emailTemplates.create` | `write` | Create an email template. |
| `emailTemplates.get` | `getaccept.api.emailTemplates.get` | `read` | Read one email template with its HTML. |
| `emailTemplates.list` | `getaccept.api.emailTemplates.list` | `read` | List email templates. |
| `emailTemplates.update` | `getaccept.api.emailTemplates.update` | `write` | Edit an email template. New emails use it. |
| `envelopes.create` | `getaccept.api.envelopes.create` | `write` | Create an envelope of draft documents from templates or uploaded files. Lock it with envelopes.seal to get the signing links. |
| `envelopes.createAndSend` | `getaccept.api.envelopes.createAndSend` | `destructive` | Create an envelope from templates or uploaded files and email each recipient a link to sign it now. |
| `envelopes.delete` | `getaccept.api.envelopes.delete` | `destructive` | Delete an envelope. Its documents stay. |
| `envelopes.get` | `getaccept.api.envelopes.get` | `read` | Read an envelope with its documents, their status and the recipients. |
| `envelopes.list` | `getaccept.api.envelopes.list` | `read` | List envelopes. An envelope holds several documents that are signed in one go. |
| `envelopes.seal` | `getaccept.api.envelopes.seal` | `destructive` | Lock all documents of an envelope and get a personal signing link for each recipient. GetAccept sends no email, so share the links yourself. |
| `envelopes.update` | `getaccept.api.envelopes.update` | `write` | Edit the name, your own ID or the welcome message of an envelope. Recipients see the message above the documents. Fields left out keep their values. |
| `fields.create` | `getaccept.api.fields.create` | `write` | Add a field to a page of a document that is not sent yet. A page is 900 units wide. |
| `fields.fill` | `getaccept.api.fields.fill` | `destructive` | Fill in fields of a document by ID or by name. This works until a recipient has signed, so it can change a document they already have. |
| `fields.getValues` | `getaccept.api.fields.getValues` | `read` | Read what the fields of a document contain. |
| `fields.list` | `getaccept.api.fields.list` | `read` | List the fields of a document or template. |
| `files.upload` | `getaccept.api.files.upload` | `write` | Upload a file of up to 20 MB for a document. PDF works best, and Office files and images are converted. Pass file_id in documents.create within 48 hours. |
| `folders.get` | `getaccept.api.folders.get` | `read` | Read a folder with the folders in it. |
| `folders.list` | `getaccept.api.folders.list` | `read` | List the main folders for templates or archived documents. |
| `messageTemplates.create` | `getaccept.api.messageTemplates.create` | `write` | Create a set of message texts. GetAccept does not say whether type default replaces the default set of the company. |
| `messageTemplates.get` | `getaccept.api.messageTemplates.get` | `read` | Read one set of message texts. |
| `messageTemplates.list` | `getaccept.api.messageTemplates.list` | `read` | List the sets of texts for sending, reminding and thanking recipients. |
| `messageTemplates.update` | `getaccept.api.messageTemplates.update` | `write` | Edit a set of message texts. New messages use it. |
| `pricing.get` | `getaccept.api.pricing.get` | `read` | Read the pricing tables of a document. |
| `pricing.update` | `getaccept.api.pricing.update` | `destructive` | Change the pricing tables of a document nobody has signed. Recipients of a sent document see the new prices. |
| `products.create` | `getaccept.api.products.create` | `write` | Add a product to the product library. |
| `products.delete` | `getaccept.api.products.delete` | `destructive` | Delete a product from the library for good. |
| `products.list` | `getaccept.api.products.list` | `read` | List the products you can put in pricing tables. |
| `products.listProperties` | `getaccept.api.products.listProperties` | `read` | List your own fields for products. |
| `products.update` | `getaccept.api.products.update` | `write` | Edit a product. Fields left out keep their values. |
| `recipients.list` | `getaccept.api.recipients.list` | `read` | List the recipients of a document with their status. |
| `recipients.removeSigner` | `getaccept.api.recipients.removeSigner` | `destructive` | Take away the right of a recipient to sign. They can still read the document. |
| `reminders.getOptions` | `getaccept.api.reminders.getOptions` | `read` | Read what you need to send a reminder by text message. |
| `reminders.send` | `getaccept.api.reminders.send` | `destructive` | Remind the recipients of a document by email or text message. |
| `salesforce.connect` | `getaccept.api.salesforce.connect` | `destructive` | Connect a Salesforce account, so document events go there. |
| `salesforce.disconnect` | `getaccept.api.salesforce.disconnect` | `destructive` | Disconnect a Salesforce account. |
| `salesforce.list` | `getaccept.api.salesforce.list` | `read` | List the Salesforce accounts connected for webhooks. |
| `salesforce.test` | `getaccept.api.salesforce.test` | `read` | Check that the connection to a Salesforce account works. |
| `subscriptions.create` | `getaccept.api.subscriptions.create` | `destructive` | Send one kind of document event to an https address. Events carry names and email addresses. GetAccept does not sign events, so put a secret of yours in payload and check it. |
| `subscriptions.delete` | `getaccept.api.subscriptions.delete` | `destructive` | Delete a webhook, so its address stops getting events. |
| `subscriptions.get` | `getaccept.api.subscriptions.get` | `read` | Read one webhook. The payload you added is hidden. |
| `subscriptions.list` | `getaccept.api.subscriptions.list` | `read` | List webhooks. The payload you added to one is hidden. |
| `subscriptions.listErrors` | `getaccept.api.subscriptions.listErrors` | `read` | List the newest failed webhook deliveries. |
| `subscriptions.listEvents` | `getaccept.api.subscriptions.listEvents` | `read` | List the document events a webhook can get. |
| `subscriptions.replace` | `getaccept.api.subscriptions.replace` | `destructive` | Replace a webhook. Send every setting again, including the payload, which reads hide. |
| `subscriptions.sendTest` | `getaccept.api.subscriptions.sendTest` | `destructive` | Send a test event about a document to every active webhook for that event. |
| `tags.list` | `getaccept.api.tags.list` | `read` | List the document tags of the company. |
| `teams.addUser` | `getaccept.api.teams.addUser` | `destructive` | Add a user to a team. They can see its documents. |
| `teams.create` | `getaccept.api.teams.create` | `write` | Create a team. |
| `teams.delete` | `getaccept.api.teams.delete` | `destructive` | Delete a team. |
| `teams.list` | `getaccept.api.teams.list` | `read` | List teams that have members. |
| `teams.listUsers` | `getaccept.api.teams.listUsers` | `read` | List the users in a team. |
| `teams.removeUser` | `getaccept.api.teams.removeUser` | `destructive` | Remove a user from a team. |
| `teams.update` | `getaccept.api.teams.update` | `destructive` | Change a team and what its members can see. |
| `templates.get` | `getaccept.api.templates.get` | `read` | Read one template. |
| `templates.getEditorLink` | `getaccept.api.templates.getEditorLink` | `write` | Get a link to edit a template that is stored in Google Docs. Without external_editor_id, GetAccept makes a copy in Google Drive and links to that. |
| `templates.getPricing` | `getaccept.api.templates.getPricing` | `read` | Read the pricing tables of a template. |
| `templates.list` | `getaccept.api.templates.list` | `read` | List document templates. Without folder_id you get the ones in the main folder. |
| `templates.listFieldRoles` | `getaccept.api.templates.listFieldRoles` | `read` | List which role fills in each field of a template. |
| `templates.listFields` | `getaccept.api.templates.listFields` | `read` | List the fields of a template. |
| `templates.listImages` | `getaccept.api.templates.listImages` | `read` | List the images you can replace in a template. |
| `templates.listRoles` | `getaccept.api.templates.listRoles` | `read` | List the recipient roles of a template. |
| `templates.updatePricing` | `getaccept.api.templates.updatePricing` | `write` | Change the pricing tables of a template. New documents use them. |
| `users.create` | `getaccept.api.users.create` | `destructive` | Add a user to the company. They get an invitation by email unless you set skip_invitation. |
| `users.deactivate` | `getaccept.api.users.deactivate` | `destructive` | Stop a user from signing in to the company. |
| `users.delete` | `getaccept.api.users.delete` | `destructive` | Remove a user from the company and its teams. |
| `users.get` | `getaccept.api.users.get` | `read` | Read one user. |
| `users.getMe` | `getaccept.api.users.getMe` | `read` | Read your own user, with the companies you can open. |
| `users.getMyStatistics` | `getaccept.api.users.getMyStatistics` | `read` | Read how your own documents are doing. |
| `users.getSession` | `getaccept.api.users.getSession` | `read` | Read the session details of a user, such as role, language and company. |
| `users.getStatistics` | `getaccept.api.users.getStatistics` | `read` | Read how the documents of a user are doing. |
| `users.list` | `getaccept.api.users.list` | `read` | List the users of the company. |
| `users.updateMe` | `getaccept.api.users.updateMe` | `write` | Edit your own profile. |
| `videos.get` | `getaccept.api.videos.get` | `read` | Read one video. |
| `videos.getJob` | `getaccept.api.videos.getJob` | `read` | Read whether an uploaded video is ready. |
| `videos.list` | `getaccept.api.videos.list` | `read` | List videos you can add to documents. |
| `videos.upload` | `getaccept.api.videos.upload` | `write` | Upload a video of up to 25 MB to show with a document. Check videos.getJob with the job_id until it is ready. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/getaccept

## License

Apache-2.0
