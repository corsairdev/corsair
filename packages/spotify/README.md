# @corsair-dev/spotify

Spotify plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/spotify
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `albums.get` | `spotify.api.albums.get` | `read` | Get an album |
| `albums.getMany` | `spotify.api.albums.getMany` | `read` | Get up to 20 albums at once |
| `albums.getNewReleases` | `spotify.api.albums.getNewReleases` | `read` | Get new album releases. Only for a Spotify app with Business access. |
| `albums.getTracks` | `spotify.api.albums.getTracks` | `read` | Get the tracks of an album |
| `albums.search` | `spotify.api.albums.search` | `read` | Search for albums |
| `artists.get` | `spotify.api.artists.get` | `read` | Get an artist |
| `artists.getAlbums` | `spotify.api.artists.getAlbums` | `read` | Get the albums of an artist |
| `artists.getMany` | `spotify.api.artists.getMany` | `read` | Get up to 50 artists at once |
| `artists.getRelatedArtists` | `spotify.api.artists.getRelatedArtists` | `read` | Get artists like this one. Only for a Spotify app with Business access. |
| `artists.getTopTracks` | `spotify.api.artists.getTopTracks` | `read` | Get an artist's most popular tracks. Only for a Spotify app with Business access. |
| `artists.search` | `spotify.api.artists.search` | `read` | Search for artists |
| `audiobooks.get` | `spotify.api.audiobooks.get` | `read` | Get an audiobook |
| `audiobooks.getChapters` | `spotify.api.audiobooks.getChapters` | `read` | Get the chapters of an audiobook |
| `audiobooks.getMany` | `spotify.api.audiobooks.getMany` | `read` | Get up to 50 audiobooks at once |
| `audiobooks.search` | `spotify.api.audiobooks.search` | `read` | Search for audiobooks |
| `chapters.get` | `spotify.api.chapters.get` | `read` | Get a chapter of an audiobook |
| `chapters.getMany` | `spotify.api.chapters.getMany` | `read` | Get up to 50 chapters at once |
| `episodes.get` | `spotify.api.episodes.get` | `read` | Get a podcast episode |
| `episodes.getMany` | `spotify.api.episodes.getMany` | `read` | Get up to 50 podcast episodes at once |
| `episodes.search` | `spotify.api.episodes.search` | `read` | Search for podcast episodes |
| `library.check` | `spotify.api.library.check` | `read` | Check which items you saved or follow |
| `library.getLikedTracks` | `spotify.api.library.getLikedTracks` | `read` | Get your liked songs |
| `library.getSavedAlbums` | `spotify.api.library.getSavedAlbums` | `read` | Get your saved albums |
| `library.getSavedAudiobooks` | `spotify.api.library.getSavedAudiobooks` | `read` | Get your saved audiobooks |
| `library.getSavedEpisodes` | `spotify.api.library.getSavedEpisodes` | `read` | Get your saved podcast episodes |
| `library.getSavedShows` | `spotify.api.library.getSavedShows` | `read` | Get the podcasts you follow |
| `library.remove` | `spotify.api.library.remove` | `destructive` | Unlike or unfollow up to 40 items. A playlist of your own is removed from your library |
| `library.save` | `spotify.api.library.save` | `write` | Like or follow up to 40 tracks, albums, podcasts, episodes, audiobooks, artists or playlists |
| `myData.getFollowedArtists` | `spotify.api.myData.getFollowedArtists` | `read` | Get the artists you follow |
| `myData.getProfile` | `spotify.api.myData.getProfile` | `read` | Get the name and ID of the signed-in account |
| `myData.getTopArtists` | `spotify.api.myData.getTopArtists` | `read` | Get the artists you play most |
| `myData.getTopTracks` | `spotify.api.myData.getTopTracks` | `read` | Get the songs you play most |
| `player.addToQueue` | `spotify.api.player.addToQueue` | `write` | Add a track or episode to the queue |
| `player.getCurrentlyPlaying` | `spotify.api.player.getCurrentlyPlaying` | `read` | Get what is playing now, or null |
| `player.getDevices` | `spotify.api.player.getDevices` | `read` | Get the devices you can play on |
| `player.getQueue` | `spotify.api.player.getQueue` | `read` | Get what plays next |
| `player.getRecentlyPlayed` | `spotify.api.player.getRecentlyPlayed` | `read` | Get recently played tracks |
| `player.getState` | `spotify.api.player.getState` | `read` | Get the device, volume, shuffle, repeat and what is playing, or null |
| `player.pause` | `spotify.api.player.pause` | `write` | Pause playback |
| `player.resume` | `spotify.api.player.resume` | `write` | Resume playback |
| `player.seek` | `spotify.api.player.seek` | `write` | Go to a position in what is playing |
| `player.setRepeat` | `spotify.api.player.setRepeat` | `write` | Repeat the song, the album or playlist, or nothing |
| `player.setShuffle` | `spotify.api.player.setShuffle` | `write` | Turn shuffle on or off |
| `player.setVolume` | `spotify.api.player.setVolume` | `write` | Set the volume, 0 to 100 |
| `player.skipToNext` | `spotify.api.player.skipToNext` | `write` | Skip to the next track |
| `player.skipToPrevious` | `spotify.api.player.skipToPrevious` | `write` | Go back to the previous track |
| `player.startPlayback` | `spotify.api.player.startPlayback` | `write` | Play an album, artist, playlist or list of tracks |
| `player.transfer` | `spotify.api.player.transfer` | `write` | Move playback to another device |
| `playlists.addItem` | `spotify.api.playlists.addItem` | `write` | Add up to 100 tracks or episodes to a playlist |
| `playlists.create` | `spotify.api.playlists.create` | `write` | Create a playlist |
| `playlists.get` | `spotify.api.playlists.get` | `read` | Get a playlist |
| `playlists.getCoverImage` | `spotify.api.playlists.getCoverImage` | `read` | Get the cover image of a playlist |
| `playlists.getTracks` | `spotify.api.playlists.getTracks` | `read` | Get the tracks and episodes in a playlist |
| `playlists.getUserPlaylists` | `spotify.api.playlists.getUserPlaylists` | `read` | Get your playlists |
| `playlists.removeItem` | `spotify.api.playlists.removeItem` | `write` | Remove tracks or episodes from a playlist |
| `playlists.reorderItems` | `spotify.api.playlists.reorderItems` | `write` | Move items to another place in a playlist |
| `playlists.replaceItems` | `spotify.api.playlists.replaceItems` | `destructive` | Replace everything in a playlist |
| `playlists.search` | `spotify.api.playlists.search` | `read` | Search for playlists |
| `playlists.setCoverImage` | `spotify.api.playlists.setCoverImage` | `write` | Set the cover image of a playlist. Spotify can answer 502 just after its songs changed: send it again |
| `playlists.update` | `spotify.api.playlists.update` | `write` | Change the name, description or visibility of a playlist |
| `search.all` | `spotify.api.search.all` | `read` | Search songs, albums, artists, playlists, podcasts, episodes and audiobooks at once |
| `shows.get` | `spotify.api.shows.get` | `read` | Get a podcast |
| `shows.getEpisodes` | `spotify.api.shows.getEpisodes` | `read` | Get the episodes of a podcast |
| `shows.getMany` | `spotify.api.shows.getMany` | `read` | Get up to 50 podcasts at once |
| `shows.search` | `spotify.api.shows.search` | `read` | Search for podcasts |
| `tracks.get` | `spotify.api.tracks.get` | `read` | Get a track |
| `tracks.getAudioFeatures` | `spotify.api.tracks.getAudioFeatures` | `read` | Get the tempo, key and mood of a track. Only for a Spotify app with Business access. |
| `tracks.getMany` | `spotify.api.tracks.getMany` | `read` | Get up to 50 tracks at once |
| `tracks.search` | `spotify.api.tracks.search` | `read` | Search for tracks |

## Auth

Auth: OAuth 2.0, API key, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/spotify

## License

Apache-2.0
