# @corsair-dev/livekit

Manage LiveKit rooms, participants, subscriptions and data packets. Verify signed room, track, recording, ingress and agent events.

## Install

```bash
pnpm add @corsair-dev/livekit
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `participants.forward` | `livekit.api.participants.forward` | `destructive` | Forward a participant to another room. |
| `participants.get` | `livekit.api.participants.get` | `read` | Get a participant by room and identity. |
| `participants.list` | `livekit.api.participants.list` | `read` | List participants. |
| `participants.move` | `livekit.api.participants.move` | `destructive` | Move a participant to another room. |
| `participants.remove` | `livekit.api.participants.remove` | `destructive` | Disconnect a participant. |
| `participants.update` | `livekit.api.participants.update` | `destructive` | Change a participant’s name, permissions or metadata. |
| `rooms.create` | `livekit.api.rooms.create` | `destructive` | Create a room with optional limits and metadata. |
| `rooms.list` | `livekit.api.rooms.list` | `read` | List active rooms, optionally filtering by name. |
| `rooms.remove` | `livekit.api.rooms.remove` | `destructive` | End a room and disconnect all participants. |
| `rooms.sendData` | `livekit.api.rooms.sendData` | `destructive` | Send a base64 data packet. Omitting destinations broadcasts it to the room. |
| `rooms.updateMetadata` | `livekit.api.rooms.updateMetadata` | `write` | Replace room metadata. |
| `tracks.mute` | `livekit.api.tracks.mute` | `destructive` | Mute or unmute a published track. |
| `tracks.updateSubscriptions` | `livekit.api.tracks.updateSubscriptions` | `write` | Subscribe a participant to tracks or remove subscriptions. |

## Auth

Copy the project URL and key pair from LiveKit Cloud Settings, or configure a key pair on LiveKit Server 1.9 or later.

## Webhooks

Handles 15 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/livekit

## License

Apache-2.0
