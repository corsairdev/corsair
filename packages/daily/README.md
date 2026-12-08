# @corsair-dev/daily

Manage Daily video rooms, meetings, recordings, and webhooks (78 operations).

## Install

```bash
pnpm add @corsair-dev/daily
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `dialIn.updatePinlessCall` | `daily.api.dialIn.updatePinlessCall` | `destructive` | /dialin/pinlessCallUpdate. |
| `dialInConfigs.create` | `daily.api.dialInConfigs.create` | `write` | create new config through the Daily API. |
| `dialInConfigs.delete` | `daily.api.dialInConfigs.delete` | `destructive` | domain-dialin-config/:id. |
| `dialInConfigs.get` | `daily.api.dialInConfigs.get` | `read` | domain-dialin-config/:id. |
| `dialInConfigs.list` | `daily.api.dialInConfigs.list` | `read` | /domain-dialin-config. |
| `dialInConfigs.update` | `daily.api.dialInConfigs.update` | `write` | domain-dialin-config/:id. |
| `dialOut.sendDtmf` | `daily.api.dialOut.sendDtmf` | `destructive` | rooms/:name/dialOut/sendDTMF. |
| `dialOut.start` | `daily.api.dialOut.start` | `destructive` | rooms/:name/dialOut/start. |
| `dialOut.stop` | `daily.api.dialOut.stop` | `destructive` | rooms/:name/dialOut/stop. |
| `domain.get` | `daily.api.domain.get` | `read` | Get domain configuration. |
| `domain.update` | `daily.api.domain.update` | `destructive` | Set domain configuration. |
| `jobs.delete` | `daily.api.jobs.delete` | `destructive` | Delete a recording post-processing job. |
| `jobs.get` | `daily.api.jobs.get` | `read` | Retrieve a recording post-processing job. |
| `jobs.getAccessLink` | `daily.api.jobs.getAccessLink` | `read` | Get a post-processing output link. |
| `jobs.list` | `daily.api.jobs.list` | `read` | List recording post-processing jobs. |
| `jobs.submit` | `daily.api.jobs.submit` | `destructive` | Submit a recording post-processing job. |
| `liveStreams.addDestinations` | `daily.api.liveStreams.addDestinations` | `destructive` | rooms/:name/live-streaming/add-endpoints. |
| `liveStreams.removeDestinations` | `daily.api.liveStreams.removeDestinations` | `destructive` | rooms/:name/live-streaming/remove-endpoints. |
| `liveStreams.start` | `daily.api.liveStreams.start` | `destructive` | rooms/:name/live-streaming/start. |
| `liveStreams.stop` | `daily.api.liveStreams.stop` | `destructive` | rooms/:name/live-streaming/stop. |
| `liveStreams.update` | `daily.api.liveStreams.update` | `destructive` | rooms/:name/live-streaming/update. |
| `logs.list` | `daily.api.logs.list` | `read` | /logs through the Daily API. |
| `logs.listApiRequests` | `daily.api.logs.listApiRequests` | `read` | /logs/api through the Daily API. |
| `meetings.get` | `daily.api.meetings.get` | `read` | /meetings/:meeting through the Daily API. |
| `meetings.list` | `daily.api.meetings.list` | `read` | /meetings through the Daily API. |
| `meetings.listParticipants` | `daily.api.meetings.listParticipants` | `read` | /meetings/:meeting/participants. |
| `meetingTokens.create` | `daily.api.meetingTokens.create` | `destructive` | meeting-tokens through the Daily API. |
| `meetingTokens.get` | `daily.api.meetingTokens.get` | `read` | meeting-tokens/:meeting_token. |
| `participants.eject` | `daily.api.participants.eject` | `destructive` | rooms/:name/eject through the Daily API. |
| `participants.list` | `daily.api.participants.list` | `read` | rooms/:name/presence. |
| `participants.updatePermissions` | `daily.api.participants.updatePermissions` | `destructive` | rooms/:name/update-permissions. |
| `phoneNumbers.buy` | `daily.api.phoneNumbers.buy` | `destructive` | /buy-phone-number through the Daily API. |
| `phoneNumbers.list` | `daily.api.phoneNumbers.list` | `read` | /purchased-phone-numbers. |
| `phoneNumbers.listAvailable` | `daily.api.phoneNumbers.listAvailable` | `read` | /list-available-numbers. |
| `phoneNumbers.release` | `daily.api.phoneNumbers.release` | `destructive` | release-phone-number/:id. |
| `presence.list` | `daily.api.presence.list` | `read` | /presence through the Daily API. |
| `recordings.delete` | `daily.api.recordings.delete` | `destructive` | recordings/:id through the Daily API. |
| `recordings.get` | `daily.api.recordings.get` | `read` | recordings/:id through the Daily API. |
| `recordings.getAccessLink` | `daily.api.recordings.getAccessLink` | `read` | recordings/:id/access-link. |
| `recordings.list` | `daily.api.recordings.list` | `read` | /recordings through the Daily API. |
| `recordings.start` | `daily.api.recordings.start` | `destructive` | rooms/:name/recordings/start. |
| `recordings.stop` | `daily.api.recordings.stop` | `destructive` | rooms/:name/recordings/stop. |
| `recordings.testOciBucket` | `daily.api.recordings.testOciBucket` | `write` | /recordings/test-oci-bucket. |
| `recordings.update` | `daily.api.recordings.update` | `destructive` | rooms/:name/recordings/update. |
| `rooms.create` | `daily.api.rooms.create` | `write` | /rooms through the Daily API. |
| `rooms.createMany` | `daily.api.rooms.createMany` | `write` | /batch/rooms through the Daily API. |
| `rooms.delete` | `daily.api.rooms.delete` | `destructive` | rooms/:name through the Daily API. |
| `rooms.deleteMany` | `daily.api.rooms.deleteMany` | `destructive` | /batch/rooms through the Daily API. |
| `rooms.get` | `daily.api.rooms.get` | `read` | rooms/:name through the Daily API. |
| `rooms.list` | `daily.api.rooms.list` | `read` | /rooms through the Daily API. |
| `rooms.sendMessage` | `daily.api.rooms.sendMessage` | `destructive` | rooms/:name/send-app-message. |
| `rooms.update` | `daily.api.rooms.update` | `write` | rooms/:name through the Daily API. |
| `sessions.getData` | `daily.api.sessions.getData` | `read` | rooms/:name/get-session-data. |
| `sessions.setData` | `daily.api.sessions.setData` | `write` | rooms/:name/set-session-data. |
| `sipCalls.refer` | `daily.api.sipCalls.refer` | `destructive` | rooms/:name/sipRefer. |
| `sipCalls.transfer` | `daily.api.sipCalls.transfer` | `destructive` | rooms/:name/sipCallTransfer. |
| `sipClients.create` | `daily.api.sipClients.create` | `write` | /sip-clients through the Daily API. |
| `sipClients.delete` | `daily.api.sipClients.delete` | `destructive` | /sip-clients/{username}. |
| `sipClients.get` | `daily.api.sipClients.get` | `read` | /sip-clients/{username}. |
| `sipClients.list` | `daily.api.sipClients.list` | `read` | /sip-clients through the Daily API. |
| `sipClients.rotate` | `daily.api.sipClients.rotate` | `destructive` | /sip-clients/{username}/rotate. |
| `sipTrunks.create` | `daily.api.sipTrunks.create` | `destructive` | /sip-trunk through the Daily API. |
| `sipTrunks.delete` | `daily.api.sipTrunks.delete` | `destructive` | /sip-trunk/{id} through the Daily API. |
| `sipTrunks.get` | `daily.api.sipTrunks.get` | `read` | /sip-trunk/{id} through the Daily API. |
| `sipTrunks.list` | `daily.api.sipTrunks.list` | `read` | /sip-trunk through the Daily API. |
| `sipTrunks.update` | `daily.api.sipTrunks.update` | `write` | /sip-trunk/{id} through the Daily API. |
| `transcripts.delete` | `daily.api.transcripts.delete` | `destructive` | transcript/:id through the Daily API. |
| `transcripts.get` | `daily.api.transcripts.get` | `read` | transcript/:transcriptId. |
| `transcripts.getAccessLink` | `daily.api.transcripts.getAccessLink` | `read` | transcript/:id/access-link. |
| `transcripts.list` | `daily.api.transcripts.list` | `read` | /transcript through the Daily API. |
| `transcripts.start` | `daily.api.transcripts.start` | `destructive` | rooms/:name/transcription/start. |
| `transcripts.stop` | `daily.api.transcripts.stop` | `destructive` | rooms/:name/transcription/stop. |
| `transcripts.update` | `daily.api.transcripts.update` | `destructive` | rooms/:name/transcription/update. |
| `webhooks.create` | `daily.api.webhooks.create` | `destructive` | /webhooks through the Daily API. |
| `webhooks.delete` | `daily.api.webhooks.delete` | `destructive` | webhooks/:id through the Daily API. |
| `webhooks.get` | `daily.api.webhooks.get` | `destructive` | webhooks/:id through the Daily API. |
| `webhooks.list` | `daily.api.webhooks.list` | `destructive` | /webhooks through the Daily API. |
| `webhooks.update` | `daily.api.webhooks.update` | `destructive` | webhooks/:id through the Daily API. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 34 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/daily

## License

Apache-2.0
