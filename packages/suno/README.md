# @corsair-dev/suno

Make songs, covers, extensions, mashups, sounds and speech with Suno, and manage the library, playlists, workspaces and music videos of a Suno account.

## Install

```bash
pnpm add @corsair-dev/suno
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.costs` | `suno.api.account.costs` | `read` | Song credits that stems, MIDI files and sounds cost now. |
| `account.me` | `suno.api.account.me` | `read` | Who is signed in: name, handle and profile page. |
| `account.upgrade` | `suno.api.account.upgrade` | `read` | The page where the user can get more song credits or another plan. |
| `account.usage` | `suno.api.account.usage` | `read` | Plan, song credits, download credits and Visuals credits left, and the models the plan may use. |
| `albums.list` | `suno.api.albums.list` | `read` | The user's albums, drafts included. |
| `albums.listSongs` | `suno.api.albums.listSongs` | `read` | The songs of an album, in order. |
| `characters.list` | `suno.api.characters.list` | `read` | Images saved as characters, and the characters and backgrounds that Suno offers. |
| `characters.save` | `suno.api.characters.save` | `write` | Save an image as a character for videos. |
| `customModels.list` | `suno.api.customModels.list` | `read` | Models the user trained on their own songs. |
| `images.create` | `suno.api.images.create` | `destructive` | Make images from a prompt. images.quote has the price. Spends the user's Visuals credits, which are separate from song credits. |
| `images.quote` | `suno.api.images.quote` | `read` | What images.create would cost. Starts nothing. |
| `library.liked` | `suno.api.library.liked` | `read` | Songs the user likes, by anyone. |
| `library.list` | `suno.api.library.list` | `read` | The user's songs, newest first, with filters for a workspace, public, liked or uploaded ones. |
| `library.search` | `suno.api.library.search` | `read` | Find the user's songs by words in the title or style. |
| `playlists.addSongs` | `suno.api.playlists.addSongs` | `write` | Add songs to a playlist. |
| `playlists.create` | `suno.api.playlists.create` | `write` | Create a private playlist. |
| `playlists.createPublic` | `suno.api.playlists.createPublic` | `destructive` | Create a playlist that anyone can see. |
| `playlists.list` | `suno.api.playlists.list` | `read` | The user's playlists. |
| `playlists.listSongs` | `suno.api.playlists.listSongs` | `read` | The songs of a playlist, in order. |
| `playlists.removeSongs` | `suno.api.playlists.removeSongs` | `write` | Take songs out of a playlist. They stay in the library. |
| `sequences.create` | `suno.api.sequences.create` | `write` | Plan a music video as a list of shots over a song. Free. |
| `sequences.export` | `suno.api.sequences.export` | `write` | Turn a planned video into one MP4 with its song, images held and empty shots black. Free. |
| `sequences.generate` | `suno.api.sequences.generate` | `destructive` | Make the opening images or the clips of up to 8 shots. sequences.quote has the price. Shots that come back rate_limited or unknown can be sent again with the idempotency_key of the answer, rate_limited ones after retry_after_seconds. Spends the user's Visuals credits, which are separate from song credits. |
| `sequences.get` | `suno.api.sequences.get` | `read` | A planned video: its style, people, places and where each shot stands. |
| `sequences.list` | `suno.api.sequences.list` | `read` | The user's planned videos. |
| `sequences.quote` | `suno.api.sequences.quote` | `read` | What sequences.generate would cost. Starts nothing. |
| `sequences.update` | `suno.api.sequences.update` | `destructive` | Change a planned video: notes, people, places, and the order, length and content of its shots. It can delete shots. Free. |
| `songs.analysis` | `suno.api.songs.analysis` | `read` | What a song sounds like: tempo, key, sections, every beat, instruments and mood. |
| `songs.answer` | `suno.api.songs.answer` | `read` | The answer to songs.ask. Waits up to 15 seconds for it. |
| `songs.ask` | `suno.api.songs.ask` | `read` | Ask Suno to listen to a song and answer a question about it, such as its chords or how the mix sounds. Free, 200 a day. songs.answer has the answer. |
| `songs.cover` | `suno.api.songs.cover` | `destructive` | Make a new version of a song in another style or voice. Pass its lyrics to keep the vocals. Spends the user's song credits: 10 for two songs when last measured. |
| `songs.create` | `suno.api.songs.create` | `destructive` | Make a song: from a description, from your own lyrics and style, or from up to 10 songs of the user, to remix them or to change a part of one. Usually two versions. Spends the user's song credits: 10 for two songs when last measured. |
| `songs.download` | `suno.api.songs.download` | `read` | A link to the MP3 or WAV of a song, if it is unlocked. Otherwise it says so and spends nothing. |
| `songs.edit` | `suno.api.songs.edit` | `write` | Change the title, caption, cover or shown lyrics of a song. The recording stays: songs.create with reference_audio_ids changes what it sings. |
| `songs.extend` | `suno.api.songs.extend` | `destructive` | Go on from a second of a song. The result is the new part alone: songs.join puts it together with the start. Spends the user's song credits: 10 for two songs when last measured. |
| `songs.get` | `suno.api.songs.get` | `read` | One song: whether it is ready, its page, length, lyrics, style and what it was made from. |
| `songs.getStems` | `suno.api.songs.getStems` | `read` | The stems of a split, and whether they are ready. Usually a minute or two. |
| `songs.join` | `suno.api.songs.join` | `write` | Put an extension and everything before it together as one song. Free. |
| `songs.like` | `suno.api.songs.like` | `write` | Like a song, or dislike it. |
| `songs.lyricsTiming` | `suno.api.songs.lyricsTiming` | `read` | When each word of a song is sung, for captions or karaoke. |
| `songs.mashup` | `suno.api.songs.mashup` | `destructive` | Blend two songs into one. Spends the user's song credits: 10 for two songs when last measured. |
| `songs.settings` | `suno.api.songs.settings` | `destructive` | Make a song public or private, and let others remix it or not. A public song can be found by anyone. |
| `songs.splitStems` | `suno.api.songs.splitStems` | `destructive` | Split a song into vocals and instrumental, or into 12 parts. Spends the user's song credits, see account.costs. Needs a paid plan. |
| `songs.toMidi` | `suno.api.songs.toMidi` | `destructive` | Write a song down as a MIDI file. Call it again with the same id until status is ok: it is charged once, see account.costs. Needs Suno's Premier plan. |
| `songs.unlike` | `suno.api.songs.unlike` | `write` | Take back a like or dislike. |
| `songs.unlockDownload` | `suno.api.songs.unlockDownload` | `destructive` | Spend one download credit to unlock a song and all its stems for download, and get the link. |
| `songs.wait` | `suno.api.songs.wait` | `read` | Wait up to 15 seconds for new songs, several at once. When done is false, call it again. |
| `sounds.create` | `suno.api.sounds.create` | `destructive` | Make two short sound effects or loops from a description. Spends the user's song credits, see account.costs. Needs a paid plan. |
| `speech.create` | `suno.api.speech.create` | `destructive` | Have a voice speak a text, or words that Suno writes. Usually two versions. Spends the user's song credits: 10 for two songs when last measured. |
| `uploads.audio` | `suno.api.uploads.audio` | `write` | Add an audio file to the library, such as a voice memo or a loop, to cover, extend or remix it. Free. |
| `uploads.audioLink` | `suno.api.uploads.audioLink` | `write` | A page where the user picks an audio file on their own device. Call uploads.completeAudio once they have. |
| `uploads.completeAudio` | `suno.api.uploads.completeAudio` | `write` | Add the file that was sent with uploads.audioLink to the library. |
| `uploads.midi` | `suno.api.uploads.midi` | `write` | Send a MIDI file as the melody of a new song. Gives the midi_upload_id for songs.create. |
| `uploads.visual` | `suno.api.uploads.visual` | `write` | Add an image or a video to use in music videos or as a cover. The user has to accept a notice of Suno once before the first one. |
| `videos.assemble` | `suno.api.videos.assemble` | `write` | Cut ready clips and images into one video over a song. Free. |
| `videos.create` | `suno.api.videos.create` | `destructive` | Make a video clip from a prompt, with images and a song if you like. videos.quote has the price. Spends the user's Visuals credits, which are separate from song credits. |
| `videos.quote` | `suno.api.videos.quote` | `read` | What videos.create would cost. Starts nothing. |
| `visuals.download` | `suno.api.visuals.download` | `read` | A link to the file of an image or video. A video with a song needs that song unlocked. |
| `visuals.get` | `suno.api.visuals.get` | `read` | Whether images and videos are ready, and their pages. Waits up to 15 seconds. |
| `visuals.list` | `suno.api.visuals.list` | `read` | The user's images and videos, newest first, or the ones made for one song. |
| `visuals.models` | `suno.api.visuals.models` | `read` | Image and video models, with lengths, resolutions, shapes and prices in Visuals credits. |
| `visuals.show` | `suno.api.visuals.show` | `read` | The pictures themselves, or frames from a video, to look at. |
| `voices.list` | `suno.api.voices.list` | `read` | Voices the user can sing or speak with. |
| `voices.start` | `suno.api.voices.start` | `read` | The page where the user records their own voice. It is in voices.list afterwards. |
| `workspaces.create` | `suno.api.workspaces.create` | `write` | Create a workspace. |
| `workspaces.list` | `suno.api.workspaces.list` | `read` | Workspaces: folders of songs, which users may call projects. |
| `workspaces.updateSongs` | `suno.api.workspaces.updateSongs` | `write` | Put songs in a workspace or take them out. A song is in one workspace at most, and members of a shared one see it. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/suno

## License

Apache-2.0
