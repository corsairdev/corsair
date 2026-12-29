# @corsair-dev/listenbrainz

Explore listening history, charts, recording metadata and recommendations. Submit listens, manage playlists, follow listeners and record feedback.

## Install

```bash
pnpm add @corsair-dev/listenbrainz
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.verify` | `listenbrainz.api.account.verify` | `read` | Verify the connected listener without returning the token. |
| `charts.activity` | `listenbrainz.api.charts.activity` | `read` | Read sitewide listening activity for a time range. |
| `charts.artistActivity` | `listenbrainz.api.charts.artistActivity` | `read` | Read sitewide artist activity for a time range. |
| `charts.artistMap` | `listenbrainz.api.charts.artistMap` | `read` | Read sitewide artist map for a time range. |
| `charts.artists` | `listenbrainz.api.charts.artists` | `read` | Read sitewide artists for a time range. |
| `charts.eraActivity` | `listenbrainz.api.charts.eraActivity` | `read` | Read sitewide era activity for a time range. |
| `charts.evolution` | `listenbrainz.api.charts.evolution` | `read` | Read sitewide artist evolution activity for a time range. |
| `charts.recordings` | `listenbrainz.api.charts.recordings` | `read` | Read sitewide recordings for a time range. |
| `charts.releaseGroups` | `listenbrainz.api.charts.releaseGroups` | `read` | Read sitewide release groups for a time range. |
| `charts.releases` | `listenbrainz.api.charts.releases` | `read` | Read sitewide releases for a time range. |
| `feedback.forRecordings` | `listenbrainz.api.feedback.forRecordings` | `read` | Look up feedback for a batch of MusicBrainz recordings. |
| `feedback.recording` | `listenbrainz.api.feedback.recording` | `read` | Read love or hate feedback for a recording. |
| `feedback.submission` | `listenbrainz.api.feedback.submission` | `read` | Read love or hate feedback for a submission. |
| `feedback.submit` | `listenbrainz.api.feedback.submit` | `destructive` | Set feedback to 1 for love, -1 for hate or 0 to clear. |
| `feedback.user` | `listenbrainz.api.feedback.user` | `read` | Read love or hate feedback for a user. |
| `listens.clearPlaying` | `listenbrainz.api.listens.clearPlaying` | `destructive` | Clear the currently playing track. |
| `listens.count` | `listenbrainz.api.listens.count` | `read` | Read a listener’s total number of submitted listens. |
| `listens.delete` | `listenbrainz.api.listens.delete` | `destructive` | Delete a specific listen by time and recording MSID. |
| `listens.importListens` | `listenbrainz.api.listens.importListens` | `destructive` | Import a batch of past listens with their original timestamps. |
| `listens.latestImport` | `listenbrainz.api.listens.latestImport` | `read` | Read the timestamp of the latest imported listen. |
| `listens.list` | `listenbrainz.api.listens.list` | `read` | Read a listener’s history in descending order. Supply either time bound in Unix seconds. |
| `listens.playing` | `listenbrainz.api.listens.playing` | `destructive` | Mark a track as currently playing without adding a listen. |
| `listens.playingNow` | `listenbrainz.api.listens.playingNow` | `read` | Read the current track, if present. |
| `listens.submit` | `listenbrainz.api.listens.submit` | `destructive` | Submit a completed listen. |
| `listens.updateImport` | `listenbrainz.api.listens.updateImport` | `write` | Record the timestamp of the newest imported listen. |
| `metadata.artists` | `listenbrainz.api.metadata.artists` | `read` | Read artist metadata by MusicBrainz ID. |
| `metadata.lookup` | `listenbrainz.api.metadata.lookup` | `read` | Match a track name and artist to a MusicBrainz recording. An empty object means no match. |
| `metadata.recordings` | `listenbrainz.api.metadata.recordings` | `read` | Look up recording metadata keyed by MusicBrainz ID. |
| `metadata.releaseGroups` | `listenbrainz.api.metadata.releaseGroups` | `read` | Look up release group metadata keyed by MusicBrainz ID. |
| `playlists.append` | `listenbrainz.api.playlists.append` | `write` | Append recordings to a playlist. |
| `playlists.collaborations` | `listenbrainz.api.playlists.collaborations` | `read` | Read playlists a user collaborates on. |
| `playlists.copy` | `listenbrainz.api.playlists.copy` | `write` | Copy a playlist into your account. |
| `playlists.create` | `listenbrainz.api.playlists.create` | `write` | Create a named playlist with optional recording identifiers. |
| `playlists.createdFor` | `listenbrainz.api.playlists.createdFor` | `read` | Read playlists made for a user. |
| `playlists.delete` | `listenbrainz.api.playlists.delete` | `destructive` | Permanently delete your playlist. |
| `playlists.get` | `listenbrainz.api.playlists.get` | `read` | Read a playlist and its recordings in JSPF format. |
| `playlists.insert` | `listenbrainz.api.playlists.insert` | `write` | Insert recordings at a specific playlist position. |
| `playlists.list` | `listenbrainz.api.playlists.list` | `read` | Read playlists owned by a user. |
| `playlists.move` | `listenbrainz.api.playlists.move` | `write` | Move one or more adjacent tracks. |
| `playlists.recommendations` | `listenbrainz.api.playlists.recommendations` | `read` | Read playlists recommended to a user. |
| `playlists.remove` | `listenbrainz.api.playlists.remove` | `destructive` | Delete a range of tracks from your playlist. |
| `playlists.search` | `listenbrainz.api.playlists.search` | `read` | Search public playlist names and descriptions. |
| `playlists.searchUser` | `listenbrainz.api.playlists.searchUser` | `read` | Read playlists matching a title for a user. |
| `popularity.artists` | `listenbrainz.api.popularity.artists` | `read` | Compare listener and listen counts for artist IDs. |
| `popularity.recordings` | `listenbrainz.api.popularity.recordings` | `read` | Compare listener and listen counts for recording IDs. |
| `popularity.releaseGroups` | `listenbrainz.api.popularity.releaseGroups` | `read` | Compare listener and listen counts for release-group IDs. |
| `popularity.releases` | `listenbrainz.api.popularity.releases` | `read` | Compare listener and listen counts for release IDs. |
| `popularity.topRecordings` | `listenbrainz.api.popularity.topRecordings` | `read` | Read an artist’s most played recordings. |
| `recommendations.feedback` | `listenbrainz.api.recommendations.feedback` | `read` | Read a user’s recommendation feedback. |
| `recommendations.recordings` | `listenbrainz.api.recommendations.recordings` | `read` | Read generated recording recommendations and scores. |
| `statistics.activity` | `listenbrainz.api.statistics.activity` | `read` | Read a listener’s listening activity for a time range. |
| `statistics.artistActivity` | `listenbrainz.api.statistics.artistActivity` | `read` | Read a listener’s artist activity for a time range. |
| `statistics.artistListeners` | `listenbrainz.api.statistics.artistListeners` | `read` | Read the most active listeners for a artist. |
| `statistics.artistMap` | `listenbrainz.api.statistics.artistMap` | `read` | Read a listener’s artist map for a time range. |
| `statistics.artists` | `listenbrainz.api.statistics.artists` | `read` | Read a listener’s artists for a time range. |
| `statistics.eraActivity` | `listenbrainz.api.statistics.eraActivity` | `read` | Read a listener’s era activity for a time range. |
| `statistics.evolution` | `listenbrainz.api.statistics.evolution` | `read` | Read a listener’s artist evolution activity for a time range. |
| `statistics.hourly` | `listenbrainz.api.statistics.hourly` | `read` | Read an hourly listening profile for each day of the week. |
| `statistics.recordings` | `listenbrainz.api.statistics.recordings` | `read` | Read a listener’s recordings for a time range. |
| `statistics.releaseGroupListeners` | `listenbrainz.api.statistics.releaseGroupListeners` | `read` | Read the most active listeners for a release-group. |
| `statistics.releaseGroups` | `listenbrainz.api.statistics.releaseGroups` | `read` | Read a listener’s release groups for a time range. |
| `statistics.releases` | `listenbrainz.api.statistics.releases` | `read` | Read a listener’s releases for a time range. |
| `users.compare` | `listenbrainz.api.users.compare` | `read` | Compare two users in the precomputed similarity index. |
| `users.follow` | `listenbrainz.api.users.follow` | `destructive` | Follow a listener. |
| `users.followers` | `listenbrainz.api.users.followers` | `read` | Read a user’s followers list. |
| `users.following` | `listenbrainz.api.users.following` | `read` | Read a user’s following list. |
| `users.search` | `listenbrainz.api.users.search` | `read` | Search for listeners by MusicBrainz username. |
| `users.services` | `listenbrainz.api.users.services` | `read` | Read your connected music services. |
| `users.similar` | `listenbrainz.api.users.similar` | `read` | Find listeners with similar taste. |
| `users.unfollow` | `listenbrainz.api.users.unfollow` | `destructive` | Unfollow a listener. |

## Auth

Many reads work without credentials. Supply a ListenBrainz user token for authenticated reads, account checks and changes.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/listenbrainz

## License

Apache-2.0
