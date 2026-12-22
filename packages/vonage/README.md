# @corsair-dev/vonage

Send Vonage messages, manage calls, conversations, verification workflows, video, reports, numbers, applications and subaccounts.

## Install

```bash
pnpm add @corsair-dev/vonage
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.balance` | `vonage.api.account.balance` | `read` | Read the current balance and auto-reload setting. |
| `account.update` | `vonage.api.account.update` | `destructive` | Replace the inbound and receipt callback URLs. An empty string removes one. |
| `applications.create` | `vonage.api.applications.create` | `destructive` | Create an application. |
| `applications.createUser` | `vonage.api.applications.createUser` | `destructive` | Create a user. |
| `applications.delete` | `vonage.api.applications.delete` | `destructive` | Delete an application. |
| `applications.deleteUser` | `vonage.api.applications.deleteUser` | `destructive` | Delete a user. |
| `applications.get` | `vonage.api.applications.get` | `read` | Get an application. |
| `applications.getUser` | `vonage.api.applications.getUser` | `read` | Retrieve a user. |
| `applications.getUsers` | `vonage.api.applications.getUsers` | `read` | List users. |
| `applications.list` | `vonage.api.applications.list` | `read` | List available applications. |
| `applications.update` | `vonage.api.applications.update` | `destructive` | Update an application. |
| `applications.updateUser` | `vonage.api.applications.updateUser` | `destructive` | Update a user. |
| `conversations.create` | `vonage.api.conversations.create` | `write` | Create a conversation. |
| `conversations.createEvent` | `vonage.api.conversations.createEvent` | `destructive` | Create an event. |
| `conversations.createMember` | `vonage.api.conversations.createMember` | `destructive` | Create a member. |
| `conversations.delete` | `vonage.api.conversations.delete` | `destructive` | Delete a conversation. |
| `conversations.deleteEvent` | `vonage.api.conversations.deleteEvent` | `destructive` | Delete an event. |
| `conversations.getCurrentUser` | `vonage.api.conversations.getCurrentUser` | `read` | Retrieve your member. |
| `conversations.getEvent` | `vonage.api.conversations.getEvent` | `read` | Retrieve an event. |
| `conversations.getEvents` | `vonage.api.conversations.getEvents` | `read` | List events. |
| `conversations.getMember` | `vonage.api.conversations.getMember` | `read` | Retrieve a member. |
| `conversations.getMembers` | `vonage.api.conversations.getMembers` | `read` | List members. |
| `conversations.getUsers` | `vonage.api.conversations.getUsers` | `read` | List a user's conversations. |
| `conversations.list` | `vonage.api.conversations.list` | `read` | List conversations. |
| `conversations.pushNcco` | `vonage.api.conversations.pushNcco` | `destructive` | Replace the NCCO of a conversation. |
| `conversations.record` | `vonage.api.conversations.record` | `destructive` | Start or stop recording a conversation. |
| `conversations.replace` | `vonage.api.conversations.replace` | `destructive` | Update a conversation. |
| `conversations.retrieve` | `vonage.api.conversations.retrieve` | `read` | Retrieve a conversation. |
| `conversations.startStream` | `vonage.api.conversations.startStream` | `destructive` | Stream audio into a conversation. |
| `conversations.startTalk` | `vonage.api.conversations.startTalk` | `destructive` | Play text-to-speech into a conversation. |
| `conversations.stopStream` | `vonage.api.conversations.stopStream` | `destructive` | Stop streaming audio into a conversation. |
| `conversations.stopTalk` | `vonage.api.conversations.stopTalk` | `destructive` | Stop text-to-speech in a conversation. |
| `conversations.updateMember` | `vonage.api.conversations.updateMember` | `destructive` | Update a member. |
| `insight.getAdvanced` | `vonage.api.insight.getAdvanced` | `read` | Advanced Number Insight (sync). |
| `insight.getBasic` | `vonage.api.insight.getBasic` | `read` | Basic Number Insight. |
| `insight.getStandard` | `vonage.api.insight.getStandard` | `read` | Standard Number Insight. |
| `insight.requestAdvancedLookup` | `vonage.api.insight.requestAdvancedLookup` | `destructive` | Advanced Number Insight (async). |
| `media.delete` | `vonage.api.media.delete` | `destructive` | Delete a media item. |
| `media.download` | `vonage.api.media.download` | `read` | Download a media resource up to 128 MiB as a file. |
| `media.listAndSearchMediaItems` | `vonage.api.media.listAndSearchMediaItems` | `read` | List media items. |
| `media.retrieve` | `vonage.api.media.retrieve` | `read` | Retrieve a media item's metadata. |
| `media.update` | `vonage.api.media.update` | `destructive` | Replace all modifiable metadata on a media item. Omitted fields including privacy and expiry reset to their defaults. |
| `messages.send` | `vonage.api.messages.send` | `destructive` | Send content over SMS, MMS, WhatsApp, Messenger, Viber, RCS or another enabled channel. Send charges apply. |
| `messages.update` | `vonage.api.messages.update` | `destructive` | Update a message for the given channel. |
| `numbers.buy` | `vonage.api.numbers.buy` | `destructive` | Rent a number. Recurring charges apply. |
| `numbers.cancel` | `vonage.api.numbers.cancel` | `destructive` | Release a rented number. |
| `numbers.list` | `vonage.api.numbers.list` | `read` | List numbers owned by the account. |
| `numbers.search` | `vonage.api.numbers.search` | `read` | Find available numbers by country, type or pattern. |
| `numbers.update` | `vonage.api.numbers.update` | `destructive` | Change inbound routing for a number. |
| `reports.abortJob` | `vonage.api.reports.abortJob` | `destructive` | Cancel the execution of a report. |
| `reports.createJob` | `vonage.api.reports.createJob` | `destructive` | Create an asynchronous report. |
| `reports.createSyncReport` | `vonage.api.reports.createSyncReport` | `read` | Load records synchronously. |
| `reports.downloadReport` | `vonage.api.reports.downloadReport` | `read` | Get report data. |
| `reports.getJob` | `vonage.api.reports.getJob` | `read` | Get status of report. |
| `sip.createDomain` | `vonage.api.sip.createDomain` | `destructive` | Create a domain. |
| `sip.createDomainEndpoint` | `vonage.api.sip.createDomainEndpoint` | `destructive` | Add an endpoint to a domain. |
| `sip.createDomainUser` | `vonage.api.sip.createDomainUser` | `destructive` | Create a domain user. |
| `sip.deleteDomain` | `vonage.api.sip.deleteDomain` | `destructive` | Delete a domain. |
| `sip.deleteDomainEndpoint` | `vonage.api.sip.deleteDomainEndpoint` | `destructive` | Delete a domain endpoint. |
| `sip.deleteDomainUser` | `vonage.api.sip.deleteDomainUser` | `destructive` | Delete a domain user. |
| `sip.getDomain` | `vonage.api.sip.getDomain` | `read` | Get a domain. |
| `sip.getDomainEndpoint` | `vonage.api.sip.getDomainEndpoint` | `read` | Get a domain endpoint. |
| `sip.getDomainUser` | `vonage.api.sip.getDomainUser` | `read` | Get a domain user. |
| `sip.listDomainEndpoints` | `vonage.api.sip.listDomainEndpoints` | `read` | List a domain's endpoints. |
| `sip.listDomains` | `vonage.api.sip.listDomains` | `read` | List your domains. |
| `sip.listDomainUsers` | `vonage.api.sip.listDomainUsers` | `read` | List a domain's users. |
| `sip.updateDomain` | `vonage.api.sip.updateDomain` | `destructive` | Replace a domain's settings. |
| `sip.updateDomainEndpoint` | `vonage.api.sip.updateDomainEndpoint` | `destructive` | Replace a domain endpoint. |
| `sip.updateDomainUser` | `vonage.api.sip.updateDomainUser` | `destructive` | Change a domain user's secret. |
| `sms.send` | `vonage.api.sms.send` | `destructive` | Send a text or Unicode SMS. Inspect the status of every part. |
| `subaccounts.createSubAccount` | `vonage.api.subaccounts.createSubAccount` | `destructive` | Create subaccount. |
| `subaccounts.list` | `vonage.api.subaccounts.list` | `read` | Retrieve list of subaccounts. |
| `subaccounts.modifySubaccount` | `vonage.api.subaccounts.modifySubaccount` | `destructive` | Modify a subaccount. |
| `subaccounts.modifySubaccountVoiceCpsLimit` | `vonage.api.subaccounts.modifySubaccountVoiceCpsLimit` | `destructive` | Set a subaccount's voice CPS limit. |
| `subaccounts.retrieveBalanceTransfers` | `vonage.api.subaccounts.retrieveBalanceTransfers` | `read` | Retrieve list of balance transfers. |
| `subaccounts.retrieveCreditTransfers` | `vonage.api.subaccounts.retrieveCreditTransfers` | `read` | Retrieve list of credit transfers. |
| `subaccounts.retrieveSubaccount` | `vonage.api.subaccounts.retrieveSubaccount` | `read` | Retrieve a subaccount. |
| `subaccounts.retrieveSubaccountVoiceCpsLimit` | `vonage.api.subaccounts.retrieveSubaccountVoiceCpsLimit` | `read` | Retrieve a subaccount's voice CPS limit. |
| `subaccounts.transferBalance` | `vonage.api.subaccounts.transferBalance` | `destructive` | Transfer balance. |
| `subaccounts.transferCredit` | `vonage.api.subaccounts.transferCredit` | `destructive` | Transfer credit. |
| `subaccounts.transferNumber` | `vonage.api.subaccounts.transferNumber` | `destructive` | Transfer number. |
| `verify.addTemplateFragmentToTemplate` | `vonage.api.verify.addTemplateFragmentToTemplate` | `write` | Create a template fragment. |
| `verify.cancelRequest` | `vonage.api.verify.cancelRequest` | `destructive` | Cancel a verification. |
| `verify.checkCode` | `vonage.api.verify.checkCode` | `destructive` | Check the code supplied by the recipient. A failed attempt counts toward the limit. |
| `verify.createTemplate` | `vonage.api.verify.createTemplate` | `write` | Create a new template. |
| `verify.deleteTemplate` | `vonage.api.verify.deleteTemplate` | `destructive` | Delete a template. |
| `verify.deleteTemplateFragment` | `vonage.api.verify.deleteTemplateFragment` | `destructive` | Delete a template fragment. |
| `verify.getTemplate` | `vonage.api.verify.getTemplate` | `read` | Get a template. |
| `verify.getTemplateFragment` | `vonage.api.verify.getTemplateFragment` | `read` | Get a template fragment. |
| `verify.listTemplateFragments` | `vonage.api.verify.listTemplateFragments` | `read` | List template fragments. |
| `verify.listTemplates` | `vonage.api.verify.listTemplates` | `read` | List all templates. |
| `verify.newRequest` | `vonage.api.verify.newRequest` | `destructive` | Request a verification be sent to a user. |
| `verify.nextWorkflow` | `vonage.api.verify.nextWorkflow` | `destructive` | Next workflow. |
| `verify.updateTemplate` | `vonage.api.verify.updateTemplate` | `write` | Update a template. |
| `verify.updateTemplateFragment` | `vonage.api.verify.updateTemplateFragment` | `write` | Update a template fragment. |
| `video.connect` | `vonage.api.video.connect` | `destructive` | Start an audio connector connection. |
| `video.createSession` | `vonage.api.video.createSession` | `destructive` | Create a video session. Automatic archiving can incur charges. Client tokens must come from your application. |
| `video.deleteArchive` | `vonage.api.video.deleteArchive` | `destructive` | Delete an archive. |
| `video.deleteRender` | `vonage.api.video.deleteRender` | `destructive` | Stop an Experience Composer. |
| `video.dial` | `vonage.api.video.dial` | `destructive` | Initiate an outbound SIP call. |
| `video.disconnect` | `vonage.api.video.disconnect` | `destructive` | Force a connection to disconnect. |
| `video.downloadArchive` | `vonage.api.video.downloadArchive` | `read` | Download a finished video from its temporary HTTPS address without sending credentials to storage. |
| `video.getArchive` | `vonage.api.video.getArchive` | `read` | Return archive information for specific archive. |
| `video.getBroadcast` | `vonage.api.video.getBroadcast` | `read` | Get Information about Broadcast. |
| `video.getRender` | `vonage.api.video.getRender` | `read` | Get an Experience Composer Session. |
| `video.getStream` | `vonage.api.video.getStream` | `read` | Get layout information about a stream. |
| `video.listArchives` | `vonage.api.video.listArchives` | `read` | List all archives in an application. |
| `video.listBroadcasts` | `vonage.api.video.listBroadcasts` | `read` | List Live Streaming Broadcasts. |
| `video.listConnections` | `vonage.api.video.listConnections` | `read` | List all connections in a session. |
| `video.listRenders` | `vonage.api.video.listRenders` | `read` | List all experience composers in an application. |
| `video.listStreams` | `vonage.api.video.listStreams` | `read` | Get information about all connected stream layouts. |
| `video.migrateSession` | `vonage.api.video.migrateSession` | `destructive` | Migrate a session to a new server. |
| `video.muteParticipants` | `vonage.api.video.muteParticipants` | `write` | Mute multiple participants in a session. |
| `video.muteStream` | `vonage.api.video.muteStream` | `write` | Mute a specific stream. |
| `video.playConnectionDtmf` | `vonage.api.video.playConnectionDtmf` | `destructive` | Play DMTF tones into a specific connection. |
| `video.playDtmf` | `vonage.api.video.playDtmf` | `destructive` | Play DTMF tones into a SIP call. |
| `video.sendConnectionSignal` | `vonage.api.video.sendConnectionSignal` | `destructive` | Send signal to a specific participant. |
| `video.sendSignal` | `vonage.api.video.sendSignal` | `destructive` | Send a signal to all participants. |
| `video.startArchive` | `vonage.api.video.startArchive` | `destructive` | Create a new archive. |
| `video.startBroadcast` | `vonage.api.video.startBroadcast` | `destructive` | Start a Live Streaming Broadcast. |
| `video.startCaptions` | `vonage.api.video.startCaptions` | `destructive` | Start Live Captions for a Vonage Video stream. |
| `video.startRender` | `vonage.api.video.startRender` | `destructive` | Start an Experience Composer Session. |
| `video.stopArchive` | `vonage.api.video.stopArchive` | `destructive` | Stop an archive. |
| `video.stopBroadcast` | `vonage.api.video.stopBroadcast` | `destructive` | Stop Broadcast. |
| `video.stopCaptions` | `vonage.api.video.stopCaptions` | `destructive` | Stop live captions for a session. |
| `video.updateArchiveLayout` | `vonage.api.video.updateArchiveLayout` | `destructive` | Change the layout of an archive. |
| `video.updateArchiveStreams` | `vonage.api.video.updateArchiveStreams` | `destructive` | Add or remove a stream from an archive. |
| `video.updateBroadcastLayout` | `vonage.api.video.updateBroadcastLayout` | `destructive` | Dynamically change layout of a broadcast. |
| `video.updateBroadcastStreams` | `vonage.api.video.updateBroadcastStreams` | `destructive` | Selecting streams to be included in a live streaming broadcast. |
| `video.updateStreams` | `vonage.api.video.updateStreams` | `destructive` | Change the layout of a stream. |
| `voice.createCall` | `vonage.api.voice.createCall` | `destructive` | Create an outbound call. |
| `voice.createNumberAssociation` | `vonage.api.voice.createNumberAssociation` | `destructive` | Link a number to an integration. |
| `voice.deleteNumberAssociation` | `vonage.api.voice.deleteNumberAssociation` | `destructive` | Remove a number association. |
| `voice.downloadRecording` | `vonage.api.voice.downloadRecording` | `read` | Download an audio recording using an application JWT. |
| `voice.getCall` | `vonage.api.voice.getCall` | `read` | Get a call. |
| `voice.listCalls` | `vonage.api.voice.listCalls` | `read` | List calls. |
| `voice.listProviders` | `vonage.api.voice.listProviders` | `read` | List branded calling providers. |
| `voice.sendDtmf` | `vonage.api.voice.sendDtmf` | `destructive` | Send DTMF tones into a call. |
| `voice.startStream` | `vonage.api.voice.startStream` | `destructive` | Stream an audio file into a call. |
| `voice.startTalk` | `vonage.api.voice.startTalk` | `destructive` | Play text-to-speech into a call. |
| `voice.stopStream` | `vonage.api.voice.stopStream` | `destructive` | Stop streaming audio into a call. |
| `voice.stopTalk` | `vonage.api.voice.stopTalk` | `destructive` | Stop text-to-speech in a call. |
| `voice.subscribeDtmf` | `vonage.api.voice.subscribeDtmf` | `destructive` | Start asynchronous DTMF collection on a call. |
| `voice.unsubscribeDtmf` | `vonage.api.voice.unsubscribeDtmf` | `destructive` | Stop asynchronous DTMF collection on a call. |
| `voice.updateCall` | `vonage.api.voice.updateCall` | `destructive` | Modify a live call. |

## Auth

Copy the API key and secret from the Vonage dashboard.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/vonage

## License

Apache-2.0
