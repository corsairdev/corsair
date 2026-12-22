# @corsair-dev/infobip

Send SMS, MMS, email, WhatsApp, Viber and RCS messages, place voice calls, manage forms, people, templates and numbers, and review delivery.

## Install

```bash
pnpm add @corsair-dev/infobip
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `email.addDomain` | `infobip.api.email.addDomain` | `destructive` | Add domain. |
| `email.addSuppressions` | `infobip.api.email.addSuppressions` | `destructive` | Add suppressions. |
| `email.assignIpToPool` | `infobip.api.email.assignIpToPool` | `destructive` | Assign IP to pool. |
| `email.assignPoolToDomain` | `infobip.api.email.assignPoolToDomain` | `destructive` | Assign IP pool to domain. |
| `email.commissionIp` | `infobip.api.email.commissionIp` | `destructive` | Commission IP. |
| `email.createIpPool` | `infobip.api.email.createIpPool` | `destructive` | Create IP pool. |
| `email.createTemplate` | `infobip.api.email.createTemplate` | `write` | Create email template. |
| `email.decommissionIp` | `infobip.api.email.decommissionIp` | `destructive` | Decommission IP. |
| `email.deleteDomain` | `infobip.api.email.deleteDomain` | `destructive` | Delete domain. |
| `email.deleteEmailTemplate` | `infobip.api.email.deleteEmailTemplate` | `destructive` | Delete email template. |
| `email.deleteEmailTemplateAttachment` | `infobip.api.email.deleteEmailTemplateAttachment` | `destructive` | Delete email template attachment. |
| `email.deleteIpPool` | `infobip.api.email.deleteIpPool` | `destructive` | Delete IP pool. |
| `email.deleteSuppressions` | `infobip.api.email.deleteSuppressions` | `destructive` | Delete suppressions. |
| `email.getAllDomains` | `infobip.api.email.getAllDomains` | `read` | Get domains. |
| `email.getAllIpPoolsPaginated` | `infobip.api.email.getAllIpPoolsPaginated` | `read` | Get IP pools (paginated). |
| `email.getAllIps` | `infobip.api.email.getAllIps` | `read` | Get IPs. |
| `email.getAllIpsPaginated` | `infobip.api.email.getAllIpsPaginated` | `read` | Get IPs (paginated). |
| `email.getDomainDetails` | `infobip.api.email.getDomainDetails` | `read` | Get domain details. |
| `email.getDomains` | `infobip.api.email.getDomains` | `read` | Get suppression domains. |
| `email.getEmailDeliveryReports` | `infobip.api.email.getEmailDeliveryReports` | `destructive` | Get email delivery reports. |
| `email.getEmailLogs` | `infobip.api.email.getEmailLogs` | `read` | Get email message logs. |
| `email.getEmailMessageLogs` | `infobip.api.email.getEmailMessageLogs` | `read` | Get email message logs. |
| `email.getEmailTemplate` | `infobip.api.email.getEmailTemplate` | `read` | Get email template. |
| `email.getEmailTemplateAttachments` | `infobip.api.email.getEmailTemplateAttachments` | `read` | Get email template attachments. |
| `email.getEmailTemplates` | `infobip.api.email.getEmailTemplates` | `read` | Get email templates. |
| `email.getIpDetails` | `infobip.api.email.getIpDetails` | `read` | Get IP. |
| `email.getIpDomain` | `infobip.api.email.getIpDomain` | `read` | Get domain. |
| `email.getIpPool` | `infobip.api.email.getIpPool` | `read` | Get IP pool. |
| `email.getIpPools` | `infobip.api.email.getIpPools` | `read` | Get IP pools. |
| `email.getOutboundEmailMessageDeliveryReports` | `infobip.api.email.getOutboundEmailMessageDeliveryReports` | `destructive` | Get email delivery reports. |
| `email.getScheduledEmails` | `infobip.api.email.getScheduledEmails` | `read` | Get scheduled bulks. |
| `email.getScheduledEmailStatuses` | `infobip.api.email.getScheduledEmailStatuses` | `read` | Get scheduled bulk statuses. |
| `email.getSuppressions` | `infobip.api.email.getSuppressions` | `read` | Get suppressions. |
| `email.getValidations` | `infobip.api.email.getValidations` | `read` | Get email validations. |
| `email.removeIpFromPool` | `infobip.api.email.removeIpFromPool` | `destructive` | Unassign IP from pool. |
| `email.removeIpPoolFromDomain` | `infobip.api.email.removeIpPoolFromDomain` | `destructive` | Unassign IP pool from domain. |
| `email.replaceTemplate` | `infobip.api.email.replaceTemplate` | `destructive` | Replace the saved email template content, including HTML. Use email.updateTemplate for a partial change. |
| `email.requestValidations` | `infobip.api.email.requestValidations` | `destructive` | Validate email addresses. |
| `email.rescheduleEmails` | `infobip.api.email.rescheduleEmails` | `destructive` | Reschedule messages. |
| `email.sendEmail` | `infobip.api.email.sendEmail` | `destructive` | Send email messages. |
| `email.sendMimeEmail` | `infobip.api.email.sendMimeEmail` | `destructive` | Send MIME email. |
| `email.sendMultipart` | `infobip.api.email.sendMultipart` | `destructive` | Send fully featured email. |
| `email.updateDomainPoolPriority` | `infobip.api.email.updateDomainPoolPriority` | `destructive` | Update IP pool sending priority. |
| `email.updateIpPool` | `infobip.api.email.updateIpPool` | `destructive` | Update IP pool. |
| `email.updateScheduledEmailStatuses` | `infobip.api.email.updateScheduledEmailStatuses` | `destructive` | Update scheduled message statuses. |
| `email.updateTemplate` | `infobip.api.email.updateTemplate` | `destructive` | Patch email template. |
| `email.updateTrackingEvents` | `infobip.api.email.updateTrackingEvents` | `destructive` | Update domain tracking events. |
| `email.uploadContent` | `infobip.api.email.uploadContent` | `write` | Upload binary content for inline use in an email. This does not send a message. |
| `email.validateEmailAddresses` | `infobip.api.email.validateEmailAddresses` | `read` | Validate email address. |
| `email.verifyDomain` | `infobip.api.email.verifyDomain` | `destructive` | Verify domain. |
| `forms.addFlowParticipants` | `infobip.api.forms.addFlowParticipants` | `destructive` | Add participants to flow. |
| `forms.getForm` | `infobip.api.forms.getForm` | `read` | Get form. |
| `forms.getForms` | `infobip.api.forms.getForms` | `read` | Get forms. |
| `forms.getParticipantReport` | `infobip.api.forms.getParticipantReport` | `read` | Get a report on participants added to flow. |
| `forms.incrementViewCount` | `infobip.api.forms.incrementViewCount` | `write` | Use this method to increase the view counter of a specific form. |
| `forms.removePeopleFromFlow` | `infobip.api.forms.removePeopleFromFlow` | `destructive` | Remove person from flow. |
| `forms.submitFormData` | `infobip.api.forms.submitFormData` | `destructive` | Submit form data. |
| `messages.getDeliveryReports` | `infobip.api.messages.getDeliveryReports` | `destructive` | Get delivery reports. |
| `messages.getInboundMessages` | `infobip.api.messages.getInboundMessages` | `destructive` | Get inbound messages. |
| `messages.sendEvents` | `infobip.api.messages.sendEvents` | `destructive` | Send a Messages API event. |
| `messages.sendMessage` | `infobip.api.messages.sendMessage` | `destructive` | Send a Messages API message. |
| `messages.validateMessage` | `infobip.api.messages.validateMessage` | `read` | Validate a Messages API message. |
| `mms.getInboundMessages` | `infobip.api.mms.getInboundMessages` | `destructive` | Get inbound MMS messages. |
| `mms.getOutboundMessageDeliveryReports` | `infobip.api.mms.getOutboundMessageDeliveryReports` | `destructive` | Get MMS delivery reports. |
| `mms.getOutboundMessageLogs` | `infobip.api.mms.getOutboundMessageLogs` | `read` | Get MMS message logs. |
| `mms.sendMessages` | `infobip.api.mms.sendMessages` | `destructive` | Send MMS messages. |
| `numbers.addCampaignNumbers` | `infobip.api.numbers.addCampaignNumbers` | `destructive` | Add Numbers to Registered Campaign. |
| `numbers.brandAuthVerification` | `infobip.api.numbers.brandAuthVerification` | `destructive` | Request Brand Authentication+ Verification. |
| `numbers.cancelNumber` | `infobip.api.numbers.cancelNumber` | `destructive` | Cancel number. |
| `numbers.createBrand` | `infobip.api.numbers.createBrand` | `write` | Creates a brand within the Infobip platform. |
| `numbers.createCampaign` | `infobip.api.numbers.createCampaign` | `write` | Creates a campaign within the Infobip platform. |
| `numbers.createCnam` | `infobip.api.numbers.createCnam` | `destructive` | Create CNAM. |
| `numbers.createEmergencyService` | `infobip.api.numbers.createEmergencyService` | `destructive` | Create Emergency Service Address. |
| `numbers.createTollFreeCampaign` | `infobip.api.numbers.createTollFreeCampaign` | `destructive` | Create Toll Free Campaign. |
| `numbers.createVoiceSetupOnNumber` | `infobip.api.numbers.createVoiceSetupOnNumber` | `destructive` | Create voice setup on number. |
| `numbers.deleteBrand` | `infobip.api.numbers.deleteBrand` | `destructive` | Delete Brand. |
| `numbers.deleteCampaign` | `infobip.api.numbers.deleteCampaign` | `destructive` | Delete Campaign. |
| `numbers.deleteCnam` | `infobip.api.numbers.deleteCnam` | `destructive` | Delete CNAM. |
| `numbers.deleteEmergencyService` | `infobip.api.numbers.deleteEmergencyService` | `destructive` | Delete Emergency Service Address. |
| `numbers.deleteVoiceSetupOnNumber` | `infobip.api.numbers.deleteVoiceSetupOnNumber` | `destructive` | Delete voice setup on number. |
| `numbers.getAvailableNumbers` | `infobip.api.numbers.getAvailableNumbers` | `read` | Get available numbers. |
| `numbers.getBrand` | `infobip.api.numbers.getBrand` | `read` | Get Brand. |
| `numbers.getBrandAppeals` | `infobip.api.numbers.getBrandAppeals` | `read` | Get Brand Appeals. |
| `numbers.getBrandRegistrarStatuses` | `infobip.api.numbers.getBrandRegistrarStatuses` | `read` | Get Brand Registrar Statuses. |
| `numbers.getBrands` | `infobip.api.numbers.getBrands` | `read` | Get Brands. |
| `numbers.getBrandVet` | `infobip.api.numbers.getBrandVet` | `read` | Get Brand Vet. |
| `numbers.getBrandVets` | `infobip.api.numbers.getBrandVets` | `read` | Get Brand Vets. |
| `numbers.getCampaign` | `infobip.api.numbers.getCampaign` | `read` | Get Campaign. |
| `numbers.getCampaignNetworkStatuses` | `infobip.api.numbers.getCampaignNetworkStatuses` | `read` | Get Campaign Network Statuses. |
| `numbers.getCampaignNumbers` | `infobip.api.numbers.getCampaignNumbers` | `read` | Get Campaign numbers. |
| `numbers.getCampaigns` | `infobip.api.numbers.getCampaigns` | `read` | Get Campaigns. |
| `numbers.getCnam` | `infobip.api.numbers.getCnam` | `read` | Get CNAM. |
| `numbers.getCnamStatus` | `infobip.api.numbers.getCnamStatus` | `read` | Get CNAM status. |
| `numbers.getEmergencyService` | `infobip.api.numbers.getEmergencyService` | `read` | Get Emergency Service Address. |
| `numbers.getEmergencyServiceStatus` | `infobip.api.numbers.getEmergencyServiceStatus` | `read` | Get Emergency Service Address status. |
| `numbers.getSingleOwnedNumber` | `infobip.api.numbers.getSingleOwnedNumber` | `read` | Get single owned number. |
| `numbers.getVoiceSetupOnNumber` | `infobip.api.numbers.getVoiceSetupOnNumber` | `read` | Get voice setup on number. |
| `numbers.importExistingBrandVet` | `infobip.api.numbers.importExistingBrandVet` | `destructive` | Import Existing Brand Vet. |
| `numbers.listOwnedNumbers` | `infobip.api.numbers.listOwnedNumbers` | `read` | List owned numbers. |
| `numbers.purchaseNumber` | `infobip.api.numbers.purchaseNumber` | `destructive` | Purchase number. |
| `numbers.registerBrand` | `infobip.api.numbers.registerBrand` | `destructive` | Register Brand. |
| `numbers.registerCampaign` | `infobip.api.numbers.registerCampaign` | `destructive` | Submit Campaign. |
| `numbers.removeCampaignNumbers` | `infobip.api.numbers.removeCampaignNumbers` | `destructive` | Remove Numbers from Registered Campaign. |
| `numbers.resendMailBrandAuth` | `infobip.api.numbers.resendMailBrandAuth` | `destructive` | Resend 2FA Email For Brand Authentication. |
| `numbers.submitBrandAppeal` | `infobip.api.numbers.submitBrandAppeal` | `destructive` | Submit Brand Identity Appeal. |
| `numbers.updateBrand` | `infobip.api.numbers.updateBrand` | `destructive` | Change brand details and submit the update for processing on registered brands. |
| `numbers.updateBrandVet` | `infobip.api.numbers.updateBrandVet` | `destructive` | Upgrade an existing brand vet. The vetting provider can charge for the upgrade. |
| `numbers.updateCampaign` | `infobip.api.numbers.updateCampaign` | `write` | Updates a campaign that has not yet been registered within the Infobip platform or has been rejected by Infobip. |
| `numbers.updateCnam` | `infobip.api.numbers.updateCnam` | `destructive` | Update CNAM. |
| `numbers.updateEmergencyService` | `infobip.api.numbers.updateEmergencyService` | `destructive` | Update Emergency Service Address. |
| `numbers.updateOwnedNumber` | `infobip.api.numbers.updateOwnedNumber` | `destructive` | Update owned number. |
| `numbers.updateVoiceSetupOnNumber` | `infobip.api.numbers.updateVoiceSetupOnNumber` | `destructive` | Update voice setup on number. |
| `numbers.validateEmergencyService` | `infobip.api.numbers.validateEmergencyService` | `read` | Validate Emergency Service Address. |
| `numbers.vetBrand` | `infobip.api.numbers.vetBrand` | `destructive` | Vet Brand. |
| `people.addPersonContactInformation` | `infobip.api.people.addPersonContactInformation` | `write` | Use this method to add emails and mobile phones to a particular person. |
| `people.addTagToPeopleBatch` | `infobip.api.people.addTagToPeopleBatch` | `write` | Add tag to people batch. |
| `people.appendItemToCustomAttribute` | `infobip.api.people.appendItemToCustomAttribute` | `write` | Custom attributes with `LIST_OF_OBJECTS` type contain an array of items as a value. |
| `people.appendListItems` | `infobip.api.people.appendListItems` | `write` | Adds new items to a list attribute and returns all items of the updated list. |
| `people.batchAddPersonsToCompany` | `infobip.api.people.batchAddPersonsToCompany` | `write` | Add persons to company batch. |
| `people.batchRemovePersonsFromCompany` | `infobip.api.people.batchRemovePersonsFromCompany` | `write` | Remove persons from company batch. |
| `people.create` | `infobip.api.people.create` | `write` | Use this method to create a new person. |
| `people.createCompanies` | `infobip.api.people.createCompanies` | `write` | Batch companies create. |
| `people.createCompany` | `infobip.api.people.createCompany` | `write` | Use this method to create a new company. |
| `people.createCustomAttribute` | `infobip.api.people.createCustomAttribute` | `write` | Create a new custom attribute by using this method. |
| `people.createEventDefinition` | `infobip.api.people.createEventDefinition` | `write` | Create a new custom event definition either from scratch or from a template. |
| `people.createEventsExportRequest` | `infobip.api.people.createEventsExportRequest` | `destructive` | Submit event export request. |
| `people.createPeople` | `infobip.api.people.createPeople` | `write` | Batch people create. |
| `people.createSegment` | `infobip.api.people.createSegment` | `write` | Use this method to create a segment. |
| `people.createTag` | `infobip.api.people.createTag` | `write` | Use this method to create a new tag. |
| `people.deleteCompanies` | `infobip.api.people.deleteCompanies` | `destructive` | Batch companies delete. |
| `people.deleteCompany` | `infobip.api.people.deleteCompany` | `destructive` | Delete a company. |
| `people.deleteCustomAttribute` | `infobip.api.people.deleteCustomAttribute` | `destructive` | Delete a custom attribute. |
| `people.deleteListItems` | `infobip.api.people.deleteListItems` | `destructive` | Delete items. |
| `people.deleteLists` | `infobip.api.people.deleteLists` | `destructive` | Delete lists. |
| `people.deletePeople` | `infobip.api.people.deletePeople` | `destructive` | Batch people delete. |
| `people.deletePerson` | `infobip.api.people.deletePerson` | `destructive` | Delete a person. |
| `people.deletePersonContactInformation` | `infobip.api.people.deletePersonContactInformation` | `destructive` | Delete contact information from person. |
| `people.deleteSegment` | `infobip.api.people.deleteSegment` | `destructive` | Delete a segment. |
| `people.deleteTag` | `infobip.api.people.deleteTag` | `destructive` | Delete a tag. |
| `people.getCustomAttribute` | `infobip.api.people.getCustomAttribute` | `read` | Get a single custom attribute. |
| `people.getEventDefinition` | `infobip.api.people.getEventDefinition` | `read` | Get Event Definition. |
| `people.getEventsDefinitionsForExport` | `infobip.api.people.getEventsDefinitionsForExport` | `read` | Get list of event definitions. |
| `people.getEventsExportRequestStatus` | `infobip.api.people.getEventsExportRequestStatus` | `read` | Check status of event export request. |
| `people.getListItems` | `infobip.api.people.getListItems` | `read` | Get items. |
| `people.getListOfTags` | `infobip.api.people.getListOfTags` | `read` | Get list of tags. |
| `people.getLists` | `infobip.api.people.getLists` | `read` | Get lists. |
| `people.getSegment` | `infobip.api.people.getSegment` | `read` | Get a segment. |
| `people.getSegmentPersons` | `infobip.api.people.getSegmentPersons` | `read` | Get persons in a segment. |
| `people.getSegments` | `infobip.api.people.getSegments` | `read` | Get a list of segments. |
| `people.getTag` | `infobip.api.people.getTag` | `read` | Get a tag. |
| `people.list` | `infobip.api.people.list` | `read` | Get a single person or a list of people. |
| `people.listCompanies` | `infobip.api.people.listCompanies` | `read` | Get a single company or a list of companies. |
| `people.listCustomAttributes` | `infobip.api.people.listCustomAttributes` | `read` | Get a list of custom attributes. |
| `people.listEventDefinitions` | `infobip.api.people.listEventDefinitions` | `read` | List Event Definitions. |
| `people.matchPeopleIds` | `infobip.api.people.matchPeopleIds` | `read` | Match profiles. |
| `people.mergePersons` | `infobip.api.people.mergePersons` | `destructive` | Batch merge profiles. |
| `people.removeTagFromPeopleBatch` | `infobip.api.people.removeTagFromPeopleBatch` | `write` | Remove tag from people batch. |
| `people.replaceList` | `infobip.api.people.replaceList` | `destructive` | Replace a list. |
| `people.replaceListItem` | `infobip.api.people.replaceListItem` | `destructive` | Replace an item. |
| `people.sendCustomEvent` | `infobip.api.people.sendCustomEvent` | `destructive` | Send Event. |
| `people.sendCustomEvents` | `infobip.api.people.sendCustomEvents` | `destructive` | Batch Send Events. |
| `people.setPersonContactInformation` | `infobip.api.people.setPersonContactInformation` | `destructive` | Set contact information to person. |
| `people.updateCompanies` | `infobip.api.people.updateCompanies` | `write` | Batch companies update. |
| `people.updateCompany` | `infobip.api.people.updateCompany` | `write` | Partial company update. Use people.updateCompanyWithSettings to change live settings. |
| `people.updateCompanyWithSettings` | `infobip.api.people.updateCompanyWithSettings` | `destructive` | Partial company update. Allows changes to replaceDomains, replaceTags. |
| `people.updateEventDefinition` | `infobip.api.people.updateEventDefinition` | `write` | Update an existing custom event definition by adding new fields or modifying the title and description. |
| `people.updateList` | `infobip.api.people.updateList` | `write` | Updates the fields of list items passed in the request. |
| `people.updateListItem` | `infobip.api.people.updateListItem` | `write` | Updates the fields of a list item that are passed in the request. |
| `people.updatePeople` | `infobip.api.people.updatePeople` | `write` | Batch people update. |
| `people.updatePerson` | `infobip.api.people.updatePerson` | `write` | Partial person update. |
| `people.updatePersonRecord` | `infobip.api.people.updatePersonRecord` | `destructive` | Replace a person’s contact details, tags and profile. Omitted attributes and tags are cleared. |
| `people.updateSegment` | `infobip.api.people.updateSegment` | `destructive` | Replace the segment rules. Omitted rules are removed. |
| `people.upsertPersonsFull` | `infobip.api.people.upsertPersonsFull` | `destructive` | Batch full people upsert. |
| `people.upsertPersonsPartial` | `infobip.api.people.upsertPersonsPartial` | `write` | Use this method to create or partially update person profiles by matching on identifiers such as external ID, email, or phone. |
| `rcs.addTestNumber` | `infobip.api.rcs.addTestNumber` | `destructive` | Add RCS test number. |
| `rcs.checkDestinations` | `infobip.api.rcs.checkDestinations` | `read` | Check RCS capability. |
| `rcs.createSender` | `infobip.api.rcs.createSender` | `destructive` | Create an RCS sender. |
| `rcs.createTemplate` | `infobip.api.rcs.createTemplate` | `write` | Create an RCS template for a specified sender. |
| `rcs.deleteTemplate` | `infobip.api.rcs.deleteTemplate` | `destructive` | Delete an RCS template. |
| `rcs.getAvailableProviders` | `infobip.api.rcs.getAvailableProviders` | `read` | Get RCS available providers. |
| `rcs.getOutboundMessageDeliveryReports` | `infobip.api.rcs.getOutboundMessageDeliveryReports` | `destructive` | Get RCS delivery reports. |
| `rcs.getOutboundMessageLogs` | `infobip.api.rcs.getOutboundMessageLogs` | `read` | Get RCS message logs. |
| `rcs.getSender` | `infobip.api.rcs.getSender` | `read` | Get RCS sender. |
| `rcs.getSenderLaunchStatus` | `infobip.api.rcs.getSenderLaunchStatus` | `read` | Get RCS sender launch status. |
| `rcs.getSenders` | `infobip.api.rcs.getSenders` | `read` | Get RCS senders. |
| `rcs.getTemplate` | `infobip.api.rcs.getTemplate` | `read` | Get RCS template. |
| `rcs.getTemplateStatus` | `infobip.api.rcs.getTemplateStatus` | `read` | Get RCS template status. |
| `rcs.getTestNumber` | `infobip.api.rcs.getTestNumber` | `read` | Get RCS test number. |
| `rcs.getTestNumbers` | `infobip.api.rcs.getTestNumbers` | `read` | Get RCS test numbers. |
| `rcs.listTemplateProviders` | `infobip.api.rcs.listTemplateProviders` | `read` | Get RCS template providers. |
| `rcs.listTemplates` | `infobip.api.rcs.listTemplates` | `read` | Get RCS templates. |
| `rcs.notifyCapabilities` | `infobip.api.rcs.notifyCapabilities` | `destructive` | Check RCS capability (async). |
| `rcs.refreshTestNumber` | `infobip.api.rcs.refreshTestNumber` | `destructive` | Refresh RCS test number. |
| `rcs.registerTemplate` | `infobip.api.rcs.registerTemplate` | `destructive` | Register an RCS template. |
| `rcs.sendEvents` | `infobip.api.rcs.sendEvents` | `destructive` | Send RCS events. |
| `rcs.sendMessages` | `infobip.api.rcs.sendMessages` | `destructive` | Send RCS messages. |
| `rcs.updateSender` | `infobip.api.rcs.updateSender` | `destructive` | Update an RCS sender. |
| `rcs.updateSenderPlatformParameters` | `infobip.api.rcs.updateSenderPlatformParameters` | `destructive` | Update RCS sender platform parameters. |
| `rcs.updateTemplate` | `infobip.api.rcs.updateTemplate` | `write` | Edit an RCS template. |
| `rcs.updateTestNumberPrimary` | `infobip.api.rcs.updateTestNumberPrimary` | `destructive` | Update primary flag of RCS test number. |
| `sms.getScheduledMessages` | `infobip.api.sms.getScheduledMessages` | `read` | Get scheduled SMS messages. |
| `sms.getScheduledMessagesStatus` | `infobip.api.sms.getScheduledMessagesStatus` | `read` | Get scheduled SMS messages status. |
| `sms.listDeliveryReports` | `infobip.api.sms.listDeliveryReports` | `destructive` | Get outbound SMS message delivery reports. |
| `sms.listInbound` | `infobip.api.sms.listInbound` | `destructive` | Get inbound SMS messages. |
| `sms.listLegacyReports` | `infobip.api.sms.listLegacyReports` | `destructive` | Get outbound SMS message delivery reports. |
| `sms.listLogs` | `infobip.api.sms.listLogs` | `read` | Get outbound SMS message logs. |
| `sms.logEndTag` | `infobip.api.sms.logEndTag` | `destructive` | Confirm conversion. |
| `sms.previewMessage` | `infobip.api.sms.previewMessage` | `read` | Preview SMS message. |
| `sms.rescheduleMessages` | `infobip.api.sms.rescheduleMessages` | `destructive` | Reschedule SMS messages. |
| `sms.send` | `infobip.api.sms.send` | `destructive` | Send SMS message. |
| `sms.sendBinary` | `infobip.api.sms.sendBinary` | `destructive` | Send binary SMS message. |
| `sms.sendText` | `infobip.api.sms.sendText` | `destructive` | Send SMS message. |
| `sms.updateScheduledMessagesStatus` | `infobip.api.sms.updateScheduledMessagesStatus` | `destructive` | Update scheduled SMS messages status. |
| `subscriptions.createProfile` | `infobip.api.subscriptions.createProfile` | `destructive` | Create notification profile. |
| `subscriptions.createSecuritySettings` | `infobip.api.subscriptions.createSecuritySettings` | `destructive` | Create security settings. |
| `subscriptions.createSubscription` | `infobip.api.subscriptions.createSubscription` | `destructive` | Create subscription. |
| `subscriptions.deleteProfile` | `infobip.api.subscriptions.deleteProfile` | `destructive` | Delete notification profile. |
| `subscriptions.deleteSecuritySettings` | `infobip.api.subscriptions.deleteSecuritySettings` | `destructive` | Delete security settings. |
| `subscriptions.deleteSubscription` | `infobip.api.subscriptions.deleteSubscription` | `destructive` | Delete subscription. |
| `subscriptions.getCertificateDetails` | `infobip.api.subscriptions.getCertificateDetails` | `read` | Get certificate details by identifier. |
| `subscriptions.getCertificatesDetailsPage` | `infobip.api.subscriptions.getCertificatesDetailsPage` | `read` | Get filtered certificate details page. |
| `subscriptions.getProfile` | `infobip.api.subscriptions.getProfile` | `read` | Get single notification profile. |
| `subscriptions.getProfiles` | `infobip.api.subscriptions.getProfiles` | `read` | Get notification profiles. |
| `subscriptions.getSecuritySetting` | `infobip.api.subscriptions.getSecuritySetting` | `read` | Get single security settings. |
| `subscriptions.getSecuritySettings` | `infobip.api.subscriptions.getSecuritySettings` | `read` | Get security settings. |
| `subscriptions.getSubscription` | `infobip.api.subscriptions.getSubscription` | `read` | Get single subscription. |
| `subscriptions.getSubscriptions` | `infobip.api.subscriptions.getSubscriptions` | `read` | Get subscriptions. |
| `subscriptions.updateProfile` | `infobip.api.subscriptions.updateProfile` | `destructive` | Update notification profile. |
| `subscriptions.updateSecuritySettings` | `infobip.api.subscriptions.updateSecuritySettings` | `destructive` | Update security settings. |
| `subscriptions.updateSubscription` | `infobip.api.subscriptions.updateSubscription` | `destructive` | Update subscription. |
| `subscriptions.uploadCertificate` | `infobip.api.subscriptions.uploadCertificate` | `destructive` | Upload certificate. |
| `twoFactor.createApplication` | `infobip.api.twoFactor.createApplication` | `write` | Create 2FA application. Use twoFactor.createApplicationWithSettings to change live settings. |
| `twoFactor.createApplicationWithSettings` | `infobip.api.twoFactor.createApplicationWithSettings` | `destructive` | Create 2FA application. Allows changes to enabled. |
| `twoFactor.createEmailMessageTemplate` | `infobip.api.twoFactor.createEmailMessageTemplate` | `write` | Once you have your 2FA application, create one or more Email message templates where your PIN will be dynamically included when you send the PIN message over Email. |
| `twoFactor.createMessageTemplate` | `infobip.api.twoFactor.createMessageTemplate` | `write` | Once you have your 2FA application, create one or more message templates where your PIN will be dynamically included when you send the PIN message over SMS or Voice. |
| `twoFactor.getApplication` | `infobip.api.twoFactor.getApplication` | `read` | Get 2FA application. |
| `twoFactor.getApplications` | `infobip.api.twoFactor.getApplications` | `read` | Get all 2FA applications. |
| `twoFactor.getMessageTemplate` | `infobip.api.twoFactor.getMessageTemplate` | `read` | Get 2FA message template. |
| `twoFactor.getMessageTemplates` | `infobip.api.twoFactor.getMessageTemplates` | `read` | Get all 2FA message templates. |
| `twoFactor.getVerificationStatus` | `infobip.api.twoFactor.getVerificationStatus` | `read` | Get 2FA verification status. |
| `twoFactor.resendPinCodeOver` | `infobip.api.twoFactor.resendPinCodeOver` | `destructive` | Resend 2FA PIN code over SMS. |
| `twoFactor.resendPinCodeOverEmail` | `infobip.api.twoFactor.resendPinCodeOverEmail` | `destructive` | Resend 2FA PIN code over Email. |
| `twoFactor.resendPinCodeOverVoice` | `infobip.api.twoFactor.resendPinCodeOverVoice` | `destructive` | Resend 2FA PIN code over Voice. |
| `twoFactor.sendPinCodeOver` | `infobip.api.twoFactor.sendPinCodeOver` | `destructive` | Send 2FA PIN code over SMS. |
| `twoFactor.sendPinCodeOverEmail` | `infobip.api.twoFactor.sendPinCodeOverEmail` | `destructive` | Send 2FA PIN code over Email. |
| `twoFactor.sendPinCodeOverVoice` | `infobip.api.twoFactor.sendPinCodeOverVoice` | `destructive` | Send 2FA PIN code over Voice. |
| `twoFactor.updateApplication` | `infobip.api.twoFactor.updateApplication` | `write` | Update 2FA application. Use twoFactor.updateApplicationWithSettings to change live settings. |
| `twoFactor.updateApplicationWithSettings` | `infobip.api.twoFactor.updateApplicationWithSettings` | `destructive` | Update 2FA application. Allows changes to enabled. |
| `twoFactor.updateEmailMessageTemplate` | `infobip.api.twoFactor.updateEmailMessageTemplate` | `write` | Change configuration options for your existing 2FA application Email message template. |
| `twoFactor.updateMessageTemplate` | `infobip.api.twoFactor.updateMessageTemplate` | `write` | Change configuration options for your existing 2FA application SMS or Voice message template. |
| `twoFactor.verifyPin` | `infobip.api.twoFactor.verifyPin` | `destructive` | Check a PIN supplied by the recipient. A failed attempt can count against the attempt limit. |
| `viber.createTemplate` | `infobip.api.viber.createTemplate` | `write` | Create a new Viber template for a given sender. |
| `viber.deleteTemplate` | `infobip.api.viber.deleteTemplate` | `destructive` | Delete Viber template. |
| `viber.getOutboundBotMessageDeliveryReports` | `infobip.api.viber.getOutboundBotMessageDeliveryReports` | `destructive` | Get Viber Bot delivery reports. |
| `viber.getOutboundBotMessageLogs` | `infobip.api.viber.getOutboundBotMessageLogs` | `read` | Get outbound Viber bot message logs. |
| `viber.getOutboundMessageDeliveryReports` | `infobip.api.viber.getOutboundMessageDeliveryReports` | `destructive` | Get Viber delivery reports. |
| `viber.getOutboundMessageLogs` | `infobip.api.viber.getOutboundMessageLogs` | `read` | Get Viber message logs. |
| `viber.getTemplate` | `infobip.api.viber.getTemplate` | `read` | Get Viber template. |
| `viber.getTemplates` | `infobip.api.viber.getTemplates` | `read` | Get Viber templates. |
| `viber.sendBotMessage` | `infobip.api.viber.sendBotMessage` | `destructive` | Send a Viber Bot message. |
| `viber.sendMessages` | `infobip.api.viber.sendMessages` | `destructive` | Send Viber messages. |
| `viber.updateTemplateName` | `infobip.api.viber.updateTemplateName` | `write` | Update the human-readable name of a Viber template. |
| `voice.addExistingConferenceCall` | `infobip.api.voice.addExistingConferenceCall` | `destructive` | Add existing call. |
| `voice.addNewConferenceCall` | `infobip.api.voice.addNewConferenceCall` | `destructive` | Add new call. |
| `voice.answerCall` | `infobip.api.voice.answerCall` | `destructive` | Answer. |
| `voice.applicationTransfer` | `infobip.api.voice.applicationTransfer` | `destructive` | Request application transfer. |
| `voice.applicationTransferAccept` | `infobip.api.voice.applicationTransferAccept` | `destructive` | Accept application transfer. |
| `voice.applicationTransferReject` | `infobip.api.voice.applicationTransferReject` | `destructive` | Reject application transfer. |
| `voice.cancelTtsSession` | `infobip.api.voice.cancelTtsSession` | `destructive` | Cancel TTS session speak. |
| `voice.captureDtmfOnCall` | `infobip.api.voice.captureDtmfOnCall` | `destructive` | Capture DTMF. |
| `voice.captureSpeechOnCall` | `infobip.api.voice.captureSpeechOnCall` | `destructive` | Capture Speech. |
| `voice.closeTtsSession` | `infobip.api.voice.closeTtsSession` | `destructive` | Close TTS session. |
| `voice.composeConferenceRecording` | `infobip.api.voice.composeConferenceRecording` | `destructive` | Compose conference recording on calls. |
| `voice.connectCalls` | `infobip.api.voice.connectCalls` | `destructive` | Connect calls. |
| `voice.connectWithNewCall` | `infobip.api.voice.connectWithNewCall` | `destructive` | Connect with new call. |
| `voice.createCall` | `infobip.api.voice.createCall` | `destructive` | Create call. |
| `voice.createCallsConfiguration` | `infobip.api.voice.createCallsConfiguration` | `destructive` | Create calls configuration. |
| `voice.createConference` | `infobip.api.voice.createConference` | `destructive` | Create conference. |
| `voice.createDialog` | `infobip.api.voice.createDialog` | `destructive` | Create dialog. |
| `voice.createDialogWithExistingCalls` | `infobip.api.voice.createDialogWithExistingCalls` | `destructive` | Create dialog with existing calls. |
| `voice.deleteCallsConfiguration` | `infobip.api.voice.deleteCallsConfiguration` | `destructive` | Delete calls configuration. |
| `voice.deleteConferenceRecordings` | `infobip.api.voice.deleteConferenceRecordings` | `destructive` | Delete conference recordings. |
| `voice.deletePhoneNumbers` | `infobip.api.voice.deletePhoneNumbers` | `destructive` | Remove phone numbers. |
| `voice.getBusinessPhoneNumbers` | `infobip.api.voice.getBusinessPhoneNumbers` | `read` | Get business phone numbers. |
| `voice.getCall` | `infobip.api.voice.getCall` | `read` | Get call. |
| `voice.getCallHistory` | `infobip.api.voice.getCallHistory` | `read` | Get call history. |
| `voice.getCalls` | `infobip.api.voice.getCalls` | `read` | Get calls. |
| `voice.getCallsConfiguration` | `infobip.api.voice.getCallsConfiguration` | `read` | Get calls configuration. |
| `voice.getCallsConfigurations` | `infobip.api.voice.getCallsConfigurations` | `read` | Get calls configurations. |
| `voice.getCallsHistory` | `infobip.api.voice.getCallsHistory` | `read` | Get calls history. |
| `voice.getConference` | `infobip.api.voice.getConference` | `read` | Get conference. |
| `voice.getConferenceHistory` | `infobip.api.voice.getConferenceHistory` | `read` | Get conference history. |
| `voice.getConferenceRecordings` | `infobip.api.voice.getConferenceRecordings` | `read` | Get conference recordings. |
| `voice.getConferences` | `infobip.api.voice.getConferences` | `read` | Get conferences. |
| `voice.getConferencesHistory` | `infobip.api.voice.getConferencesHistory` | `read` | Get conferences history. |
| `voice.getConferencesRecordings` | `infobip.api.voice.getConferencesRecordings` | `read` | Get conferences recordings. |
| `voice.getDialog` | `infobip.api.voice.getDialog` | `read` | Get dialog. |
| `voice.getDialogHistory` | `infobip.api.voice.getDialogHistory` | `read` | Get dialog history. |
| `voice.getDialogs` | `infobip.api.voice.getDialogs` | `read` | Get dialogs. |
| `voice.getDialogsHistory` | `infobip.api.voice.getDialogsHistory` | `read` | Get dialogs history. |
| `voice.getPhoneNumbers` | `infobip.api.voice.getPhoneNumbers` | `read` | Get phone numbers (cross-business). |
| `voice.getRinglessVoicemailReports` | `infobip.api.voice.getRinglessVoicemailReports` | `destructive` | Get ringless voicemail delivery reports. |
| `voice.getSentVoiceLogs` | `infobip.api.voice.getSentVoiceLogs` | `read` | Get sent Voice logs. |
| `voice.getVoiceDeliveryReports` | `infobip.api.voice.getVoiceDeliveryReports` | `destructive` | Get Voice Delivery Reports. |
| `voice.hangupCall` | `infobip.api.voice.hangupCall` | `destructive` | Hangup. |
| `voice.hangupConference` | `infobip.api.voice.hangupConference` | `destructive` | Hangup conference. |
| `voice.hangupDialog` | `infobip.api.voice.hangupDialog` | `destructive` | Hangup dialog. |
| `voice.playFileOnCall` | `infobip.api.voice.playFileOnCall` | `destructive` | Play file. |
| `voice.playFileOnConference` | `infobip.api.voice.playFileOnConference` | `destructive` | Play file. |
| `voice.playFileOnDialog` | `infobip.api.voice.playFileOnDialog` | `destructive` | Play file. |
| `voice.preAnswerCall` | `infobip.api.voice.preAnswerCall` | `destructive` | Pre-answer. |
| `voice.registerPhoneNumbers` | `infobip.api.voice.registerPhoneNumbers` | `destructive` | Register phone numbers. |
| `voice.removeConferenceCall` | `infobip.api.voice.removeConferenceCall` | `destructive` | Remove call. |
| `voice.sayTextOnCall` | `infobip.api.voice.sayTextOnCall` | `destructive` | Say text. |
| `voice.sayTextOnConference` | `infobip.api.voice.sayTextOnConference` | `destructive` | Say text. |
| `voice.sayTextOnDialog` | `infobip.api.voice.sayTextOnDialog` | `destructive` | Say text. |
| `voice.sendClickToCallMessage` | `infobip.api.voice.sendClickToCallMessage` | `destructive` | Send click-to-call message. |
| `voice.sendDtmfOnCall` | `infobip.api.voice.sendDtmfOnCall` | `destructive` | Send DTMF. |
| `voice.sendMessageOnCall` | `infobip.api.voice.sendMessageOnCall` | `destructive` | Send message. |
| `voice.sendMessageOnConference` | `infobip.api.voice.sendMessageOnConference` | `destructive` | Send message. |
| `voice.sendMessageOnDialog` | `infobip.api.voice.sendMessageOnDialog` | `destructive` | Send message. |
| `voice.sendRinging` | `infobip.api.voice.sendRinging` | `destructive` | Send ringing. |
| `voice.sendRinglessVoicemail` | `infobip.api.voice.sendRinglessVoicemail` | `destructive` | Send ringless voicemail. |
| `voice.sendVoiceMessagesWithAnIvrScenario` | `infobip.api.voice.sendVoiceMessagesWithAnIvrScenario` | `destructive` | Launch IVR Scenario. |
| `voice.speakTtsSession` | `infobip.api.voice.speakTtsSession` | `destructive` | Speak in TTS session. |
| `voice.startMediaStream` | `infobip.api.voice.startMediaStream` | `destructive` | Start streaming media. |
| `voice.startRecordingOnCall` | `infobip.api.voice.startRecordingOnCall` | `destructive` | Start recording. |
| `voice.startRecordingOnConference` | `infobip.api.voice.startRecordingOnConference` | `destructive` | Start recording. |
| `voice.startRecordingOnDialog` | `infobip.api.voice.startRecordingOnDialog` | `destructive` | Start recording. |
| `voice.startTranscriptionOnCall` | `infobip.api.voice.startTranscriptionOnCall` | `destructive` | Start transcription. |
| `voice.startTtsSession` | `infobip.api.voice.startTtsSession` | `destructive` | Start TTS session. |
| `voice.stopMediaStream` | `infobip.api.voice.stopMediaStream` | `destructive` | Stop streaming media. |
| `voice.stopPlayingFileOnCall` | `infobip.api.voice.stopPlayingFileOnCall` | `destructive` | Stop playing file. |
| `voice.stopPlayingFileOnConference` | `infobip.api.voice.stopPlayingFileOnConference` | `destructive` | Stop playing file. |
| `voice.stopPlayingFileOnDialog` | `infobip.api.voice.stopPlayingFileOnDialog` | `destructive` | Stop playing file. |
| `voice.stopRecordingOnCall` | `infobip.api.voice.stopRecordingOnCall` | `destructive` | Stop recording. |
| `voice.stopRecordingOnConference` | `infobip.api.voice.stopRecordingOnConference` | `destructive` | Stop recording. |
| `voice.stopRecordingOnDialog` | `infobip.api.voice.stopRecordingOnDialog` | `destructive` | Stop recording. |
| `voice.stopTranscriptionOnCall` | `infobip.api.voice.stopTranscriptionOnCall` | `destructive` | Stop transcription. |
| `voice.transferAcceptOnDialog` | `infobip.api.voice.transferAcceptOnDialog` | `destructive` | Dialog transfer accept. |
| `voice.transferRejectOnDialog` | `infobip.api.voice.transferRejectOnDialog` | `destructive` | Dialog transfer reject. |
| `voice.updateCallsConfiguration` | `infobip.api.voice.updateCallsConfiguration` | `destructive` | Update calls configuration. |
| `voice.updateConference` | `infobip.api.voice.updateConference` | `destructive` | Update all calls. |
| `voice.updateConferenceCall` | `infobip.api.voice.updateConferenceCall` | `destructive` | Update call. |
| `whatsapp.addFlowJson` | `infobip.api.whatsapp.addFlowJson` | `write` | Add WhatsApp Flow JSON. |
| `whatsapp.addSender` | `infobip.api.whatsapp.addSender` | `destructive` | Add WhatsApp sender. |
| `whatsapp.confirmIdentity` | `infobip.api.whatsapp.confirmIdentity` | `destructive` | Confirm identity. |
| `whatsapp.createFlow` | `infobip.api.whatsapp.createFlow` | `write` | Create WhatsApp Flow. |
| `whatsapp.createTemplate` | `infobip.api.whatsapp.createTemplate` | `write` | Create a WhatsApp template. |
| `whatsapp.deleteFlow` | `infobip.api.whatsapp.deleteFlow` | `destructive` | Delete WhatsApp Flow. |
| `whatsapp.deleteIdentity` | `infobip.api.whatsapp.deleteIdentity` | `destructive` | Delete identity. |
| `whatsapp.deleteMedia` | `infobip.api.whatsapp.deleteMedia` | `destructive` | Delete media. |
| `whatsapp.deleteTemplate` | `infobip.api.whatsapp.deleteTemplate` | `destructive` | Delete WhatsApp Template. |
| `whatsapp.deprecateFlow` | `infobip.api.whatsapp.deprecateFlow` | `destructive` | Deprecate WhatsApp Flow. |
| `whatsapp.disableVoice` | `infobip.api.whatsapp.disableVoice` | `destructive` | Disable WhatsApp Voice. |
| `whatsapp.downloadMedia` | `infobip.api.whatsapp.downloadMedia` | `read` | Download WhatsApp media. A CDN redirect is refused to protect the API key. |
| `whatsapp.editTemplate` | `infobip.api.whatsapp.editTemplate` | `destructive` | Submit changes to a WhatsApp template. The template cannot be sent until approved again. |
| `whatsapp.enableVoice` | `infobip.api.whatsapp.enableVoice` | `destructive` | Enable WhatsApp Voice. |
| `whatsapp.generateFlow` | `infobip.api.whatsapp.generateFlow` | `destructive` | Generate WhatsApp Flow. |
| `whatsapp.getAccountTemplates` | `infobip.api.whatsapp.getAccountTemplates` | `read` | Get account WhatsApp templates. |
| `whatsapp.getBrazilPaymentStatus` | `infobip.api.whatsapp.getBrazilPaymentStatus` | `read` | Get Brazil payment status. |
| `whatsapp.getCallingPermission` | `infobip.api.whatsapp.getCallingPermission` | `read` | Get calling permission. |
| `whatsapp.getCallingStatus` | `infobip.api.whatsapp.getCallingStatus` | `read` | Get calling status. |
| `whatsapp.getFlowJson` | `infobip.api.whatsapp.getFlowJson` | `read` | Get WhatsApp Flow JSON. |
| `whatsapp.getFlowPreview` | `infobip.api.whatsapp.getFlowPreview` | `read` | Get WhatsApp Flow's preview. |
| `whatsapp.getFlows` | `infobip.api.whatsapp.getFlows` | `read` | Get WhatsApp Flows. |
| `whatsapp.getIdentity` | `infobip.api.whatsapp.getIdentity` | `read` | Get identity. |
| `whatsapp.getSenderBusinessInfo` | `infobip.api.whatsapp.getSenderBusinessInfo` | `read` | Get business info of WhatsApp sender. |
| `whatsapp.getSenderPublicKey` | `infobip.api.whatsapp.getSenderPublicKey` | `read` | Get WhatsApp sender public key. |
| `whatsapp.getSendersQuality` | `infobip.api.whatsapp.getSendersQuality` | `read` | Get quality information of WhatsApp senders. |
| `whatsapp.getTemplate` | `infobip.api.whatsapp.getTemplate` | `read` | Get WhatsApp Template. |
| `whatsapp.getTemplates` | `infobip.api.whatsapp.getTemplates` | `read` | Get WhatsApp Templates. |
| `whatsapp.getUpiPaymentStatus` | `infobip.api.whatsapp.getUpiPaymentStatus` | `read` | Get India UPI PayU/Razorpay payment status. |
| `whatsapp.getUpiPayuPaymentStatus` | `infobip.api.whatsapp.getUpiPayuPaymentStatus` | `read` | Get India UPI PayU payment status. |
| `whatsapp.markMessageAsRead` | `infobip.api.whatsapp.markMessageAsRead` | `destructive` | Mark as read. |
| `whatsapp.publishFlow` | `infobip.api.whatsapp.publishFlow` | `destructive` | Publish WhatsApp Flow. |
| `whatsapp.retrySenderVerification` | `infobip.api.whatsapp.retrySenderVerification` | `destructive` | Retry WhatsApp sender verification. |
| `whatsapp.sendAudioMessage` | `infobip.api.whatsapp.sendAudioMessage` | `destructive` | Send WhatsApp audio message. |
| `whatsapp.sendContactMessage` | `infobip.api.whatsapp.sendContactMessage` | `destructive` | Send WhatsApp contact message. |
| `whatsapp.sendDocumentMessage` | `infobip.api.whatsapp.sendDocumentMessage` | `destructive` | Send WhatsApp document message. |
| `whatsapp.sendEvents` | `infobip.api.whatsapp.sendEvents` | `destructive` | Send WhatsApp events. |
| `whatsapp.sendImageMessage` | `infobip.api.whatsapp.sendImageMessage` | `destructive` | Send WhatsApp image message. |
| `whatsapp.sendInteractiveButtonsMessage` | `infobip.api.whatsapp.sendInteractiveButtonsMessage` | `destructive` | Send WhatsApp interactive buttons message. |
| `whatsapp.sendInteractiveCallPermissionRequestMessage` | `infobip.api.whatsapp.sendInteractiveCallPermissionRequestMessage` | `destructive` | Send WhatsApp interactive call permission request message. |
| `whatsapp.sendInteractiveFlowMessage` | `infobip.api.whatsapp.sendInteractiveFlowMessage` | `destructive` | Send WhatsApp interactive flow message. |
| `whatsapp.sendInteractiveInThreadAuthenticationRequestMessage` | `infobip.api.whatsapp.sendInteractiveInThreadAuthenticationRequestMessage` | `destructive` | Send WhatsApp interactive in-thread authentication request message. |
| `whatsapp.sendInteractiveListMessage` | `infobip.api.whatsapp.sendInteractiveListMessage` | `destructive` | Send WhatsApp interactive list message. |
| `whatsapp.sendInteractiveLocationRequestMessage` | `infobip.api.whatsapp.sendInteractiveLocationRequestMessage` | `destructive` | Send WhatsApp interactive location request message. |
| `whatsapp.sendInteractiveMediaCarouselMessage` | `infobip.api.whatsapp.sendInteractiveMediaCarouselMessage` | `destructive` | Send WhatsApp interactive media carousel message. |
| `whatsapp.sendInteractiveMultiProductMessage` | `infobip.api.whatsapp.sendInteractiveMultiProductMessage` | `destructive` | Send WhatsApp interactive multi-product message. |
| `whatsapp.sendInteractiveOrderDetailsMessage` | `infobip.api.whatsapp.sendInteractiveOrderDetailsMessage` | `destructive` | Send WhatsApp interactive order-details message. |
| `whatsapp.sendInteractiveOrderStatusMessage` | `infobip.api.whatsapp.sendInteractiveOrderStatusMessage` | `destructive` | Send WhatsApp interactive order-status message. |
| `whatsapp.sendInteractiveProductMessage` | `infobip.api.whatsapp.sendInteractiveProductMessage` | `destructive` | Send WhatsApp interactive product message. |
| `whatsapp.sendInteractiveRequestContactInfoMessage` | `infobip.api.whatsapp.sendInteractiveRequestContactInfoMessage` | `destructive` | Send WhatsApp interactive request contact info message. |
| `whatsapp.sendInteractiveUrlButtonMessage` | `infobip.api.whatsapp.sendInteractiveUrlButtonMessage` | `destructive` | Send WhatsApp interactive url button message. |
| `whatsapp.sendInteractiveVoiceButtonMessage` | `infobip.api.whatsapp.sendInteractiveVoiceButtonMessage` | `destructive` | Send WhatsApp interactive voice button message. |
| `whatsapp.sendLocationMessage` | `infobip.api.whatsapp.sendLocationMessage` | `destructive` | Send WhatsApp location message. |
| `whatsapp.sendStickerMessage` | `infobip.api.whatsapp.sendStickerMessage` | `destructive` | Send WhatsApp sticker message. |
| `whatsapp.sendTemplateMessage` | `infobip.api.whatsapp.sendTemplateMessage` | `destructive` | Send WhatsApp template message. |
| `whatsapp.sendTextMessage` | `infobip.api.whatsapp.sendTextMessage` | `destructive` | Send WhatsApp text message. |
| `whatsapp.sendVideoMessage` | `infobip.api.whatsapp.sendVideoMessage` | `destructive` | Send WhatsApp video message. |
| `whatsapp.submitConversions` | `infobip.api.whatsapp.submitConversions` | `destructive` | Submit conversions. |
| `whatsapp.submitWabaConversions` | `infobip.api.whatsapp.submitWabaConversions` | `destructive` | Submit WABA conversions. |
| `whatsapp.updateFlow` | `infobip.api.whatsapp.updateFlow` | `write` | Update WhatsApp Flow. |
| `whatsapp.updateSenderBusinessInfo` | `infobip.api.whatsapp.updateSenderBusinessInfo` | `destructive` | Update business info of WhatsApp sender. |
| `whatsapp.verifySender` | `infobip.api.whatsapp.verifySender` | `destructive` | Verify WhatsApp sender. |

## Auth

In the Infobip portal, create an API key with SMS log access for the connection check.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/infobip

## License

Apache-2.0
