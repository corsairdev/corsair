# @corsair-dev/grain

Manage Grain recordings, clips, playlists, uploads, and hooks (42 operations).

## Install

```bash
pnpm add @corsair-dev/grain
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `clips.create` | `grain.api.clips.create` | `write` | Create Clip through the Grain API. |
| `clips.delete` | `grain.api.clips.delete` | `destructive` | Delete Clip through the Grain API. |
| `clips.update` | `grain.api.clips.update` | `write` | Update Clip through the Grain API. |
| `hooks.create` | `grain.api.hooks.create` | `destructive` | Creates a hook to be notified of a hook_type event. |
| `hooks.delete` | `grain.api.hooks.delete` | `destructive` | Delete Hook through the Grain API. |
| `hooks.list` | `grain.api.hooks.list` | `read` | List Hooks through the Grain API. |
| `meetingTypes.list` | `grain.api.meetingTypes.list` | `read` | List Meeting Types through the Grain API. |
| `playlistRecordings.add` | `grain.api.playlistRecordings.add` | `destructive` | Adding a recording to a public or workspace playlist widens the recording's link access to match the playlist.With a workspace scope token, the recording must be one the playlist's owner can access. |
| `playlistRecordings.list` | `grain.api.playlistRecordings.list` | `read` | List Playlist Recordings through the Grain API. |
| `playlistRecordings.remove` | `grain.api.playlistRecordings.remove` | `destructive` | Remove a Recording from a Playlist through the Grain API. |
| `playlists.create` | `grain.api.playlists.create` | `destructive` | Create Playlist through the Grain API. |
| `playlists.delete` | `grain.api.playlists.delete` | `destructive` | Delete Playlist through the Grain API. |
| `playlists.get` | `grain.api.playlists.get` | `read` | Get Playlist through the Grain API. |
| `playlists.list` | `grain.api.playlists.list` | `read` | With a workspace scope token, lists every playlist in the workspace. |
| `playlists.update` | `grain.api.playlists.update` | `destructive` | Changing a playlist's share_state to public or workspace also widens the link access of its recordings to match. |
| `playlistShares.addTeam` | `grain.api.playlistShares.addTeam` | `destructive` | Share Playlist to a Team through the Grain API. |
| `playlistShares.addUser` | `grain.api.playlistShares.addUser` | `destructive` | Share Playlist to a User through the Grain API. |
| `playlistShares.removeTeam` | `grain.api.playlistShares.removeTeam` | `destructive` | Unshare Playlist from a Team through the Grain API. |
| `playlistShares.removeUser` | `grain.api.playlistShares.removeUser` | `destructive` | The playlist owner cannot be removed. |
| `recordings.download` | `grain.api.recordings.download` | `read` | Download Recording through the Grain API. |
| `recordings.get` | `grain.api.recordings.get` | `read` | Get Recording through the Grain API. |
| `recordings.list` | `grain.api.recordings.list` | `read` | List Recordings through the Grain API. |
| `recordings.update` | `grain.api.recordings.update` | `write` | Update Recording through the Grain API. |
| `recordingShares.addTeam` | `grain.api.recordingShares.addTeam` | `destructive` | Share Recording to a Team through the Grain API. |
| `recordingShares.addUser` | `grain.api.recordingShares.addUser` | `destructive` | Share Recording to a User through the Grain API. |
| `recordingShares.removeTeam` | `grain.api.recordingShares.removeTeam` | `destructive` | Unshare Recording from a Team through the Grain API. |
| `recordingShares.removeUser` | `grain.api.recordingShares.removeUser` | `destructive` | Unshare Recording from a User through the Grain API. |
| `recordingTags.add` | `grain.api.recordingTags.add` | `write` | Add a Tag to a Recording through the Grain API. |
| `recordingTags.remove` | `grain.api.recordingTags.remove` | `destructive` | Remove a Tag from a Recording through the Grain API. |
| `stories.list` | `grain.api.stories.list` | `read` | List Stories through the Grain API. |
| `teams.list` | `grain.api.teams.list` | `read` | List Teams through the Grain API. |
| `token.getInfo` | `grain.api.token.getInfo` | `read` | Token Info through the Grain API. |
| `transcripts.get` | `grain.api.transcripts.get` | `read` | Get Recording Transcript (json) through the Grain API. |
| `transcripts.getSrt` | `grain.api.transcripts.getSrt` | `read` | Get Recording Transcript (text formats) as SRT through the Grain API. |
| `transcripts.getText` | `grain.api.transcripts.getText` | `read` | Get Recording Transcript (text formats) as TXT through the Grain API. |
| `transcripts.getVtt` | `grain.api.transcripts.getVtt` | `read` | Get Recording Transcript (text formats) as VTT through the Grain API. |
| `uploads.create` | `grain.api.uploads.create` | `destructive` | Creates an upload for the given media_type, which becomes a recording. |
| `uploads.get` | `grain.api.uploads.get` | `read` | Get Upload through the Grain API. |
| `uploads.list` | `grain.api.uploads.list` | `read` | List Uploads through the Grain API. |
| `uploads.promote` | `grain.api.uploads.promote` | `destructive` | Manually starts promoting a staged upload that was created with auto_promote: false. |
| `uploads.update` | `grain.api.uploads.update` | `destructive` | Updates the attributes of an upload whose status is awaiting or staged with auto_promote: false. |
| `users.list` | `grain.api.users.list` | `read` | List Users through the Grain API. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/grain

## License

Apache-2.0
