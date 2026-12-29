# @corsair-dev/threads

Publish, read, search and moderate Threads posts and replies, and read profile, post and account insights through the Threads API.

## Install

```bash
pnpm add @corsair-dev/threads
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `containers.create` | `threads.api.containers.create` | `destructive` | Creates a media container for a text, image, video or carousel post, a reply (`reply_to_id`) or a quote (`quote_post_id`), with optional polls, spoilers, text attachments, GIFs, topic tags, location tags and reply controls. Publish it with containers.publish; with `auto_publish_text` a text post is published at once. Each type needs its payload: `text` for TEXT, `image_url` for IMAGE, `video_url` for VIDEO and `children` (2 to 20 item containers) for CAROUSEL. `crossreshare_to_ig` needs threads_share_to_instagram, which is not in the default scopes. |
| `containers.get` | `threads.api.containers.get` | `read` | Reads a media container's publishing status: IN_PROGRESS, FINISHED, PUBLISHED, ERROR (with `error_message`) or EXPIRED (not published within 24 hours). Meta recommends checking once a minute for no more than 5 minutes. |
| `containers.publish` | `threads.api.containers.publish` | `destructive` | Publishes a media container created with containers.create and returns the new post's id. Profiles can publish 250 posts and 1,000 replies in a rolling 24-hour window (users.getPublishingLimit reads the usage); Meta suggests waiting about 30 seconds after creating a container before publishing it. Needs threads_content_publish. |
| `insights.getMedia` | `threads.api.insights.getMedia` | `read` | Reads a post's metrics: views, likes, replies, reposts, quotes and shares (`metric`, comma-separated). |
| `insights.getUser` | `threads.api.insights.getUser` | `read` | Reads the user's account metrics: views, likes, replies, reposts, quotes, clicks, followers_count and follower demographics (100 followers or more), optionally between `since` and `until`. |
| `locations.get` | `threads.api.locations.get` | `read` | Reads a location by id: name, address, city, country, postal code and coordinates. |
| `locations.search` | `threads.api.locations.search` | `read` | Searches locations to tag in a post by text (`q`), by `latitude` and `longitude` together, or both. A profile can run 500 location searches in a rolling 24-hour window. Needs threads_location_tagging; with standard access Meta answers a fixed search ("Menlo Park") instead of the query. |
| `oembed.get` | `threads.api.oembed.get` | `read` | Returns embed HTML for a public Threads post or profile URL (`https://www.threads.com/@{username}/post/{shortcode}` or the profile link), with an optional `maxwidth` between 320 and 658 pixels. |
| `posts.delete` | `threads.api.posts.delete` | `destructive` | Deletes one of the user's posts and returns `{ success, deleted_id }`. A profile can delete 100 posts in a rolling 24-hour window. Needs threads_delete. |
| `posts.get` | `threads.api.posts.get` | `read` | Reads one Threads post, reply or repost by id: text, media type and URL, permalink, owner, timestamp, quote and reply flags, poll, topic tag, location and the other fields named in `fields`. |
| `posts.repost` | `threads.api.posts.repost` | `destructive` | Reposts a Threads post to the user's profile and returns the repost's id. Needs threads_content_publish; without advanced access an app can only act for its Threads testers. |
| `posts.search` | `threads.api.posts.search` | `read` | Searches public Threads posts by keyword (`search_mode=KEYWORD`) or topic tag (`TAG`), ranked by `search_type` TOP or RECENT, optionally filtered by media type, author username or date range. Search results leave out `owner`. A user can send 2,200 queries in a rolling 24-hour window. Needs threads_keyword_search; under standard access it only returns the user's own posts. |
| `profiles.listPosts` | `threads.api.profiles.listPosts` | `read` | Lists the public posts of a Threads profile by username, with cursor paging and an optional date range. Needs threads_profile_discovery; under standard access it only reads official Meta accounts such as @meta and @threads. |
| `profiles.lookup` | `threads.api.profiles.lookup` | `read` | Looks up a public Threads profile by username: name, biography, verification, follower count and engagement totals. A user can send 1,000 profile discovery requests in a rolling 24-hour window. Needs threads_profile_discovery; under standard access it only reads official Meta accounts such as @meta and @threads. |
| `replies.list` | `threads.api.replies.list` | `read` | Lists the top-level replies to a post, newest first (`reverse=false` for oldest first), with cursor paging: send `before` or `after`, not both. |
| `replies.listConversation` | `threads.api.replies.listConversation` | `read` | Lists every reply in a post's conversation, nested replies included, as one flattened list with cursor paging: send `before` or `after`, not both. |
| `replies.listPending` | `threads.api.replies.listPending` | `read` | Lists the pending and ignored replies on a post created with `enable_reply_approvals`, each with its `reply_approval_status`. `approval_status` keeps only one kind. Page with `before` or `after`, not both. |
| `replies.reviewPending` | `threads.api.replies.reviewPending` | `destructive` | Approves (`approve: true`) a pending reply, which makes it public, or ignores it (`approve: false`). |
| `replies.setHidden` | `threads.api.replies.setHidden` | `write` | Hides (`hide: true`) or unhides (`hide: false`) a reply to one of the user's posts. |
| `tokens.debug` | `threads.api.tokens.debug` | `read` | Inspects an access token issued by the same app: whether it is an app or user token, the app, validity, scopes, user id, and when the token and the app's data access expire. |
| `users.get` | `threads.api.users.get` | `read` | Reads the connected user's Threads profile: id, username, name, profile picture, biography and verification. Only the app-scoped user (the token's owner, or `me`) can be read; use profiles.lookup for other public profiles. |
| `users.getPublishingLimit` | `threads.api.users.getPublishingLimit` | `read` | Reads the user's usage against Threads' rolling 24-hour quotas: posts (`quota_usage`/`config`), replies, deletes and location searches, each with its total and window. |
| `users.listGhostPosts` | `threads.api.users.listGhostPosts` | `read` | Lists the user's ghost posts (text posts archived automatically after 24 hours) with their `ghost_post_status`, ACTIVE or ARCHIVED. |
| `users.listMentions` | `threads.api.users.listMentions` | `read` | Lists public posts that mention the user, with cursor paging and an optional date range. Under standard access it only returns mentions by Threads testers of the app. |
| `users.listReplies` | `threads.api.users.listReplies` | `read` | Lists the replies the user wrote, newest first, with cursor paging and an optional date range. |
| `users.listThreads` | `threads.api.users.listThreads` | `read` | Lists the posts the user created, newest first, with cursor paging (`before`/`after`), an optional `since`/`until` date range and `limit` (default 25, max 100). `fields` picks the media fields returned. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

With managed OAuth, Corsair Hub swaps the one-hour sign-in token for a 60-day token and extends it through Hub, so the plugin needs no app secret. Your own Threads app connected through Hub works the same way, since Hub keeps its secret. A token that goes 60 days without a call can't be extended, and the account has to sign in again. Self-hosted with the app secret in the runtime, the plugin swaps and extends the token itself.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/threads

## License

Apache-2.0
