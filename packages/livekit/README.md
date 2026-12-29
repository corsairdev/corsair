# @corsair-dev/livekit

Manage LiveKit rooms, media ingress and recording, SIP trunks, phone calls, dispatch rules and agent jobs.

## Install

```bash
pnpm add @corsair-dev/livekit
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agents.createDispatch` | `livekit.api.agents.createDispatch` | `destructive` | Start a named agent in a room. This can run a paid worker. |
| `agents.deleteDispatch` | `livekit.api.agents.deleteDispatch` | `destructive` | Stop an agent dispatch by room and dispatch ID. |
| `agents.listDispatch` | `livekit.api.agents.listDispatch` | `read` | Find the agents dispatched to a room or look up one dispatch ID. |
| `egress.downloadRecording` | `livekit.api.egress.downloadRecording` | `read` | Download an egress recording from its public HTTPS storage location without forwarding LiveKit credentials. |
| `egress.list` | `livekit.api.egress.list` | `read` | Find current or completed recordings and their storage locations by room or egress ID. |
| `egress.startEgress` | `livekit.api.egress.startEgress` | `destructive` | Start recording or streaming selected media to one or more outputs. Media processing can incur charges. |
| `egress.startParticipantEgress` | `livekit.api.egress.startParticipantEgress` | `destructive` | Start participant recording or streaming. Media processing can incur charges. |
| `egress.startRoomCompositeEgress` | `livekit.api.egress.startRoomCompositeEgress` | `destructive` | Start room composite recording or streaming. Media processing can incur charges. |
| `egress.startTrackCompositeEgress` | `livekit.api.egress.startTrackCompositeEgress` | `destructive` | Start track composite recording or streaming. Media processing can incur charges. |
| `egress.startTrackEgress` | `livekit.api.egress.startTrackEgress` | `destructive` | Start track recording or streaming. Media processing can incur charges. |
| `egress.startWebEgress` | `livekit.api.egress.startWebEgress` | `destructive` | Start web recording or streaming. Media processing can incur charges. |
| `egress.stopEgress` | `livekit.api.egress.stopEgress` | `destructive` | End a recording or stop streaming to all destinations. |
| `egress.updateLayout` | `livekit.api.egress.updateLayout` | `write` | Change the layout of a running room recording. |
| `egress.updateStream` | `livekit.api.egress.updateStream` | `destructive` | Add or remove destinations while a stream is running. |
| `ingress.create` | `livekit.api.ingress.create` | `destructive` | Publish RTMP, WHIP or URL media into a room. Save the stream key returned for a push input. |
| `ingress.delete` | `livekit.api.ingress.delete` | `destructive` | Remove an input and stop its media stream. |
| `ingress.list` | `livekit.api.ingress.list` | `read` | Find media inputs by room or ingress ID. Stream keys are available only at creation. |
| `ingress.update` | `livekit.api.ingress.update` | `destructive` | Change an input’s room, participant identity or transcoding settings. |
| `participants.forward` | `livekit.api.participants.forward` | `destructive` | Forward a participant to another room (LiveKit Cloud only). |
| `participants.get` | `livekit.api.participants.get` | `read` | Get a participant by room and identity. |
| `participants.list` | `livekit.api.participants.list` | `read` | List participants. |
| `participants.move` | `livekit.api.participants.move` | `destructive` | Move a participant to another room (LiveKit Cloud only). |
| `participants.remove` | `livekit.api.participants.remove` | `destructive` | Disconnect a participant. |
| `participants.update` | `livekit.api.participants.update` | `destructive` | Change a participant’s name, permissions or metadata. A permission object replaces every permission, including omitted fields. |
| `rooms.create` | `livekit.api.rooms.create` | `write` | Create a room with optional limits and metadata. Use rooms.createWithPreset to change live settings. |
| `rooms.createWithPreset` | `livekit.api.rooms.createWithPreset` | `destructive` | Create a room with optional limits and metadata. Allows changes to roomPreset. |
| `rooms.list` | `livekit.api.rooms.list` | `read` | List active rooms, optionally filtering by name. |
| `rooms.performRpc` | `livekit.api.rooms.performRpc` | `destructive` | Invoke a participant RPC method on a compatible server. |
| `rooms.remove` | `livekit.api.rooms.remove` | `destructive` | End a room and disconnect all participants. |
| `rooms.sendData` | `livekit.api.rooms.sendData` | `destructive` | Send a base64 data packet. Omitting destinations broadcasts it to the room. |
| `rooms.updateMetadata` | `livekit.api.rooms.updateMetadata` | `write` | Replace room metadata. |
| `sip.createDispatchRule` | `livekit.api.sip.createDispatchRule` | `destructive` | Choose which room should receive calls from an inbound trunk. |
| `sip.createInboundTrunk` | `livekit.api.sip.createInboundTrunk` | `destructive` | Configure phone numbers and authentication for incoming SIP calls. |
| `sip.createOutboundTrunk` | `livekit.api.sip.createOutboundTrunk` | `destructive` | Configure a SIP gateway and caller numbers for outbound calls. |
| `sip.createParticipant` | `livekit.api.sip.createParticipant` | `destructive` | Dial a SIP number into a room. Charges apply. With waitUntilAnswered the call may still be ringing after a timeout. Check participants.list before trying again. Set ringingTimeout and maxCallDuration as durations such as 30s. |
| `sip.deleteDispatchRule` | `livekit.api.sip.deleteDispatchRule` | `destructive` | Remove an incoming call routing rule by ID. |
| `sip.deleteTrunk` | `livekit.api.sip.deleteTrunk` | `destructive` | Remove a SIP gateway or inbound trunk by ID. |
| `sip.getInboundTrunk` | `livekit.api.sip.getInboundTrunk` | `read` | Read inbound SIP routing and allowed callers without the trunk password. |
| `sip.getOutboundTrunk` | `livekit.api.sip.getOutboundTrunk` | `read` | Read SIP gateway and caller settings without the trunk password. |
| `sip.listDispatchRule` | `livekit.api.sip.listDispatchRule` | `read` | List configured dispatch rules. Pass page.afterId to continue. |
| `sip.listInboundTrunk` | `livekit.api.sip.listInboundTrunk` | `read` | List configured inbound trunks. Pass page.afterId to continue. |
| `sip.listOutboundTrunk` | `livekit.api.sip.listOutboundTrunk` | `read` | List configured outbound trunks. Pass page.afterId to continue. |
| `sip.transferParticipant` | `livekit.api.sip.transferParticipant` | `destructive` | Transfer a connected SIP participant to a phone number or SIP address. |
| `sip.updateDispatchRule` | `livekit.api.sip.updateDispatchRule` | `destructive` | Change how incoming calls are assigned to rooms. A read omits the PIN. Use update for partial changes or supply the PIN again when replacing the rule. |
| `sip.updateInboundTrunk` | `livekit.api.sip.updateInboundTrunk` | `destructive` | Change SIP routing. Use update for partial edits. Replacing a trunk clears authPassword unless supplied again. |
| `sip.updateOutboundTrunk` | `livekit.api.sip.updateOutboundTrunk` | `destructive` | Change SIP routing. Use update for partial edits. Replacing a trunk clears authPassword unless supplied again. |
| `tracks.mute` | `livekit.api.tracks.mute` | `write` | Mute or unmute a published track. |
| `tracks.updateSubscriptions` | `livekit.api.tracks.updateSubscriptions` | `write` | Subscribe a participant to tracks or remove subscriptions. |

## Auth

Copy the project URL and key pair from LiveKit Cloud Settings, or configure a key pair on LiveKit Server 1.9 or later.

## Webhooks

Handles 15 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/livekit

## License

Apache-2.0
