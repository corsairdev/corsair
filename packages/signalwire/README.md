# @corsair-dev/signalwire

Send SignalWire messages, manage phone numbers, Fabric resources, queues and video rooms, and inspect project logs.

## Install

```bash
pnpm add @corsair-dev/signalwire
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addresses.createAddress` | `signalwire.api.addresses.createAddress` | `write` | Create E911 address. |
| `addresses.deleteAddress` | `signalwire.api.addresses.deleteAddress` | `destructive` | Delete E911 address. |
| `addresses.getAddress` | `signalwire.api.addresses.getAddress` | `read` | Get E911 address. |
| `addresses.listAddresses` | `signalwire.api.addresses.listAddresses` | `read` | List E911 addresses. |
| `addresses.updateAddress` | `signalwire.api.addresses.updateAddress` | `destructive` | Update E911 address. |
| `calling.callCommands` | `signalwire.api.calling.callCommands` | `destructive` | Send call commands. |
| `datasphere.createDocument` | `signalwire.api.datasphere.createDocument` | `destructive` | Create document. |
| `datasphere.deleteDocument` | `signalwire.api.datasphere.deleteDocument` | `destructive` | Delete document. |
| `datasphere.deleteDocumentChunk` | `signalwire.api.datasphere.deleteDocumentChunk` | `destructive` | Delete chunk. |
| `datasphere.getDocument` | `signalwire.api.datasphere.getDocument` | `read` | Get document. |
| `datasphere.getDocumentChunk` | `signalwire.api.datasphere.getDocumentChunk` | `read` | Get chunk. |
| `datasphere.listDocumentChunks` | `signalwire.api.datasphere.listDocumentChunks` | `read` | List chunks. |
| `datasphere.listDocuments` | `signalwire.api.datasphere.listDocuments` | `read` | List documents. |
| `datasphere.searchDocuments` | `signalwire.api.datasphere.searchDocuments` | `destructive` | Search documents. |
| `datasphere.updateDocument` | `signalwire.api.datasphere.updateDocument` | `destructive` | Update document. |
| `domainApplications.createDomainApplication` | `signalwire.api.domainApplications.createDomainApplication` | `destructive` | Create domain application. |
| `domainApplications.deleteDomainApplication` | `signalwire.api.domainApplications.deleteDomainApplication` | `destructive` | Delete domain application. |
| `domainApplications.listDomainApplications` | `signalwire.api.domainApplications.listDomainApplications` | `read` | List domain applications. |
| `domainApplications.retrieveDomainApplication` | `signalwire.api.domainApplications.retrieveDomainApplication` | `read` | Get domain application. |
| `domainApplications.updateDomainApplication` | `signalwire.api.domainApplications.updateDomainApplication` | `destructive` | Update domain application. |
| `fabric.assignResourceDomainApplication` | `signalwire.api.fabric.assignResourceDomainApplication` | `destructive` | Assign domain application handler. |
| `fabric.assignResourcePhoneRoute` | `signalwire.api.fabric.assignResourcePhoneRoute` | `destructive` | Assign Resource to phone route. |
| `fabric.assignResourceToSipCredential` | `signalwire.api.fabric.assignResourceToSipCredential` | `destructive` | Assign Resource to SIP credential. |
| `fabric.assignResourceWhatsappNumber` | `signalwire.api.fabric.assignResourceWhatsappNumber` | `destructive` | Assign Resource to WhatsApp number. |
| `fabric.createAliasAddress` | `signalwire.api.fabric.createAliasAddress` | `destructive` | Create alias address. |
| `fabric.createConferenceRoom` | `signalwire.api.fabric.createConferenceRoom` | `destructive` | Create conference room. |
| `fabric.createCxmlWebhook` | `signalwire.api.fabric.createCxmlWebhook` | `destructive` | Create cXML webhook. |
| `fabric.createFreeswitchConnector` | `signalwire.api.fabric.createFreeswitchConnector` | `destructive` | Create FreeSWITCH connector. |
| `fabric.createPhoneNumberAddress` | `signalwire.api.fabric.createPhoneNumberAddress` | `destructive` | Link a resource to a phone number. |
| `fabric.createRelayApplication` | `signalwire.api.fabric.createRelayApplication` | `destructive` | Create Relay application. |
| `fabric.createSipAddress` | `signalwire.api.fabric.createSipAddress` | `destructive` | Create SIP address. |
| `fabric.createSipCredential` | `signalwire.api.fabric.createSipCredential` | `destructive` | Create SIP credential. |
| `fabric.createSipGateway` | `signalwire.api.fabric.createSipGateway` | `destructive` | Create SIP gateway. |
| `fabric.createSwmlWebhook` | `signalwire.api.fabric.createSwmlWebhook` | `destructive` | Create SWML webhook. |
| `fabric.deleteAliasAddress` | `signalwire.api.fabric.deleteAliasAddress` | `destructive` | Delete alias address. |
| `fabric.deleteConferenceRoom` | `signalwire.api.fabric.deleteConferenceRoom` | `destructive` | Delete conference room. |
| `fabric.deleteCxmlApplication` | `signalwire.api.fabric.deleteCxmlApplication` | `destructive` | Delete cXML application. |
| `fabric.deleteCxmlWebhook` | `signalwire.api.fabric.deleteCxmlWebhook` | `destructive` | Delete cXML webhook. |
| `fabric.deleteDialogflowAgent` | `signalwire.api.fabric.deleteDialogflowAgent` | `destructive` | Delete Dialogflow agent. |
| `fabric.deleteFreeswitchConnector` | `signalwire.api.fabric.deleteFreeswitchConnector` | `destructive` | Delete FreeSWITCH connector. |
| `fabric.deletePhoneNumberAddress` | `signalwire.api.fabric.deletePhoneNumberAddress` | `destructive` | Remove the resource from a phone number. |
| `fabric.deleteRelayApplication` | `signalwire.api.fabric.deleteRelayApplication` | `destructive` | Delete Relay application. |
| `fabric.deleteResource` | `signalwire.api.fabric.deleteResource` | `destructive` | Delete Resource. |
| `fabric.deleteSipAddress` | `signalwire.api.fabric.deleteSipAddress` | `destructive` | Delete SIP address. |
| `fabric.deleteSipCredential` | `signalwire.api.fabric.deleteSipCredential` | `destructive` | Delete SIP credential. |
| `fabric.deleteSipGateway` | `signalwire.api.fabric.deleteSipGateway` | `destructive` | Delete SIP gateway. |
| `fabric.deleteSwmlWebhook` | `signalwire.api.fabric.deleteSwmlWebhook` | `destructive` | Delete SWML webhook. |
| `fabric.getAliasAddress` | `signalwire.api.fabric.getAliasAddress` | `read` | Get alias address. |
| `fabric.getConferenceRoom` | `signalwire.api.fabric.getConferenceRoom` | `read` | Get conference room. |
| `fabric.getCxmlApplication` | `signalwire.api.fabric.getCxmlApplication` | `read` | Get cXML application. |
| `fabric.getCxmlWebhook` | `signalwire.api.fabric.getCxmlWebhook` | `read` | Get cXML webhook. |
| `fabric.getDialogflowAgent` | `signalwire.api.fabric.getDialogflowAgent` | `read` | Get Dialogflow agent. |
| `fabric.getFreeswitchConnector` | `signalwire.api.fabric.getFreeswitchConnector` | `read` | Get FreeSWITCH connector. |
| `fabric.getPhoneNumberAddress` | `signalwire.api.fabric.getPhoneNumberAddress` | `read` | Get phone number address. |
| `fabric.getRelayApplication` | `signalwire.api.fabric.getRelayApplication` | `read` | Get Relay application. |
| `fabric.getResource` | `signalwire.api.fabric.getResource` | `read` | Get Resource. |
| `fabric.getSipAddress` | `signalwire.api.fabric.getSipAddress` | `read` | Get SIP address. |
| `fabric.getSipCredential` | `signalwire.api.fabric.getSipCredential` | `read` | Get SIP credential. |
| `fabric.getSipGateway` | `signalwire.api.fabric.getSipGateway` | `read` | Get SIP gateway. |
| `fabric.getSwmlWebhook` | `signalwire.api.fabric.getSwmlWebhook` | `read` | Get SWML webhook. |
| `fabric.listAliasAddresses` | `signalwire.api.fabric.listAliasAddresses` | `read` | List alias addresses. |
| `fabric.listConferenceRoomAddresses` | `signalwire.api.fabric.listConferenceRoomAddresses` | `read` | List conference room Addresses. |
| `fabric.listConferenceRooms` | `signalwire.api.fabric.listConferenceRooms` | `read` | List conference rooms. |
| `fabric.listCxmlApplicationAddresses` | `signalwire.api.fabric.listCxmlApplicationAddresses` | `read` | List cXML application Addresses. |
| `fabric.listCxmlApplications` | `signalwire.api.fabric.listCxmlApplications` | `read` | List cXML applications. |
| `fabric.listCxmlWebhookAddresses` | `signalwire.api.fabric.listCxmlWebhookAddresses` | `read` | List cXML webhook Addresses. |
| `fabric.listCxmlWebhooks` | `signalwire.api.fabric.listCxmlWebhooks` | `read` | List cXML webhooks. |
| `fabric.listDialogflowAgentAddresses` | `signalwire.api.fabric.listDialogflowAgentAddresses` | `read` | List Dialogflow agent Addresses. |
| `fabric.listDialogflowAgents` | `signalwire.api.fabric.listDialogflowAgents` | `read` | List Dialogflow agents. |
| `fabric.listFreeswitchConnectorAddresses` | `signalwire.api.fabric.listFreeswitchConnectorAddresses` | `read` | List FreeSWITCH connector Addresses. |
| `fabric.listFreeswitchConnectors` | `signalwire.api.fabric.listFreeswitchConnectors` | `read` | List FreeSWITCH connectors. |
| `fabric.listPhoneNumberAddresses` | `signalwire.api.fabric.listPhoneNumberAddresses` | `read` | List phone number addresses. |
| `fabric.listRelayApplicationAddresses` | `signalwire.api.fabric.listRelayApplicationAddresses` | `read` | List Relay application Addresses. |
| `fabric.listRelayApplications` | `signalwire.api.fabric.listRelayApplications` | `read` | List Relay applications. |
| `fabric.listResourceAddresses` | `signalwire.api.fabric.listResourceAddresses` | `read` | List Resource Addresses. |
| `fabric.listResources` | `signalwire.api.fabric.listResources` | `read` | List Resources. |
| `fabric.listSipAddresses` | `signalwire.api.fabric.listSipAddresses` | `read` | List SIP addresses. |
| `fabric.listSipCredentialAddresses` | `signalwire.api.fabric.listSipCredentialAddresses` | `read` | List SIP credential Addresses. |
| `fabric.listSipCredentials` | `signalwire.api.fabric.listSipCredentials` | `read` | List SIP credentials. |
| `fabric.listSipGatewayAddresses` | `signalwire.api.fabric.listSipGatewayAddresses` | `read` | List SIP gateway Addresses. |
| `fabric.listSipGateways` | `signalwire.api.fabric.listSipGateways` | `read` | List SIP gateways. |
| `fabric.listSwmlWebhookAddresses` | `signalwire.api.fabric.listSwmlWebhookAddresses` | `read` | List SWML webhook Addresses. |
| `fabric.listSwmlWebhooks` | `signalwire.api.fabric.listSwmlWebhooks` | `read` | List SWML webhooks. |
| `fabric.updateAliasAddress` | `signalwire.api.fabric.updateAliasAddress` | `destructive` | Update alias address. |
| `fabric.updateConferenceRoom` | `signalwire.api.fabric.updateConferenceRoom` | `destructive` | Update conference room. |
| `fabric.updateCxmlApplication` | `signalwire.api.fabric.updateCxmlApplication` | `destructive` | Update cXML application. |
| `fabric.updateCxmlWebhook` | `signalwire.api.fabric.updateCxmlWebhook` | `destructive` | Update cXML webhook. |
| `fabric.updateDialogflowAgent` | `signalwire.api.fabric.updateDialogflowAgent` | `destructive` | Update Dialogflow agent. |
| `fabric.updateFreeswitchConnector` | `signalwire.api.fabric.updateFreeswitchConnector` | `destructive` | Update FreeSWITCH connector. |
| `fabric.updatePhoneNumberAddress` | `signalwire.api.fabric.updatePhoneNumberAddress` | `destructive` | Update the resource for a phone number. |
| `fabric.updateRelayApplication` | `signalwire.api.fabric.updateRelayApplication` | `destructive` | Update Relay application. |
| `fabric.updateSipAddress` | `signalwire.api.fabric.updateSipAddress` | `destructive` | Update SIP address. |
| `fabric.updateSipCredential` | `signalwire.api.fabric.updateSipCredential` | `destructive` | Update SIP credential. |
| `fabric.updateSipGateway` | `signalwire.api.fabric.updateSipGateway` | `destructive` | Update SIP gateway. |
| `fabric.updateSwmlWebhook` | `signalwire.api.fabric.updateSwmlWebhook` | `destructive` | Update SWML webhook. |
| `fax.getFaxLog` | `signalwire.api.fax.getFaxLog` | `read` | Get fax log. |
| `fax.listFaxLogs` | `signalwire.api.fax.listFaxLogs` | `read` | List fax logs. |
| `importedPhoneNumbers.createImportedPhoneNumber` | `signalwire.api.importedPhoneNumbers.createImportedPhoneNumber` | `destructive` | Import phone number. |
| `logs.listConferences` | `signalwire.api.logs.listConferences` | `read` | List conference logs. |
| `lookup.lookupPhoneNumber` | `signalwire.api.lookup.lookupPhoneNumber` | `read` | Look up phone number. |
| `messaging.createMessage` | `signalwire.api.messaging.createMessage` | `destructive` | Send a message. |
| `messaging.createWhatsappTemplate` | `signalwire.api.messaging.createWhatsappTemplate` | `destructive` | Create a message template. |
| `messaging.deleteWhatsappTemplate` | `signalwire.api.messaging.deleteWhatsappTemplate` | `destructive` | Delete a message template. |
| `messaging.getMessageLog` | `signalwire.api.messaging.getMessageLog` | `read` | Get message log. |
| `messaging.listMessageLogs` | `signalwire.api.messaging.listMessageLogs` | `read` | List message logs. |
| `messaging.listWhatsappBusinesses` | `signalwire.api.messaging.listWhatsappBusinesses` | `read` | List WhatsApp Business Accounts. |
| `messaging.listWhatsappNumbers` | `signalwire.api.messaging.listWhatsappNumbers` | `read` | List WhatsApp numbers. |
| `messaging.listWhatsappTemplates` | `signalwire.api.messaging.listWhatsappTemplates` | `read` | List message templates. |
| `messaging.retrieveWhatsappNumber` | `signalwire.api.messaging.retrieveWhatsappNumber` | `read` | Get a WhatsApp number. |
| `messaging.retrieveWhatsappTemplate` | `signalwire.api.messaging.retrieveWhatsappTemplate` | `read` | Get a message template. |
| `messaging.updateMessage` | `signalwire.api.messaging.updateMessage` | `destructive` | Redact a message. |
| `messaging.updateWhatsappTemplate` | `signalwire.api.messaging.updateWhatsappTemplate` | `destructive` | Update a message template. |
| `numberGroupMemberships.deleteNumberGroupMembership` | `signalwire.api.numberGroupMemberships.deleteNumberGroupMembership` | `destructive` | Delete number group membership. |
| `numberGroupMemberships.retrieveNumberGroupMembership` | `signalwire.api.numberGroupMemberships.retrieveNumberGroupMembership` | `read` | Get number group membership. |
| `numberGroups.createNumberGroup` | `signalwire.api.numberGroups.createNumberGroup` | `write` | Create number group. |
| `numberGroups.createNumberGroupMembership` | `signalwire.api.numberGroups.createNumberGroupMembership` | `destructive` | Create number group membership. |
| `numberGroups.deleteNumberGroup` | `signalwire.api.numberGroups.deleteNumberGroup` | `destructive` | Delete number group. |
| `numberGroups.listNumberGroupMemberships` | `signalwire.api.numberGroups.listNumberGroupMemberships` | `read` | List number group memberships. |
| `numberGroups.listNumberGroups` | `signalwire.api.numberGroups.listNumberGroups` | `read` | List number groups. |
| `numberGroups.retrieveNumberGroup` | `signalwire.api.numberGroups.retrieveNumberGroup` | `read` | Get number group. |
| `numberGroups.updateNumberGroup` | `signalwire.api.numberGroups.updateNumberGroup` | `destructive` | Update number group. |
| `phoneNumbers.clearCallerIdName` | `signalwire.api.phoneNumbers.clearCallerIdName` | `destructive` | Clear caller ID name. |
| `phoneNumbers.listPhoneNumbers` | `signalwire.api.phoneNumbers.listPhoneNumbers` | `read` | List phone numbers. |
| `phoneNumbers.purchasePhoneNumber` | `signalwire.api.phoneNumbers.purchasePhoneNumber` | `destructive` | Purchase phone number. |
| `phoneNumbers.releasePhoneNumber` | `signalwire.api.phoneNumbers.releasePhoneNumber` | `destructive` | Release phone number. |
| `phoneNumbers.requestCallerIdName` | `signalwire.api.phoneNumbers.requestCallerIdName` | `destructive` | Request caller ID name. |
| `phoneNumbers.retrieveCallerIdName` | `signalwire.api.phoneNumbers.retrieveCallerIdName` | `read` | Get caller ID name. |
| `phoneNumbers.retrievePhoneNumber` | `signalwire.api.phoneNumbers.retrievePhoneNumber` | `read` | Get phone number. |
| `phoneNumbers.searchAvailablePhoneNumbers` | `signalwire.api.phoneNumbers.searchAvailablePhoneNumbers` | `read` | Search phone numbers. |
| `phoneNumbers.updatePhoneNumber` | `signalwire.api.phoneNumbers.updatePhoneNumber` | `destructive` | Update phone number. |
| `queues.createQueue` | `signalwire.api.queues.createQueue` | `write` | Create queue. |
| `queues.deleteQueue` | `signalwire.api.queues.deleteQueue` | `destructive` | Delete queue. |
| `queues.getQueue` | `signalwire.api.queues.getQueue` | `read` | Get queue. |
| `queues.listQueueMembers` | `signalwire.api.queues.listQueueMembers` | `read` | List queue members. |
| `queues.listQueues` | `signalwire.api.queues.listQueues` | `read` | List queues. |
| `queues.retrieveQueueMember` | `signalwire.api.queues.retrieveQueueMember` | `read` | Get queue member. |
| `queues.updateQueue` | `signalwire.api.queues.updateQueue` | `destructive` | Update queue. |
| `recordings.deleteCallRecording` | `signalwire.api.recordings.deleteCallRecording` | `destructive` | Delete recording. |
| `recordings.getCallRecording` | `signalwire.api.recordings.getCallRecording` | `read` | Get recording. |
| `recordings.listCallRecordings` | `signalwire.api.recordings.listCallRecordings` | `read` | List recordings. |
| `shortCodes.listShortCodes` | `signalwire.api.shortCodes.listShortCodes` | `read` | List short codes. |
| `shortCodes.retrieveShortCode` | `signalwire.api.shortCodes.retrieveShortCode` | `read` | Get short code. |
| `shortCodes.updateShortCode` | `signalwire.api.shortCodes.updateShortCode` | `destructive` | Update short code. |
| `verifiedCallerIds.createVerifiedCallerId` | `signalwire.api.verifiedCallerIds.createVerifiedCallerId` | `destructive` | Create verified caller ID. |
| `verifiedCallerIds.deleteVerifiedCallerId` | `signalwire.api.verifiedCallerIds.deleteVerifiedCallerId` | `destructive` | Delete verified caller ID. |
| `verifiedCallerIds.listVerifiedCallerIds` | `signalwire.api.verifiedCallerIds.listVerifiedCallerIds` | `read` | List verified caller IDs. |
| `verifiedCallerIds.redialVerificationCall` | `signalwire.api.verifiedCallerIds.redialVerificationCall` | `destructive` | Redial verification call. |
| `verifiedCallerIds.retrieveVerifiedCallerId` | `signalwire.api.verifiedCallerIds.retrieveVerifiedCallerId` | `read` | Get verified caller ID. |
| `verifiedCallerIds.updateVerifiedCallerId` | `signalwire.api.verifiedCallerIds.updateVerifiedCallerId` | `destructive` | Update verified caller ID. |
| `verifiedCallerIds.validateVerificationCode` | `signalwire.api.verifiedCallerIds.validateVerificationCode` | `destructive` | Validate verification code. |
| `video.createRoom` | `signalwire.api.video.createRoom` | `write` | Create room. |
| `video.createVideoConference` | `signalwire.api.video.createVideoConference` | `destructive` | Create video conference. |
| `video.deleteRoom` | `signalwire.api.video.deleteRoom` | `destructive` | Delete room. |
| `video.deleteRoomRecording` | `signalwire.api.video.deleteRoomRecording` | `destructive` | Delete room recording. |
| `video.deleteVideoConference` | `signalwire.api.video.deleteVideoConference` | `destructive` | Delete video conference. |
| `video.getLog` | `signalwire.api.video.getLog` | `read` | Get video log. |
| `video.getRoom` | `signalwire.api.video.getRoom` | `read` | Get room. |
| `video.getRoomByName` | `signalwire.api.video.getRoomByName` | `read` | Get room by name. |
| `video.getRoomRecording` | `signalwire.api.video.getRoomRecording` | `read` | Get room recording. |
| `video.getRoomSession` | `signalwire.api.video.getRoomSession` | `read` | Get room session. |
| `video.getVideoConference` | `signalwire.api.video.getVideoConference` | `read` | Get video conference. |
| `video.listLogs` | `signalwire.api.video.listLogs` | `read` | List video logs. |
| `video.listRoomRecordingEvents` | `signalwire.api.video.listRoomRecordingEvents` | `read` | List room recording events. |
| `video.listRoomRecordings` | `signalwire.api.video.listRoomRecordings` | `read` | List room recordings. |
| `video.listRooms` | `signalwire.api.video.listRooms` | `read` | List rooms. |
| `video.listRoomSessionEvents` | `signalwire.api.video.listRoomSessionEvents` | `read` | List room session events. |
| `video.listRoomSessionMembers` | `signalwire.api.video.listRoomSessionMembers` | `read` | List room session members. |
| `video.listRoomSessionRecordings` | `signalwire.api.video.listRoomSessionRecordings` | `read` | List room session recordings. |
| `video.listRoomSessions` | `signalwire.api.video.listRoomSessions` | `read` | List room sessions. |
| `video.listVideoConferences` | `signalwire.api.video.listVideoConferences` | `read` | List video conferences. |
| `video.updateRoom` | `signalwire.api.video.updateRoom` | `destructive` | Update room. |
| `video.updateVideoConference` | `signalwire.api.video.updateVideoConference` | `destructive` | Update video conference. |
| `voice.getVoiceLog` | `signalwire.api.voice.getVoiceLog` | `read` | Get voice log. |
| `voice.listVoiceLogEvents` | `signalwire.api.voice.listVoiceLogEvents` | `read` | List voice log events. |
| `voice.listVoiceLogs` | `signalwire.api.voice.listVoiceLogs` | `read` | List voice logs. |

## Auth

Open API Credentials for the intended project.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/signalwire

## License

Apache-2.0
