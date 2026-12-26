# @corsair-dev/zernio

Schedule and manage social posts, validate media, inspect connected profiles and accounts, and track delivery with webhooks.

## Install

```bash
pnpm add @corsair-dev/zernio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `zernio.api.accounts.get` | `read` | Returns one connected account, in the same shape as an item of `GET /v1/accounts`. |
| `accounts.getHealth` | `zernio.api.accounts.getHealth` | `read` | Returns detailed health info for a specific account including token status, permissions, and recommendations. |
| `accounts.list` | `zernio.api.accounts.list` | `read` | Returns connected accounts. |
| `accounts.listHealth` | `zernio.api.accounts.listHealth` | `read` | Returns health status of all connected accounts including token validity, permissions, and issues needing attention. |
| `accounts.listPosts` | `zernio.api.accounts.listPosts` | `read` | Returns the most recent posts that exist on the platform for a connected account, newest first, read live from the platform API. |
| `media.prepare` | `zernio.api.media.prepare` | `destructive` | Turn any image or video into a version the target platform accepts, using the same per-platform processing Zernio runs before publishing. |
| `media.presign` | `zernio.api.media.presign` | `write` | Get a presigned URL to upload files directly to cloud storage (up to 5GB). |
| `media.upload` | `zernio.api.media.upload` | `write` | Upload a media file using API key authentication and get back a publicly accessible URL. |
| `posts.bulkUpload` | `zernio.api.posts.bulkUpload` | `destructive` | Create posts from a CSV file. Set dryRun to validate the rows without saving them. |
| `posts.create` | `zernio.api.posts.create` | `destructive` | Save a draft, schedule a post or publish immediately. Reuse the same idempotency key when retrying a request. |
| `posts.delete` | `zernio.api.posts.delete` | `destructive` | Delete a post from Zernio. |
| `posts.editPublished` | `zernio.api.posts.editPublished` | `destructive` | Edit the text of an already-published post. |
| `posts.get` | `zernio.api.posts.get` | `read` | Fetch a single post by ID. |
| `posts.getAuthenticity` | `zernio.api.posts.getAuthenticity` | `read` | Returns Zernio's authenticity score for a post: an integer from 0 to 100 where higher means the view pattern looks more like organic viewing. |
| `posts.list` | `zernio.api.posts.list` | `read` | Returns a paginated list of posts. |
| `posts.listExternal` | `zernio.api.posts.listExternal` | `read` | Lists the posts Zernio synced from one connected account, newest first, with each post's platform ids. |
| `posts.pin` | `zernio.api.posts.pin` | `destructive` | Pins a published Facebook Page post to the top of its Page. |
| `posts.retry` | `zernio.api.posts.retry` | `destructive` | Retry failed post. Retry failed post. |
| `posts.review` | `zernio.api.posts.review` | `destructive` | Approves or rejects a post saved with `requiresApproval: true` (status `pending_approval`). |
| `posts.setCommentsEnabled` | `zernio.api.posts.setCommentsEnabled` | `write` | Turns comments on or off on a published Instagram post, Reel or carousel, after publishing. |
| `posts.syncExternal` | `zernio.api.posts.syncExternal` | `write` | Fetch an account's latest external posts (published directly on the platform, not through Zernio) on demand. |
| `posts.unpin` | `zernio.api.posts.unpin` | `destructive` | Unpins a published Facebook Page post from the top of its Page. |
| `posts.unpublish` | `zernio.api.posts.unpublish` | `destructive` | Deletes a published post from the specified platform. |
| `posts.update` | `zernio.api.posts.update` | `destructive` | Update an existing post. |
| `posts.updateMetadata` | `zernio.api.posts.updateMetadata` | `write` | Updates metadata of a published video on the specified platform without re-uploading. |
| `profiles.create` | `zernio.api.profiles.create` | `write` | Creates a new profile with a name, optional description, and color. |
| `profiles.delete` | `zernio.api.profiles.delete` | `destructive` | Permanently deletes a profile. |
| `profiles.get` | `zernio.api.profiles.get` | `read` | Returns a single profile by ID, including its name, color, and default status. |
| `profiles.limits` | `zernio.api.profiles.limits` | `read` | Returns every voice call limit that applies to calls on this profile's numbers: the profile's own limits (set with `maxOutboundCallsPerHour`, `maxDailyCallSpendUsd` and `maxForwardedMinutesPerDay` on the profile) and the team limits they sit inside. |
| `profiles.list` | `zernio.api.profiles.list` | `read` | Returns profiles sorted default-first, then by creation date. |
| `profiles.update` | `zernio.api.profiles.update` | `write` | Updates a profile's name, description, color, default timezone, externalId, default status, zero content retention, or call limits. |
| `queue.create` | `zernio.api.queue.create` | `write` | Create an additional queue for a profile. |
| `queue.delete` | `zernio.api.queue.delete` | `destructive` | Delete a queue from a profile. |
| `queue.list` | `zernio.api.queue.list` | `read` | Returns queue schedules for a profile. |
| `queue.nextSlot` | `zernio.api.queue.nextSlot` | `read` | Returns the next available queue slot for preview purposes. |
| `queue.preview` | `zernio.api.queue.preview` | `read` | Returns the next N upcoming queue slot times for a profile as ISO datetime strings. |
| `queue.update` | `zernio.api.queue.update` | `write` | Create a new queue or update an existing one. |
| `validation.media` | `zernio.api.validation.media` | `read` | Check that a media URL is reachable and that its bytes are a real image, video or PDF, then return metadata (detected format, file size, dimensions) plus per-platform size limit comparisons. |
| `validation.post` | `zernio.api.validation.post` | `read` | Dry-run the full post validation pipeline without publishing. |
| `validation.postLength` | `zernio.api.validation.postLength` | `read` | Check weighted character count per platform and whether the text is within each platform's limit. |
| `validation.subreddit` | `zernio.api.validation.subreddit` | `read` | Temporarily unavailable: Reddit has blocked third-party apps from its API, so this endpoint returns 503 `PLATFORM_DISABLED` until Reddit restores access. |
| `webhookEndpoints.create` | `zernio.api.webhookEndpoints.create` | `write` | Create a new webhook configuration. |
| `webhookEndpoints.delete` | `zernio.api.webhookEndpoints.delete` | `destructive` | Permanently delete a webhook configuration. |
| `webhookEndpoints.list` | `zernio.api.webhookEndpoints.list` | `read` | Retrieve all configured webhooks for the authenticated user. |
| `webhookEndpoints.logs` | `zernio.api.webhookEndpoints.logs` | `read` | Retrieve recorded webhook delivery attempts for the authenticated user, most recent first. |
| `webhookEndpoints.redeliver` | `zernio.api.webhookEndpoints.redeliver` | `destructive` | Replay a past delivery: the original payload is re-sent, byte for byte, to the subscription's current URL. |
| `webhookEndpoints.test` | `zernio.api.webhookEndpoints.test` | `destructive` | Send a test webhook to verify your endpoint is configured correctly. |
| `webhookEndpoints.update` | `zernio.api.webhookEndpoints.update` | `write` | Update an existing webhook configuration. |

## Auth

Auth: an API key (`api_key`, the default), a sign-in with Zernio through Corsair Hub (`managed`), or a sign-in through your own Zernio OAuth client (`oauth_2`). Set `authType` on the plugin factory to pick one. A connection uses one of them, never two.

## Webhooks

Handles 8 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zernio

## License

Apache-2.0
