# @corsair-dev/tiktok

Read the connected TikTok user's profile and public videos, and post videos and photos to TikTok through the Display and Content Posting APIs.

## Install

```bash
pnpm add @corsair-dev/tiktok
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `creatorInfo.get` | `tiktok.api.creatorInfo.get` | `read` | Reads what the connected creator can post right now: nickname, username and avatar, the privacy levels they may choose (a post's `privacy_level` must be one of them), whether comments, Duets and Stitches are off, and the longest video they can post. Apps must read it to show these options before a post. 20 calls a minute per user. Needs video.publish. |
| `photos.post` | `tiktok.api.photos.post` | `destructive` | Posts up to 35 photos (`photo_images`, public URLs on a verified prefix) as one photo post: `post_mode` DIRECT_POST publishes it with a title, description and privacy level (video.publish), MEDIA_UPLOAD sends it to the user's inbox to finish in TikTok (video.upload). 6 calls a minute per user. |
| `publishes.cancel` | `tiktok.api.publishes.cancel` | `destructive` | Cancels a post that TikTok is still downloading from a URL (`publish_id`), best effort: a download near completion or already processing can't be cancelled (publish_not_cancellable). |
| `publishes.getStatus` | `tiktok.api.publishes.getStatus` | `read` | Reads the state of a post started with videos.post, videos.upload or photos.post (`publish_id`): uploading, downloading, sent to the inbox, posted or failed, with the failure reason, bytes transferred and, once public and moderated, the post ids. 30 calls a minute per user. |
| `users.get` | `tiktok.api.users.get` | `read` | Reads the connected TikTok user's profile: the fields named in `fields` from open_id, union_id, avatar URLs and display_name (user.info.basic), bio, profile link, verified badge and username (user.info.profile), and follower, following, like and video counts (user.info.stats). |
| `videos.list` | `tiktok.api.videos.list` | `read` | Lists the connected user's public videos, newest first, with the fields named in `fields`: up to 20 per page (`max_count`, default 10). Pass the returned `cursor` (Unix milliseconds) while `has_more` is true, or any timestamp to list videos posted before it. Needs video.list. |
| `videos.post` | `tiktok.api.videos.post` | `destructive` | Starts a direct video post to the connected user's profile with a caption, privacy level, interaction settings and disclosure flags. Pass the file as `video` and it is uploaded for you. Posts from unaudited apps are private (SELF_ONLY). 6 calls a minute per user. Needs video.publish. |
| `videos.query` | `tiktok.api.videos.query` | `read` | Reads up to 20 of the connected user's videos by id (`filters.video_ids`) with the fields named in `fields`, after checking they belong to the user; it also renews their cover image URLs, which expire after 6 hours. Needs video.list. |
| `videos.upload` | `tiktok.api.videos.upload` | `destructive` | Sends a video to the connected user's TikTok inbox as a draft: they get a notification and finish the post in TikTok's editor. Pass the file as `video` and it is uploaded for you. At most 5 pending drafts in 24 hours; 6 calls a minute per user. Needs video.upload. |

## Auth

A TikTok user access token by default (2 hours). Use `tiktok({ authType: 'managed' })` to let people sign in with TikTok through Corsair Hub, or `tiktok({ authType: 'oauth_2' })` for your own TikTok app. A `managed` sign-in reads the profile and videos and sends drafts to the user's inbox. It can't post straight to a profile. It is not open to everyone yet, because TikTok is still reviewing the app.

## Webhooks

Handles 6 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/tiktok

## License

Apache-2.0
