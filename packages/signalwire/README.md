# @corsair-dev/signalwire

Send SignalWire messages, manage phone numbers, Fabric resources, queues and video rooms, and inspect project logs.

## Install

```bash
pnpm add @corsair-dev/signalwire
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addresses.create` | `signalwire.api.addresses.create` | `write` | Create E911 address. Use addresses.createWithLiveSettings to change live settings. |
| `addresses.createWithLiveSettings` | `signalwire.api.addresses.createWithLiveSettings` | `destructive` | Create E911 address. Allows changes to emergency_enabled. |
| `addresses.delete` | `signalwire.api.addresses.delete` | `destructive` | Delete E911 address. |
| `addresses.get` | `signalwire.api.addresses.get` | `read` | Get E911 address. |
| `addresses.list` | `signalwire.api.addresses.list` | `read` | List E911 addresses. |
| `addresses.update` | `signalwire.api.addresses.update` | `destructive` | Change an E911 service address. Emergency responders use the new location for numbers linked to this address. |
| `calling.executeCommand` | `signalwire.api.calling.executeCommand` | `destructive` | Dial with to or to_script. For update supply params.id. Other commands take a top-level call id. Use calling.play for audio, calling.record to record, or calling.end to hang up. |
| `datasphere.createDocument` | `signalwire.api.datasphere.createDocument` | `destructive` | Create document. |
| `datasphere.deleteDocument` | `signalwire.api.datasphere.deleteDocument` | `destructive` | Delete document. |
| `datasphere.deleteDocumentChunk` | `signalwire.api.datasphere.deleteDocumentChunk` | `destructive` | Delete chunk. |
| `datasphere.getDocument` | `signalwire.api.datasphere.getDocument` | `read` | Get document. |
| `datasphere.getDocumentChunk` | `signalwire.api.datasphere.getDocumentChunk` | `read` | Get chunk. |
| `datasphere.listDocumentChunks` | `signalwire.api.datasphere.listDocumentChunks` | `read` | List chunks. |
| `datasphere.listDocuments` | `signalwire.api.datasphere.listDocuments` | `read` | List documents. |
| `datasphere.searchDocuments` | `signalwire.api.datasphere.searchDocuments` | `read` | Search documents. |
| `datasphere.updateDocument` | `signalwire.api.datasphere.updateDocument` | `destructive` | Update document. |
| `domainApplications.create` | `signalwire.api.domainApplications.create` | `destructive` | Create domain application. |
| `domainApplications.delete` | `signalwire.api.domainApplications.delete` | `destructive` | Delete domain application. |
| `domainApplications.list` | `signalwire.api.domainApplications.list` | `read` | List domain applications. |
| `domainApplications.retrieve` | `signalwire.api.domainApplications.retrieve` | `read` | Get domain application. |
| `domainApplications.update` | `signalwire.api.domainApplications.update` | `destructive` | Update domain application. |
| `fabric.assignResourceDomainApplication` | `signalwire.api.fabric.assignResourceDomainApplication` | `destructive` | Assign domain application handler. |
| `fabric.assignResourcePhoneRoute` | `signalwire.api.fabric.assignResourcePhoneRoute` | `destructive` | Assign Resource to phone route. |
| `fabric.assignResourceToSipCredential` | `signalwire.api.fabric.assignResourceToSipCredential` | `destructive` | Assign Resource to SIP credential. |
| `fabric.assignResourceWhatsappNumber` | `signalwire.api.fabric.assignResourceWhatsappNumber` | `destructive` | Assign Resource to WhatsApp number. |
| `fabric.createAiAgent` | `signalwire.api.fabric.createAiAgent` | `destructive` | Create AI agent. |
| `fabric.createAliasAddress` | `signalwire.api.fabric.createAliasAddress` | `destructive` | Create alias address. |
| `fabric.createCallFlow` | `signalwire.api.fabric.createCallFlow` | `destructive` | Create call flow. |
| `fabric.createConferenceRoom` | `signalwire.api.fabric.createConferenceRoom` | `write` | Create conference room. Use fabric.createConferenceRoomWithLiveSettings to change live settings. |
| `fabric.createConferenceRoomWithLiveSettings` | `signalwire.api.fabric.createConferenceRoomWithLiveSettings` | `destructive` | Create conference room. Allows changes to enable_room_previews, join_from, join_until, record_on_start, remove_after_seconds_elapsed, remove_at. |
| `fabric.createCxmlWebhook` | `signalwire.api.fabric.createCxmlWebhook` | `destructive` | Create cXML webhook. |
| `fabric.createFreeswitchConnector` | `signalwire.api.fabric.createFreeswitchConnector` | `destructive` | Create FreeSWITCH connector. |
| `fabric.createPhoneNumberAddress` | `signalwire.api.fabric.createPhoneNumberAddress` | `destructive` | Link a resource to a phone number. |
| `fabric.createRelayApplication` | `signalwire.api.fabric.createRelayApplication` | `destructive` | Create Relay application. |
| `fabric.createSipAddress` | `signalwire.api.fabric.createSipAddress` | `destructive` | Create SIP address. |
| `fabric.createSipCredential` | `signalwire.api.fabric.createSipCredential` | `destructive` | Create SIP credential. |
| `fabric.createSipGateway` | `signalwire.api.fabric.createSipGateway` | `destructive` | Create SIP gateway. |
| `fabric.createSwmlScript` | `signalwire.api.fabric.createSwmlScript` | `destructive` | Create SWML Script. |
| `fabric.createSwmlWebhook` | `signalwire.api.fabric.createSwmlWebhook` | `destructive` | Create SWML webhook. |
| `fabric.deleteAiAgent` | `signalwire.api.fabric.deleteAiAgent` | `destructive` | Delete AI agent. |
| `fabric.deleteAliasAddress` | `signalwire.api.fabric.deleteAliasAddress` | `destructive` | Delete alias address. |
| `fabric.deleteCallFlow` | `signalwire.api.fabric.deleteCallFlow` | `destructive` | Delete call flow. |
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
| `fabric.deleteSwmlScript` | `signalwire.api.fabric.deleteSwmlScript` | `destructive` | Delete SWML Script. |
| `fabric.deleteSwmlWebhook` | `signalwire.api.fabric.deleteSwmlWebhook` | `destructive` | Delete SWML webhook. |
| `fabric.deployCallFlowVersion` | `signalwire.api.fabric.deployCallFlowVersion` | `destructive` | Deploy call flow version. |
| `fabric.getAiAgent` | `signalwire.api.fabric.getAiAgent` | `read` | Get AI agent. |
| `fabric.getAliasAddress` | `signalwire.api.fabric.getAliasAddress` | `read` | Get alias address. |
| `fabric.getCallFlow` | `signalwire.api.fabric.getCallFlow` | `read` | Get call flow. |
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
| `fabric.getSwmlScript` | `signalwire.api.fabric.getSwmlScript` | `read` | Get SWML Script. |
| `fabric.getSwmlWebhook` | `signalwire.api.fabric.getSwmlWebhook` | `read` | Get SWML webhook. |
| `fabric.listAiAgentAddresses` | `signalwire.api.fabric.listAiAgentAddresses` | `read` | List AI agent Addresses. |
| `fabric.listAiAgents` | `signalwire.api.fabric.listAiAgents` | `read` | List AI agents. |
| `fabric.listAliasAddresses` | `signalwire.api.fabric.listAliasAddresses` | `read` | List alias addresses. |
| `fabric.listCallFlowAddresses` | `signalwire.api.fabric.listCallFlowAddresses` | `read` | List call flow Addresses. |
| `fabric.listCallFlows` | `signalwire.api.fabric.listCallFlows` | `read` | List call flows. |
| `fabric.listCallFlowVersions` | `signalwire.api.fabric.listCallFlowVersions` | `read` | List call flow versions. |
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
| `fabric.listSwmlScriptAddresses` | `signalwire.api.fabric.listSwmlScriptAddresses` | `read` | List SWML Script Addresses. |
| `fabric.listSwmlScripts` | `signalwire.api.fabric.listSwmlScripts` | `read` | List SWML Scripts. |
| `fabric.listSwmlWebhookAddresses` | `signalwire.api.fabric.listSwmlWebhookAddresses` | `read` | List SWML webhook Addresses. |
| `fabric.listSwmlWebhooks` | `signalwire.api.fabric.listSwmlWebhooks` | `read` | List SWML webhooks. |
| `fabric.updateAiAgent` | `signalwire.api.fabric.updateAiAgent` | `destructive` | Update AI agent. |
| `fabric.updateAliasAddress` | `signalwire.api.fabric.updateAliasAddress` | `destructive` | Update alias address. |
| `fabric.updateCallFlow` | `signalwire.api.fabric.updateCallFlow` | `destructive` | Update call flow. |
| `fabric.updateConferenceRoom` | `signalwire.api.fabric.updateConferenceRoom` | `write` | Update conference room. Use fabric.updateConferenceRoomWithLiveSettings to change live settings. |
| `fabric.updateConferenceRoomWithLiveSettings` | `signalwire.api.fabric.updateConferenceRoomWithLiveSettings` | `destructive` | Update conference room. Allows changes to enable_room_previews, join_from, join_until, record_on_start, remove_after_seconds_elapsed, remove_at. |
| `fabric.updateCxmlApplication` | `signalwire.api.fabric.updateCxmlApplication` | `destructive` | Update cXML application. |
| `fabric.updateCxmlWebhook` | `signalwire.api.fabric.updateCxmlWebhook` | `destructive` | Update cXML webhook. |
| `fabric.updateDialogflowAgent` | `signalwire.api.fabric.updateDialogflowAgent` | `destructive` | Update Dialogflow agent. |
| `fabric.updateFreeswitchConnector` | `signalwire.api.fabric.updateFreeswitchConnector` | `destructive` | Update FreeSWITCH connector. |
| `fabric.updatePhoneNumberAddress` | `signalwire.api.fabric.updatePhoneNumberAddress` | `destructive` | Update the resource for a phone number. |
| `fabric.updateRelayApplication` | `signalwire.api.fabric.updateRelayApplication` | `destructive` | Update Relay application. |
| `fabric.updateSipAddress` | `signalwire.api.fabric.updateSipAddress` | `destructive` | Update SIP address. |
| `fabric.updateSipCredential` | `signalwire.api.fabric.updateSipCredential` | `destructive` | Update SIP credential. |
| `fabric.updateSipGateway` | `signalwire.api.fabric.updateSipGateway` | `destructive` | Update SIP gateway. |
| `fabric.updateSwmlScript` | `signalwire.api.fabric.updateSwmlScript` | `destructive` | Update SWML Script. |
| `fabric.updateSwmlWebhook` | `signalwire.api.fabric.updateSwmlWebhook` | `destructive` | Update SWML webhook. |
| `fax.getFaxLog` | `signalwire.api.fax.getFaxLog` | `read` | Get fax log. |
| `fax.listFaxLogs` | `signalwire.api.fax.listFaxLogs` | `read` | List fax logs. |
| `importedPhoneNumbers.create` | `signalwire.api.importedPhoneNumbers.create` | `destructive` | Import phone number. |
| `logs.listConferences` | `signalwire.api.logs.listConferences` | `read` | List conference logs. |
| `messaging.createMessage` | `signalwire.api.messaging.createMessage` | `destructive` | Send a message from a SignalWire number to a recipient. Messaging charges apply. |
| `messaging.createWhatsappTemplate` | `signalwire.api.messaging.createWhatsappTemplate` | `destructive` | Create a message template. |
| `messaging.deleteWhatsappTemplate` | `signalwire.api.messaging.deleteWhatsappTemplate` | `destructive` | Delete a message template. |
| `messaging.getMessageLog` | `signalwire.api.messaging.getMessageLog` | `read` | Get message log. |
| `messaging.listMessageLogs` | `signalwire.api.messaging.listMessageLogs` | `read` | List message logs. |
| `messaging.listWhatsappBusinesses` | `signalwire.api.messaging.listWhatsappBusinesses` | `read` | List WhatsApp Business Accounts. |
| `messaging.listWhatsappNumbers` | `signalwire.api.messaging.listWhatsappNumbers` | `read` | List WhatsApp numbers. |
| `messaging.listWhatsappTemplates` | `signalwire.api.messaging.listWhatsappTemplates` | `read` | List message templates. |
| `messaging.redact` | `signalwire.api.messaging.redact` | `destructive` | Redact a message. |
| `messaging.retrieveWhatsappNumber` | `signalwire.api.messaging.retrieveWhatsappNumber` | `read` | Get a WhatsApp number. |
| `messaging.retrieveWhatsappTemplate` | `signalwire.api.messaging.retrieveWhatsappTemplate` | `read` | Get a message template. |
| `messaging.updateWhatsappTemplate` | `signalwire.api.messaging.updateWhatsappTemplate` | `destructive` | Update a message template. |
| `numberGroupMemberships.delete` | `signalwire.api.numberGroupMemberships.delete` | `destructive` | Delete number group membership. |
| `numberGroupMemberships.retrieve` | `signalwire.api.numberGroupMemberships.retrieve` | `read` | Get number group membership. |
| `numberGroups.create` | `signalwire.api.numberGroups.create` | `write` | Create number group. |
| `numberGroups.createMembership` | `signalwire.api.numberGroups.createMembership` | `destructive` | Create number group membership. |
| `numberGroups.delete` | `signalwire.api.numberGroups.delete` | `destructive` | Delete number group. |
| `numberGroups.list` | `signalwire.api.numberGroups.list` | `read` | List number groups. |
| `numberGroups.listMemberships` | `signalwire.api.numberGroups.listMemberships` | `read` | List number group memberships. |
| `numberGroups.retrieve` | `signalwire.api.numberGroups.retrieve` | `read` | Get number group. |
| `numberGroups.update` | `signalwire.api.numberGroups.update` | `write` | Update number group. |
| `numbers.lookup` | `signalwire.api.numbers.lookup` | `read` | Look up phone number. |
| `phoneNumbers.clearCallerIdName` | `signalwire.api.phoneNumbers.clearCallerIdName` | `destructive` | Clear caller ID name. |
| `phoneNumbers.list` | `signalwire.api.phoneNumbers.list` | `read` | List phone numbers. |
| `phoneNumbers.purchase` | `signalwire.api.phoneNumbers.purchase` | `destructive` | Purchase phone number. |
| `phoneNumbers.release` | `signalwire.api.phoneNumbers.release` | `destructive` | Release phone number. |
| `phoneNumbers.requestCallerIdName` | `signalwire.api.phoneNumbers.requestCallerIdName` | `destructive` | Request caller ID name. |
| `phoneNumbers.retrieve` | `signalwire.api.phoneNumbers.retrieve` | `read` | Get phone number. |
| `phoneNumbers.retrieveCallerIdName` | `signalwire.api.phoneNumbers.retrieveCallerIdName` | `read` | Get caller ID name. |
| `phoneNumbers.searchAvailable` | `signalwire.api.phoneNumbers.searchAvailable` | `read` | Search phone numbers. |
| `phoneNumbers.update` | `signalwire.api.phoneNumbers.update` | `destructive` | Update phone number. |
| `queues.create` | `signalwire.api.queues.create` | `write` | Create queue. |
| `queues.delete` | `signalwire.api.queues.delete` | `destructive` | Delete queue. |
| `queues.get` | `signalwire.api.queues.get` | `read` | Get queue. |
| `queues.list` | `signalwire.api.queues.list` | `read` | List queues. |
| `queues.listMembers` | `signalwire.api.queues.listMembers` | `read` | List queue members. |
| `queues.retrieveMember` | `signalwire.api.queues.retrieveMember` | `read` | Get queue member. |
| `queues.update` | `signalwire.api.queues.update` | `destructive` | Update queue. |
| `recordings.deleteCall` | `signalwire.api.recordings.deleteCall` | `destructive` | Delete recording. |
| `recordings.download` | `signalwire.api.recordings.download` | `read` | Download a WAV or MP3 call recording. Choose MP3 for long calls to stay within the 128 MiB limit. |
| `recordings.get` | `signalwire.api.recordings.get` | `read` | Get recording. |
| `recordings.list` | `signalwire.api.recordings.list` | `read` | List recordings. |
| `shortCodes.list` | `signalwire.api.shortCodes.list` | `read` | List short codes. |
| `shortCodes.retrieve` | `signalwire.api.shortCodes.retrieve` | `read` | Get short code. |
| `shortCodes.update` | `signalwire.api.shortCodes.update` | `destructive` | Update short code. |
| `verifiedCallerIds.create` | `signalwire.api.verifiedCallerIds.create` | `destructive` | Create verified caller ID. |
| `verifiedCallerIds.delete` | `signalwire.api.verifiedCallerIds.delete` | `destructive` | Delete verified caller ID. |
| `verifiedCallerIds.list` | `signalwire.api.verifiedCallerIds.list` | `read` | List verified caller IDs. |
| `verifiedCallerIds.redialVerificationCall` | `signalwire.api.verifiedCallerIds.redialVerificationCall` | `destructive` | Redial verification call. |
| `verifiedCallerIds.retrieve` | `signalwire.api.verifiedCallerIds.retrieve` | `read` | Get verified caller ID. |
| `verifiedCallerIds.update` | `signalwire.api.verifiedCallerIds.update` | `destructive` | Update verified caller ID. |
| `verifiedCallerIds.validateVerificationCode` | `signalwire.api.verifiedCallerIds.validateVerificationCode` | `destructive` | Validate verification code. |
| `video.createRoom` | `signalwire.api.video.createRoom` | `write` | Create room. Use video.createRoomWithLiveSettings to change live settings. |
| `video.createRoomWithLiveSettings` | `signalwire.api.video.createRoomWithLiveSettings` | `destructive` | Create room. Allows changes to enable_room_previews, join_from, join_until, record_on_start, remove_after_seconds_elapsed, remove_at. |
| `video.createVideoConference` | `signalwire.api.video.createVideoConference` | `write` | Create video conference. Use video.createVideoConferenceWithLiveSettings to change live settings. |
| `video.createVideoConferenceWithLiveSettings` | `signalwire.api.video.createVideoConferenceWithLiveSettings` | `destructive` | Create video conference. Allows changes to enable_room_previews, join_from, join_until, record_on_start. |
| `video.deleteRoom` | `signalwire.api.video.deleteRoom` | `destructive` | Delete room. |
| `video.deleteRoomRecording` | `signalwire.api.video.deleteRoomRecording` | `destructive` | Delete room recording. |
| `video.deleteVideoConference` | `signalwire.api.video.deleteVideoConference` | `destructive` | Delete video conference. |
| `video.downloadRoomRecording` | `signalwire.api.video.downloadRoomRecording` | `read` | Download a finished video from its temporary HTTPS address without sending credentials to storage. |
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
| `video.updateRoom` | `signalwire.api.video.updateRoom` | `write` | Update room. Use video.updateRoomWithLiveSettings to change live settings. |
| `video.updateRoomWithLiveSettings` | `signalwire.api.video.updateRoomWithLiveSettings` | `destructive` | Update room. Allows changes to enable_room_previews, join_from, join_until, record_on_start, remove_after_seconds_elapsed, remove_at. |
| `video.updateVideoConference` | `signalwire.api.video.updateVideoConference` | `write` | Update video conference. Use video.updateVideoConferenceWithLiveSettings to change live settings. |
| `video.updateVideoConferenceWithLiveSettings` | `signalwire.api.video.updateVideoConferenceWithLiveSettings` | `destructive` | Update video conference. Allows changes to enable_room_previews, join_from, join_until, record_on_start. |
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
