# @corsair-dev/livekit

Manage LiveKit rooms, media ingress and recording, SIP trunks, phone calls, dispatch rules and agent jobs.

## Install

```bash
pnpm add @corsair-dev/livekit
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agents.createDispatch` | `livekit.api.agents.createDispatch` | `destructive` | Create dispatch. |
| `agents.deleteDispatch` | `livekit.api.agents.deleteDispatch` | `destructive` | Delete dispatch. |
| `agents.listDispatch` | `livekit.api.agents.listDispatch` | `read` | List dispatch. |
| `egress.downloadRecording` | `livekit.api.egress.downloadRecording` | `read` | Download an egress recording from its public HTTPS storage location without forwarding LiveKit credentials. |
| `egress.list` | `livekit.api.egress.list` | `read` | List egress. |
| `egress.startEgress` | `livekit.api.egress.startEgress` | `destructive` | Start egress. |
| `egress.startParticipantEgress` | `livekit.api.egress.startParticipantEgress` | `destructive` | Start participant egress. |
| `egress.startRoomCompositeEgress` | `livekit.api.egress.startRoomCompositeEgress` | `destructive` | Start room composite egress. |
| `egress.startTrackCompositeEgress` | `livekit.api.egress.startTrackCompositeEgress` | `destructive` | Start track composite egress. |
| `egress.startTrackEgress` | `livekit.api.egress.startTrackEgress` | `destructive` | Start track egress. |
| `egress.startWebEgress` | `livekit.api.egress.startWebEgress` | `destructive` | Start web egress. |
| `egress.stopEgress` | `livekit.api.egress.stopEgress` | `destructive` | Stop egress. |
| `egress.updateLayout` | `livekit.api.egress.updateLayout` | `write` | Update layout. |
| `egress.updateStream` | `livekit.api.egress.updateStream` | `destructive` | Update stream. |
| `ingress.create` | `livekit.api.ingress.create` | `destructive` | Create ingress. |
| `ingress.delete` | `livekit.api.ingress.delete` | `destructive` | Delete ingress. |
| `ingress.list` | `livekit.api.ingress.list` | `read` | List ingress. |
| `ingress.update` | `livekit.api.ingress.update` | `destructive` | Update ingress. |
| `participants.forward` | `livekit.api.participants.forward` | `destructive` | Forward a participant to another room. |
| `participants.get` | `livekit.api.participants.get` | `read` | Get a participant by room and identity. |
| `participants.list` | `livekit.api.participants.list` | `read` | List participants. |
| `participants.move` | `livekit.api.participants.move` | `destructive` | Move a participant to another room. |
| `participants.remove` | `livekit.api.participants.remove` | `destructive` | Disconnect a participant. |
| `participants.update` | `livekit.api.participants.update` | `destructive` | Change a participant’s name, permissions or metadata. |
| `rooms.create` | `livekit.api.rooms.create` | `write` | Create a room with optional limits and metadata. Use rooms.createWithPreset to change live settings. |
| `rooms.createWithPreset` | `livekit.api.rooms.createWithPreset` | `destructive` | Create a room with optional limits and metadata. Allows changes to roomPreset. |
| `rooms.list` | `livekit.api.rooms.list` | `read` | List active rooms, optionally filtering by name. |
| `rooms.performRpc` | `livekit.api.rooms.performRpc` | `destructive` | Invoke a participant RPC method on a compatible server. |
| `rooms.remove` | `livekit.api.rooms.remove` | `destructive` | End a room and disconnect all participants. |
| `rooms.sendData` | `livekit.api.rooms.sendData` | `destructive` | Send a base64 data packet. Omitting destinations broadcasts it to the room. |
| `rooms.updateMetadata` | `livekit.api.rooms.updateMetadata` | `write` | Replace room metadata. |
| `sip.createDispatchRule` | `livekit.api.sip.createDispatchRule` | `destructive` | Create SIP dispatch rule. |
| `sip.createInboundTrunk` | `livekit.api.sip.createInboundTrunk` | `destructive` | Create SIP inbound trunk. |
| `sip.createOutboundTrunk` | `livekit.api.sip.createOutboundTrunk` | `destructive` | Create SIP outbound trunk. |
| `sip.createParticipant` | `livekit.api.sip.createParticipant` | `destructive` | Create SIP participant. |
| `sip.deleteDispatchRule` | `livekit.api.sip.deleteDispatchRule` | `destructive` | Delete SIP dispatch rule. |
| `sip.deleteTrunk` | `livekit.api.sip.deleteTrunk` | `destructive` | Delete SIP trunk. |
| `sip.getInboundTrunk` | `livekit.api.sip.getInboundTrunk` | `read` | Get SIP inbound trunk. |
| `sip.getOutboundTrunk` | `livekit.api.sip.getOutboundTrunk` | `read` | Get SIP outbound trunk. |
| `sip.listDispatchRule` | `livekit.api.sip.listDispatchRule` | `read` | List SIP dispatch rule. |
| `sip.listInboundTrunk` | `livekit.api.sip.listInboundTrunk` | `read` | List SIP inbound trunk. |
| `sip.listOutboundTrunk` | `livekit.api.sip.listOutboundTrunk` | `read` | List SIP outbound trunk. |
| `sip.transferParticipant` | `livekit.api.sip.transferParticipant` | `destructive` | Transfer SIP participant. |
| `sip.updateDispatchRule` | `livekit.api.sip.updateDispatchRule` | `destructive` | Update SIP dispatch rule. |
| `sip.updateInboundTrunk` | `livekit.api.sip.updateInboundTrunk` | `destructive` | Update SIP inbound trunk. |
| `sip.updateOutboundTrunk` | `livekit.api.sip.updateOutboundTrunk` | `destructive` | Update SIP outbound trunk. |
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
