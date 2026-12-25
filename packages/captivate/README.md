# @corsair-dev/captivate

Publish and schedule podcast episodes on Captivate, upload audio, edit your shows and read download numbers.

## Install

```bash
pnpm add @corsair-dev/captivate
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `analytics.compareEpisodes` | `captivate.api.analytics.compareEpisodes` | `read` | Compare the downloads of episodes since each of them came out. |
| `analytics.getAverage` | `captivate.api.analytics.getAverage` | `read` | Get the average downloads of a show per stretch of days. |
| `analytics.getEpisodeMonthly` | `captivate.api.analytics.getEpisodeMonthly` | `read` | Get the downloads of an episode for each of the last 12 months. |
| `analytics.getEpisodeOverview` | `captivate.api.analytics.getEpisodeOverview` | `read` | Get downloads and unique listeners of one episode in a period. |
| `analytics.getEpisodeRange` | `captivate.api.analytics.getEpisodeRange` | `read` | Split the downloads of one episode in a period by place, app, system, device or private subscriber. |
| `analytics.getEpisodeTotal` | `captivate.api.analytics.getEpisodeTotal` | `read` | Get all downloads an episode ever had. |
| `analytics.getMonthly` | `captivate.api.analytics.getMonthly` | `read` | Get the downloads of a show for each of the last 12 months. |
| `analytics.getOverview` | `captivate.api.analytics.getOverview` | `read` | Get downloads and unique listeners of a show in a period, with its top episodes if you ask. |
| `analytics.getRange` | `captivate.api.analytics.getRange` | `read` | Split the downloads of a show in a period by place, app, system, device, episode or private subscriber. |
| `analytics.getTotal` | `captivate.api.analytics.getTotal` | `read` | Get all downloads a show ever had. |
| `analytics.getWebPlayer` | `captivate.api.analytics.getWebPlayer` | `read` | See how far people listened to an episode in the web player. averageCoverage gives the share of listeners who heard each part. Its keys are seconds from the start, in Captivate's example one for every 10 seconds. |
| `episodes.get` | `captivate.api.episodes.get` | `read` | Get one episode. |
| `episodes.list` | `captivate.api.episodes.list` | `read` | List every episode of a show, drafts and scheduled ones too. There is one long page. |
| `episodes.listScheduled` | `captivate.api.episodes.listScheduled` | `read` | List the episodes of a show that are scheduled to go out. |
| `episodes.publish` | `captivate.api.episodes.publish` | `destructive` | Publish an episode now. It goes out to every subscriber and to the podcast apps. With a later date Captivate only schedules it. |
| `episodes.saveDraft` | `captivate.api.episodes.saveDraft` | `write` | Create a draft episode. Nothing is published. |
| `episodes.schedule` | `captivate.api.episodes.schedule` | `destructive` | Create an episode that goes out on its own at the time you set. If that time has passed, Captivate publishes it at once. |
| `episodes.update` | `captivate.api.episodes.update` | `destructive` | Change an episode, or publish, schedule or unpublish it through its status. On a published episode listeners get the change. Captivate does not say what happens to fields you leave out, so read the episode first and send all of these you want to keep. Status and date stay as they are if you leave them out. A members-only episode (private, Exclusive, Early Access or with an expiry) can only be changed in Captivate, because this call could make it public. |
| `media.get` | `captivate.api.media.get` | `read` | Get one audio file. |
| `media.list` | `captivate.api.media.list` | `read` | List the audio files of a show, 20 at a time. Raise offset by 20 until you have totalCount of them. |
| `media.search` | `captivate.api.media.search` | `read` | Find audio files of a show by name. |
| `media.upload` | `captivate.api.media.upload` | `write` | Upload the audio of an episode as an MP3 with a fixed bit rate, up to 250 MB. This publishes nothing. |
| `shows.get` | `captivate.api.shows.get` | `read` | Get one show with all its settings and its time zone. |
| `shows.getFeedUrl` | `captivate.api.shows.getFeedUrl` | `read` | Get the address of the RSS feed of a show. The feed of a private show is meant for its subscribers only. |
| `shows.list` | `captivate.api.shows.list` | `read` | List the shows you can open, with your role in each. |
| `shows.listManaged` | `captivate.api.shows.listManaged` | `read` | List the shows you own or manage, where you can invite people. |
| `shows.setArtwork` | `captivate.api.shows.setArtwork` | `destructive` | Replace the cover art of a show. It must be a square JPG or PNG in RGB, 1400 to 3000 pixels wide and under 2 MB. |
| `shows.update` | `captivate.api.shows.update` | `destructive` | Change a show. Podcast apps show the change to every listener. Captivate does not say what happens to fields you leave out, so read the show first and send all of these you want to keep. |
| `users.me` | `captivate.api.users.me` | `read` | Get your own Captivate profile. |

## Auth

In Captivate, open your account settings and go to the API section. It shows your user ID and your API token, and you need both.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/captivate

## License

Apache-2.0
