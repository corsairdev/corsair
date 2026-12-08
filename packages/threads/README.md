# @corsair-dev/threads

Publish, read, search and moderate Threads posts and replies, and read profile, post and account insights through the Threads API.

## Install

```bash
pnpm add @corsair-dev/threads
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `containers.create` | `threads.api.containers.create` | `destructive` | Create a Threads media container. |
| `containers.get` | `threads.api.containers.get` | `read` | Get a media container's publishing status. |
| `containers.publish` | `threads.api.containers.publish` | `destructive` | Publish a Threads media container. |
| `insights.getMedia` | `threads.api.insights.getMedia` | `read` | Get a post's insights. |
| `insights.getUser` | `threads.api.insights.getUser` | `read` | Get a user's insights. |
| `locations.get` | `threads.api.locations.get` | `read` | Get a location in Threads. |
| `locations.search` | `threads.api.locations.search` | `read` | Search locations to tag. |
| `oembed.get` | `threads.api.oembed.get` | `read` | Get embed HTML for a post or profile. |
| `posts.delete` | `threads.api.posts.delete` | `destructive` | Delete a Threads post. |
| `posts.get` | `threads.api.posts.get` | `read` | Get a Threads media object. |
| `posts.repost` | `threads.api.posts.repost` | `destructive` | Repost a Threads post. |
| `posts.search` | `threads.api.posts.search` | `read` | Search public Threads posts by keyword or topic tag. |
| `profiles.listPosts` | `threads.api.profiles.listPosts` | `read` | List a public profile's posts. |
| `profiles.lookup` | `threads.api.profiles.lookup` | `read` | Look up a public Threads profile. |
| `replies.list` | `threads.api.replies.list` | `read` | List top-level replies to a post. |
| `replies.listConversation` | `threads.api.replies.listConversation` | `read` | List all replies to a post, flattened. |
| `replies.listPending` | `threads.api.replies.listPending` | `read` | List pending replies to a post. |
| `replies.reviewPending` | `threads.api.replies.reviewPending` | `destructive` | Approve or ignore a pending reply. |
| `replies.setHidden` | `threads.api.replies.setHidden` | `write` | Hide or unhide a reply. |
| `tokens.debug` | `threads.api.tokens.debug` | `read` | Inspect an access token. |
| `users.get` | `threads.api.users.get` | `read` | Get a Threads user's profile. |
| `users.getPublishingLimit` | `threads.api.users.getPublishingLimit` | `read` | Get a user's publishing quota usage. |
| `users.listGhostPosts` | `threads.api.users.listGhostPosts` | `read` | List a user's ghost posts. |
| `users.listMentions` | `threads.api.users.listMentions` | `read` | List posts that mention a user. |
| `users.listReplies` | `threads.api.users.listReplies` | `read` | List a user's replies. |
| `users.listThreads` | `threads.api.users.listThreads` | `read` | List a user's Threads posts. |

## Auth

Auth: API key, OAuth 2.0 (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/threads

## License

Apache-2.0
