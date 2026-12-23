# Transistor for Corsair

Manage Transistor shows, upload episode media, publish on a schedule, inspect analytics and manage private subscribers.

## Connect

Copy your API key from Transistor. Start with shows.list and pass a show ID to episodes.list or subscribers.list. Use page and per with meta.currentPage and meta.totalPages. Dates for analytics use dd-mm-yyyy. Upload audio or video using media.upload, then use the returned audio_url or video URL in episodes.create. Publishing is a separate step. Use the show time zone for scheduled releases. Adding subscribers can send welcome emails. The API allows ten requests per ten seconds. Transistor prohibits programmatically creating shows or episodes at scale.

Subscriber feed and subscription links stay private. Webhook endpoints can be registered, but the reference does not describe a delivery signature. No incoming events. Uploads are limited to 256 MiB.

To run the optional live read, set TRANSISTOR_API_KEY and TRANSISTOR_LIVE=1.

```ts
import { createCorsair } from "corsair/core"
import { transistor } from "@corsair-dev/transistor"

const sdk = createCorsair({
  plugins: [transistor({key: process.env.TRANSISTOR_API_KEY})]
})
await sdk.transistor.api.account.get({})
```

## Operations

| Operation | Approval level | Purpose |
|---|---|---|
| `account.get` | read | Get authenticated user. |
| `analytics.show` | read | Get analytics for a show. Send start_date and end_date together as dd-mm-yyyy. |
| `analytics.episodes` | read | Get analytics for all episodes. Send start_date and end_date together as dd-mm-yyyy. |
| `analytics.episode` | read | Get analytics for one episode. Send start_date and end_date together as dd-mm-yyyy. |
| `episodes.list` | read | Get episodes. |
| `episodes.get` | read | Get an episode. |
| `media.upload` | write | Upload audio or video and return the hosted URL for an episode. |
| `episodes.create` | write | Create a draft episode. Use episodes.publish to release it. |
| `episodes.update` | destructive | Update an episode including media replacement and notification preferences. |
| `episodes.publish` | destructive | Publish, schedule or unpublish the episode. Private shows can email subscribers. Set published_at in the show time zone. |
| `shows.list` | read | Get shows. |
| `shows.get` | read | Get a show. |
| `shows.update` | write | Update a show. |
| `subscribers.list` | read | Get a list of subscribers. |
| `subscribers.get` | read | Retrieve a single private podcast subscriber. |
| `subscribers.create` | destructive | Grant private access and send a welcome email. With skip_welcome_email enabled, arrange access separately. The plugin omits private feed links. |
| `subscribers.createBatch` | destructive | Grant private access and send a welcome email. With skip_welcome_email enabled, arrange access separately. The plugin omits private feed links. |
| `subscribers.update` | destructive | Update a single subscriber. |
| `subscribers.deleteByEmail` | destructive | Delete a single subscriber by email address. |
| `subscribers.delete` | destructive | Delete a single subscriber by ID. |
| `webhooks.list` | read | Get webhooks. |
| `webhooks.subscribe` | destructive | Subscribe to webhook for this show. |
| `webhooks.unsubscribe` | destructive | Unsubscribe from webhook for this show. |
| `episodes.editDetails` | write | Edit episode text without changing media or notifications. |
