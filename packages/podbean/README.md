# Podbean for Corsair

Manage Podbean podcasts, episode drafts, publication, chapters, file uploads and listening reports.

## Connect

Register a Podbean app at developers.podbean.com. To manage your own podcast, enter the client ID and use the client secret as the key. Set podcastId for a specific podcast. For another user, choose OAuth with your registered callback. OAuth uses podcast_read for show details and analytics, podcast_update for show changes, episode_read for episode and chapter reads, and episode_publish for uploads and changes. Use files.upload with media up to 256 MiB, then give the file_key to episodes.createDraft as media_key. To release the saved draft, call episodes.update with its episodeId, title, content and status publish. episodes.publish always creates a new episode and would duplicate the draft. To keep an existing publication date, pass publish_time from episodes.get as publish_timestamp. Otherwise Podbean uses the current time. Publication and scheduling require approval. Read episodes.list with offset and limit while has_more is true. Get podcast IDs from the Podbean dashboard. Use YYYYMM for listener months and YYYY-MM-DD for stats dates.

No documented signed webhooks. Excludes token debugging, bulk token export and member administration. Business reports depend on the account plan. Use analytics only for podcasts you manage. No cross-customer data products.

To run the optional live read, set PODBEAN_API_KEY, PODBEAN_CLIENT_ID and PODBEAN_LIVE=1.

```ts
import { createCorsair } from "corsair/core"
import { podbean } from "@corsair-dev/podbean"

const sdk = createCorsair({
  plugins: [podbean({clientId: process.env.PODBEAN_CLIENT_ID, key: process.env.PODBEAN_API_KEY})]
})
await sdk.podbean.api.podcast.get({})
```

## Operations

| Operation | Approval level | Purpose |
|---|---|---|
| `embed.get` | read | oEmbed. |
| `episodes.delete` | destructive | Delete an episode and optionally its media file. |
| `chapters.list` | read | Get Chapters. |
| `episodes.list` | read | Get Episodes. |
| `episodes.createDraft` | write | Save an unpublished episode draft. |
| `episodes.publish` | destructive | Always create a new episode. Use status publish to release it or future with publish_timestamp to schedule it. To publish an existing draft, use episodes.update with its ID. |
| `episodes.get` | read | Read Episode. |
| `chapters.replace` | destructive | Replace all chapters. An empty list removes them all. |
| `episodes.update` | destructive | Change or release an existing episode. Omitting publish_timestamp when publishing resets its publication date to now. Pass the original publish_time from episodes.get to preserve feed order. |
| `files.upload` | write | Upload a media file and return its file key for publication. |
| `podcast.get` | read | Get Podcast. |
| `podcast.update` | write | Update Podcast. |
| `reports.downloads` | read | Raw data reports for podcast downloads. |
| `reports.engagement` | read | Raw data reports on podcast engagement. |
| `stats.countries` | read | Country Stats. |
| `stats.networkListeners` | read | Daily listener reports on network. |
| `stats.podcastListeners` | read | Daily listener reports on podcast. |
| `stats.downloads` | read | Download Stats. |
| `stats.engagement` | read | Episode Engagement stats. |
| `stats.platforms` | read | Platform Stats. |
| `stats.sources` | read | Source Stats. |
| `stats.retention` | read | User Retention. |
| `stats.summary` | read | Request one or more types such as followers, likes, comments or total_episode_length. |
