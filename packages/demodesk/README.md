# @corsair-dev/demodesk

Read Demodesk recordings and manage meeting and coaching settings.

## Install

```bash
pnpm add @corsair-dev/demodesk
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `clips.create` | `demodesk.api.clips.create` | `write` | Saves a passage of a recording as a clip, created by the owner of the API key. |
| `clips.delete` | `demodesk.api.clips.delete` | `destructive` | Permanently deletes a clip and its video. The recording is not changed. |
| `clips.download` | `demodesk.api.clips.download` | `read` | Download media as a file. The file must be ready and fit within the 25 MiB download limit. |
| `clips.get` | `demodesk.api.clips.get` | `read` | Returns one clip of a recording the owner of the API key can view. |
| `clips.getShareLink` | `demodesk.api.clips.getShareLink` | `destructive` | Get the public link for a clip with external access after its render is ready. |
| `clips.list` | `demodesk.api.clips.list` | `read` | Returns the clips of a recording, sorted by start time. A recording has at most 100 clips, so the list is never paginated. |
| `clips.render` | `demodesk.api.clips.render` | `destructive` | Request a video render. Poll clips.get for renderStatus. Call clips.download only when it is ready. A failed render has no file to download. |
| `clips.share` | `demodesk.api.clips.share` | `destructive` | Shares the clip outside the company: `externalAccess` becomes `true`, and the clip's video is rendered like with `POST /recording_clips/{clipId}/render`. `shareUrl` is `null` until `renderStatus` is `ready`. Poll clips.get for the status and use clips.getShareLink once ready. The recording itself stays private. |
| `clips.stopSharing` | `demodesk.api.clips.stopSharing` | `destructive` | Stops sharing the clip outside the company: `externalAccess` becomes `false` and `shareUrl` `null`, and the clip's public link stops working. The clip's video is kept. |
| `clips.update` | `demodesk.api.clips.update` | `write` | Changes a clip. Only the fields in the body are changed, and an empty body changes nothing. A changed range snaps to whole transcript sentences and takes new lines from the transcript. It also removes the clip's video. Call clips.render, poll clips.get until renderStatus is ready, and then call clips.download. |
| `companySettings.get` | `demodesk.api.companySettings.get` | `read` | Returns the settings of the company of the API key owner, as in *Settings > Company* in the web app. Every member of the company can read them. Only company admins can change them. |
| `companySettings.update` | `demodesk.api.companySettings.update` | `destructive` | Changes the settings of the company of the API key owner. Only company admins can change them; other users get `403`. Only the fields in the body are changed, and an empty body changes nothing. `null` is never a valid value: omit a field instead of sending `null`. All changes of one request are saved together or not at all. |
| `feedback.create` | `demodesk.api.feedback.create` | `destructive` | Records feedback about Demodesk from the owner of the API key. Any user can send feedback. |
| `groups.addMember` | `demodesk.api.groups.addMember` | `destructive` | Adds a user to a restricted group of the company. The request has no body. |
| `groups.create` | `demodesk.api.groups.create` | `destructive` | Creates a group of the company. Requires a company admin. |
| `groups.delete` | `demodesk.api.groups.delete` | `destructive` | Permanently deletes a group of the company, the same as deleting it in Settings > Groups. |
| `groups.get` | `demodesk.api.groups.get` | `read` | Returns one company group the owner of the API key can read, with its settings. |
| `groups.list` | `demodesk.api.groups.list` | `read` | Returns the company groups readable by the owner of the API key. |
| `groups.removeMember` | `demodesk.api.groups.removeMember` | `destructive` | Removes a user from a restricted group of the company. |
| `groups.update` | `demodesk.api.groups.update` | `destructive` | Changes the settings of a group. Only the fields in the body are changed, and an empty body changes nothing. `null` is never a valid value: omit a field instead of sending `null`. The rules are checked against the group as it will look after the change, so a shared group can become restricted with its recording access in a single request. |
| `groups.updateRecordingSettings` | `demodesk.api.groups.updateRecordingSettings` | `destructive` | Changes whether the notetaker records the internal and external calendar meetings of every active member of a group, the same as changing each member's `recordInternalMeetings` and `recordExternalMeetings` with `PATCH /users/{userId}/settings`. Groups have no recording setting of their own, so users who join the group later keep their own settings. Meetings hosted in Demodesk are recorded according to the setting of their meeting type, not this one. |
| `meetings.list` | `demodesk.api.meetings.list` | `read` | Returns meetings **visible to the owner of the API key**, whether or not they were recorded, ordered by start date (oldest first). |
| `recordings.delete` | `demodesk.api.recordings.delete` | `destructive` | Permanently deletes a recording and everything derived from it. |
| `recordings.download` | `demodesk.api.recordings.download` | `read` | Download media as a file. The file must be ready and fit within the 25 MiB download limit. |
| `recordings.get` | `demodesk.api.recordings.get` | `read` | Returns a single recording with detailed metadata and derived stats. Use recordings.download for the temporary media. |
| `recordings.list` | `demodesk.api.recordings.list` | `read` | Returns recordings **visible to the owner of the API key**. |
| `scorecards.list` | `demodesk.api.scorecards.list` | `read` | Returns non-deleted scorecards associated with the recording. |
| `seats.getForUser` | `demodesk.api.seats.getForUser` | `read` | Returns the same as `GET /me/feature-access`, for a user of the company of the API key owner. |
| `seats.getMine` | `demodesk.api.seats.getMine` | `read` | Returns the seats and role of the user represented by the API key or OAuth token and, when `feature` is given, whether each product area whose name contains it is on for the user, and why. Only customer-facing product areas are matched, never internal switches. The decision is the same the web app makes: a setting for the user wins over a setting for the company, which wins over the user's seats (any seat that turns it on is enough), which win over Demodesk's default. |
| `summaries.list` | `demodesk.api.summaries.list` | `read` | Returns generated summaries associated with the recording. |
| `transcripts.get` | `demodesk.api.transcripts.get` | `read` | Returns the full transcript grouped into paragraphs and sentences. |
| `transcripts.getMany` | `demodesk.api.transcripts.getMany` | `read` | Returns transcripts for `n` recordings (`n` <= 100). Results are returned with a per-recording status. |
| `users.list` | `demodesk.api.users.list` | `read` | Returns active users visible to the authenticated user. |
| `users.lookup` | `demodesk.api.users.lookup` | `read` | Returns the status of the user of the API key owner's company with the given email, including users who were deactivated (deleted from the company) or have not finished onboarding. Emails of other companies return `not_found`, the same as unknown ones. |
| `users.me` | `demodesk.api.users.me` | `read` | Returns the user represented by the provided API key or OAuth token. |
| `userSettings.get` | `demodesk.api.userSettings.get` | `read` | Returns the personal settings of a user of the company of the API key owner, the same as `GET /me/settings` returns for the API key owner. This includes the user's keyword list and which of their meetings the notetaker records. |
| `userSettings.getMine` | `demodesk.api.userSettings.getMine` | `read` | Returns the personal settings of the user represented by the API key or OAuth token, the same as *Settings > Personal* in the web app. |
| `userSettings.update` | `demodesk.api.userSettings.update` | `destructive` | Changes the personal settings of a user of the company of the API key owner, with the same fields, validation and effects as `PATCH /me/settings`. |
| `userSettings.updateMine` | `demodesk.api.userSettings.updateMine` | `destructive` | Changes the personal settings of the user represented by the API key or OAuth token. Only the fields in the body are changed, and an empty body changes nothing. `null` is never a valid value: omit a field instead of sending `null`. All changes of one request are saved together or not at all. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 10 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/demodesk

## License

Apache-2.0
