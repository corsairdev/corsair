# @corsair-dev/sinch

Manage Sinch conversations, SMS batches, contacts and numbers, initiate calls and verifications, send faxes and receive signed Conversation events.

## Install

```bash
pnpm add @corsair-dev/sinch
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `apps.delete` | `sinch.api.apps.delete` | `destructive` | Delete an app. |
| `apps.get` | `sinch.api.apps.get` | `read` | Get an app. |
| `apps.list` | `sinch.api.apps.list` | `read` | List all apps for a given project. |
| `capability.query` | `sinch.api.capability.query` | `read` | Capability lookup. |
| `consents.getConsents` | `sinch.api.consents.getConsents` | `read` | Get identities from consent list. |
| `consents.getConsentsAuditRecords` | `sinch.api.consents.getConsentsAuditRecords` | `read` | Get audit records from consent lists. |
| `contacts.create` | `sinch.api.contacts.create` | `write` | Create a Contact. |
| `contacts.delete` | `sinch.api.contacts.delete` | `destructive` | Delete a Contact. |
| `contacts.get` | `sinch.api.contacts.get` | `read` | Get a Contact. |
| `contacts.getChannelProfile` | `sinch.api.contacts.getChannelProfile` | `read` | Get Channel Profile. |
| `contacts.list` | `sinch.api.contacts.list` | `read` | List Contacts. |
| `contacts.listIdentityConflicts` | `sinch.api.contacts.listIdentityConflicts` | `read` | Lists Contact Identity Conflicts. |
| `contacts.merge` | `sinch.api.contacts.merge` | `destructive` | Merge two Contacts. |
| `contacts.update` | `sinch.api.contacts.update` | `write` | Update a Contact. |
| `conversations.create` | `sinch.api.conversations.create` | `write` | Create a conversation. |
| `conversations.delete` | `sinch.api.conversations.delete` | `destructive` | Delete a conversation. |
| `conversations.get` | `sinch.api.conversations.get` | `read` | Get a conversation. |
| `conversations.injectMessage` | `sinch.api.conversations.injectMessage` | `destructive` | Inject a message. |
| `conversations.list` | `sinch.api.conversations.list` | `read` | List conversations. |
| `conversations.listRecent` | `sinch.api.conversations.listRecent` | `read` | List recent conversations. |
| `conversations.stopActiveConversation` | `sinch.api.conversations.stopActiveConversation` | `destructive` | Stop conversation. |
| `conversations.update` | `sinch.api.conversations.update` | `destructive` | Update a conversation. |
| `events.injectEvent` | `sinch.api.events.injectEvent` | `destructive` | Inject an event. |
| `events.send` | `sinch.api.events.send` | `destructive` | Send an event. |
| `fax.addCoverPage` | `sinch.api.fax.addCoverPage` | `write` | Add cover page. |
| `fax.createBlockRule` | `sinch.api.fax.createBlockRule` | `destructive` | Create a number blocking rule. |
| `fax.createDomain` | `sinch.api.fax.createDomain` | `destructive` | Create a domain. |
| `fax.createEmailForProject` | `sinch.api.fax.createEmailForProject` | `destructive` | Add an email. |
| `fax.createService` | `sinch.api.fax.createService` | `destructive` | Create a service. |
| `fax.deleteBlockRule` | `sinch.api.fax.deleteBlockRule` | `destructive` | Delete a number blocking rule. |
| `fax.deleteContentById` | `sinch.api.fax.deleteContentById` | `destructive` | Delete fax content. |
| `fax.deleteCoverPage` | `sinch.api.fax.deleteCoverPage` | `destructive` | Delete a cover page. |
| `fax.deleteDomain` | `sinch.api.fax.deleteDomain` | `destructive` | Delete domain. |
| `fax.deleteEmail` | `sinch.api.fax.deleteEmail` | `destructive` | Remove email. |
| `fax.download` | `sinch.api.fax.download` | `read` | Download a fax PDF up to 128 MiB as a file. |
| `fax.get` | `sinch.api.fax.get` | `read` | Get fax. |
| `fax.getBlockRule` | `sinch.api.fax.getBlockRule` | `read` | Get a number blocking rule. |
| `fax.getCoverPage` | `sinch.api.fax.getCoverPage` | `read` | Get a cover page. |
| `fax.getDomain` | `sinch.api.fax.getDomain` | `read` | Get domain. |
| `fax.getEmailsForNumber` | `sinch.api.fax.getEmailsForNumber` | `read` | List emails for a number. |
| `fax.getEmailsForProject` | `sinch.api.fax.getEmailsForProject` | `read` | List emails. |
| `fax.getNumbersByEmail` | `sinch.api.fax.getNumbersByEmail` | `read` | Get numbers for email. |
| `fax.getService` | `sinch.api.fax.getService` | `read` | Get a service. |
| `fax.getTemplate` | `sinch.api.fax.getTemplate` | `read` | Get template. |
| `fax.list` | `sinch.api.fax.list` | `read` | List faxes. |
| `fax.listBlockRules` | `sinch.api.fax.listBlockRules` | `read` | List number blocking rules. |
| `fax.listCoverPages` | `sinch.api.fax.listCoverPages` | `read` | List cover pages. |
| `fax.listDomains` | `sinch.api.fax.listDomains` | `read` | List domains. |
| `fax.listNumbersForService` | `sinch.api.fax.listNumbersForService` | `read` | List numbers for service. |
| `fax.listServices` | `sinch.api.fax.listServices` | `read` | List services. |
| `fax.listTemplates` | `sinch.api.fax.listTemplates` | `read` | List templates for domain. |
| `fax.patchBlockRule` | `sinch.api.fax.patchBlockRule` | `destructive` | Update a number blocking rule. |
| `fax.removeService` | `sinch.api.fax.removeService` | `destructive` | Remove a service. |
| `fax.send` | `sinch.api.fax.send` | `destructive` | Send a fax. |
| `fax.suspendNumber` | `sinch.api.fax.suspendNumber` | `destructive` | Suspend a number on the service. |
| `fax.updateBlockRule` | `sinch.api.fax.updateBlockRule` | `destructive` | Update a number blocking rule. |
| `fax.updateEmail` | `sinch.api.fax.updateEmail` | `destructive` | Update numbers for email. |
| `fax.updateService` | `sinch.api.fax.updateService` | `destructive` | Update a Service. |
| `fax.updateTemplate` | `sinch.api.fax.updateTemplate` | `write` | Update template. |
| `fax.verifyDomain` | `sinch.api.fax.verifyDomain` | `read` | Verify domain. |
| `messages.delete` | `sinch.api.messages.delete` | `destructive` | Delete a message. |
| `messages.get` | `sinch.api.messages.get` | `read` | Get a message. |
| `messages.list` | `sinch.api.messages.list` | `read` | List messages. |
| `messages.listByChannelIdentity` | `sinch.api.messages.listByChannelIdentity` | `read` | List messages by channel identity. |
| `messages.send` | `sinch.api.messages.send` | `destructive` | Send a message. |
| `messages.updateMetadata` | `sinch.api.messages.updateMetadata` | `write` | Update message metadata. |
| `numbers.createNumberOrder` | `sinch.api.numbers.createNumberOrder` | `destructive` | Create a number order. |
| `numbers.deprovisionEmergencyAddress` | `sinch.api.numbers.deprovisionEmergencyAddress` | `destructive` | Remove the emergency address for a number. |
| `numbers.getActiveNumber` | `sinch.api.numbers.getActiveNumber` | `read` | Retrieve an active phone number. |
| `numbers.getAvailableNumber` | `sinch.api.numbers.getAvailableNumber` | `read` | Search for a specific phone number. |
| `numbers.getCallbackConfiguration` | `sinch.api.numbers.getCallbackConfiguration` | `read` | Get callbacks configuration. |
| `numbers.getEmergencyAddress` | `sinch.api.numbers.getEmergencyAddress` | `read` | Get the emergency address for a number. |
| `numbers.getNumberOrder` | `sinch.api.numbers.getNumberOrder` | `read` | Get a number order. |
| `numbers.getNumberOrderRegistration` | `sinch.api.numbers.getNumberOrderRegistration` | `read` | Get number order registration. |
| `numbers.listActiveNumbers` | `sinch.api.numbers.listActiveNumbers` | `read` | Lists active numbers for a project. |
| `numbers.listAvailableNumbers` | `sinch.api.numbers.listAvailableNumbers` | `read` | Search for available phone numbers. |
| `numbers.listAvailableRegions` | `sinch.api.numbers.listAvailableRegions` | `read` | List available regions. |
| `numbers.lookupNumberRequirements` | `sinch.api.numbers.lookupNumberRequirements` | `read` | Lookup number requirements. |
| `numbers.provisionEmergencyAddress` | `sinch.api.numbers.provisionEmergencyAddress` | `destructive` | Add a emergency address for a number. |
| `numbers.releaseNumber` | `sinch.api.numbers.releaseNumber` | `destructive` | Release an active number from the project. |
| `numbers.submitNumberOrder` | `sinch.api.numbers.submitNumberOrder` | `destructive` | Submit number order. |
| `numbers.updateActiveNumber` | `sinch.api.numbers.updateActiveNumber` | `destructive` | Update an active phone number. |
| `numbers.updateCallbackConfiguration` | `sinch.api.numbers.updateCallbackConfiguration` | `destructive` | Update callback configuration. |
| `numbers.updateNumberOrderRegistration` | `sinch.api.numbers.updateNumberOrderRegistration` | `write` | Update number order registration. |
| `numbers.validateEmergencyAddress` | `sinch.api.numbers.validateEmergencyAddress` | `read` | Validate the emergency address for a number. |
| `projectSettings.createSettings` | `sinch.api.projectSettings.createSettings` | `destructive` | Create Project Settings. |
| `projectSettings.deleteSettings` | `sinch.api.projectSettings.deleteSettings` | `destructive` | Delete Project Settings. |
| `projectSettings.getSettings` | `sinch.api.projectSettings.getSettings` | `read` | Get Project Settings. |
| `projectSettings.updateSettings` | `sinch.api.projectSettings.updateSettings` | `destructive` | Update Project Settings. |
| `sms.cancelBatchMessage` | `sinch.api.sms.cancelBatchMessage` | `destructive` | Cancel a batch message. |
| `sms.createGroup` | `sinch.api.sms.createGroup` | `write` | Create a group. |
| `sms.deleteGroup` | `sinch.api.sms.deleteGroup` | `destructive` | Delete a group. |
| `sms.deliveryFeedback` | `sinch.api.sms.deliveryFeedback` | `destructive` | Send delivery feedback for a message. |
| `sms.getBatchMessage` | `sinch.api.sms.getBatchMessage` | `read` | Get a batch message. |
| `sms.getDeliveryReportByBatchId` | `sinch.api.sms.getDeliveryReportByBatchId` | `read` | Retrieve a delivery report. |
| `sms.getDeliveryReportByPhoneNumber` | `sinch.api.sms.getDeliveryReportByPhoneNumber` | `read` | Retrieve a recipient delivery report. |
| `sms.getDeliveryReports` | `sinch.api.sms.getDeliveryReports` | `read` | Retrieve a list of delivery reports. |
| `sms.getMembers` | `sinch.api.sms.getMembers` | `read` | Get phone numbers for a group. |
| `sms.listBatches` | `sinch.api.sms.listBatches` | `read` | List Batches. |
| `sms.listGroups` | `sinch.api.sms.listGroups` | `read` | List Groups. |
| `sms.listInboundMessages` | `sinch.api.sms.listInboundMessages` | `read` | List incoming messages. |
| `sms.previewBatch` | `sinch.api.sms.previewBatch` | `read` | Dry run. |
| `sms.replaceBatch` | `sinch.api.sms.replaceBatch` | `destructive` | Replace a batch. |
| `sms.replaceGroup` | `sinch.api.sms.replaceGroup` | `destructive` | Replace a group. |
| `sms.retrieveGroup` | `sinch.api.sms.retrieveGroup` | `read` | Retrieve a group. |
| `sms.retrieveInboundMessage` | `sinch.api.sms.retrieveInboundMessage` | `read` | Retrieve inbound message. |
| `sms.send` | `sinch.api.sms.send` | `destructive` | Send text, binary data or media. For mt_media set body.url and optionally body.message. SMS or MMS charges apply. |
| `sms.updateBatchMessage` | `sinch.api.sms.updateBatchMessage` | `destructive` | Update a Batch message. |
| `sms.updateGroup` | `sinch.api.sms.updateGroup` | `destructive` | Update a group. |
| `transcoding.transcodeMessage` | `sinch.api.transcoding.transcodeMessage` | `read` | Transcode a message. |
| `verification.check` | `sinch.api.verification.check` | `destructive` | Check a recipient-supplied code or flash call number. Failed attempts count toward the limit. |
| `verification.getStatusById` | `sinch.api.verification.getStatusById` | `read` | Get verification by ID. |
| `verification.getStatusByIdentity` | `sinch.api.verification.getStatusByIdentity` | `read` | Get verification by Identity. |
| `verification.getStatusByReference` | `sinch.api.verification.getStatusByReference` | `read` | Get verification by Reference. |
| `verification.startVerification` | `sinch.api.verification.startVerification` | `destructive` | Start a verification for a phone number or email address. Save the ID for verification.check. |
| `voice.callouts` | `sinch.api.voice.callouts` | `destructive` | Dial a destination with text to speech, a custom call flow or a conference. Call charges apply. |
| `voice.getCallbackUrls` | `sinch.api.voice.getCallbackUrls` | `read` | Get Callback URLs. |
| `voice.getCallResult` | `sinch.api.voice.getCallResult` | `read` | Get information about a call. |
| `voice.getConferenceInfo` | `sinch.api.voice.getConferenceInfo` | `read` | Get Conference Info. |
| `voice.getNumbers` | `sinch.api.voice.getNumbers` | `read` | List phone numbers assigned to the application and their calling capabilities. |
| `voice.kickConferenceAll` | `sinch.api.voice.kickConferenceAll` | `destructive` | Kick Conference All. |
| `voice.kickConferenceParticipant` | `sinch.api.voice.kickConferenceParticipant` | `destructive` | Kick Conference Participant. |
| `voice.manageCallWithCallLeg` | `sinch.api.voice.manageCallWithCallLeg` | `destructive` | Manage Call with `callLeg`. |
| `voice.manageConferenceParticipant` | `sinch.api.voice.manageConferenceParticipant` | `destructive` | Manage Conference Participant. |
| `voice.unassignNumber` | `sinch.api.voice.unassignNumber` | `destructive` | Un-assign number. |
| `voice.updateCall` | `sinch.api.voice.updateCall` | `destructive` | Update a call in progress. |
| `voice.updateCallbackUrls` | `sinch.api.voice.updateCallbackUrls` | `destructive` | Update Callbacks. |
| `voice.updateNumbers` | `sinch.api.voice.updateNumbers` | `destructive` | Update Numbers. |
| `webhooks.create` | `sinch.api.webhooks.create` | `destructive` | Create a new webhook. |
| `webhooks.delete` | `sinch.api.webhooks.delete` | `destructive` | Delete an existing webhook. |
| `webhooks.get` | `sinch.api.webhooks.get` | `read` | Get a webhook. |
| `webhooks.list` | `sinch.api.webhooks.list` | `read` | List webhooks. |
| `webhooks.update` | `sinch.api.webhooks.update` | `destructive` | Update an existing webhook. |

## Auth

In Sinch Build, open Settings and create an access key for the project.

## Webhooks

Handles 22 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sinch

## License

Apache-2.0
