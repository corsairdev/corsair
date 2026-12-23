# @corsair-dev/mastodon

Read Mastodon.social feeds, publish and schedule posts, manage bookmarks, notifications, relationships, filters and lists.

## Install

```bash
pnpm add @corsair-dev/mastodon
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.authorizeRequest` | `mastodon.api.accounts.authorizeRequest` | `destructive` | Authorize an incoming follow request. |
| `accounts.block` | `mastodon.api.accounts.block` | `destructive` | Block an account and sever follows. |
| `accounts.blocked` | `mastodon.api.accounts.blocked` | `read` | Read blocked accounts. |
| `accounts.follow` | `mastodon.api.accounts.follow` | `destructive` | Follow an account or send a follow request. |
| `accounts.followers` | `mastodon.api.accounts.followers` | `read` | Read the followers list for an account. |
| `accounts.following` | `mastodon.api.accounts.following` | `read` | Read the following list for an account. |
| `accounts.get` | `mastodon.api.accounts.get` | `read` | Read a profile by its local account ID. |
| `accounts.lookup` | `mastodon.api.accounts.lookup` | `read` | Look up a local or federated handle known to the server. |
| `accounts.mute` | `mastodon.api.accounts.mute` | `write` | Hide posts from an account. |
| `accounts.muted` | `mastodon.api.accounts.muted` | `read` | Read muted accounts. |
| `accounts.rejectRequest` | `mastodon.api.accounts.rejectRequest` | `destructive` | Reject an incoming follow request. |
| `accounts.relationships` | `mastodon.api.accounts.relationships` | `read` | Read your relationship to one or more accounts. |
| `accounts.removeFromFollowers` | `mastodon.api.accounts.removeFromFollowers` | `destructive` | Remove an account from your followers. |
| `accounts.requests` | `mastodon.api.accounts.requests` | `read` | Read incoming follow requests. |
| `accounts.search` | `mastodon.api.accounts.search` | `read` | Find matching accounts, optionally among accounts you follow. |
| `accounts.statuses` | `mastodon.api.accounts.statuses` | `read` | Read posts by one account, optionally filtering media, replies and boosts. |
| `accounts.unblock` | `mastodon.api.accounts.unblock` | `write` | Unblock an account. |
| `accounts.unfollow` | `mastodon.api.accounts.unfollow` | `destructive` | Stop following an account. |
| `accounts.unmute` | `mastodon.api.accounts.unmute` | `write` | Resume seeing posts from an account. |
| `accounts.update` | `mastodon.api.accounts.update` | `write` | Update the display name, biography, privacy or discovery settings of your profile. |
| `accounts.verify` | `mastodon.api.accounts.verify` | `read` | Verify the signed-in user and retrieve their profile. |
| `filters.create` | `mastodon.api.filters.create` | `write` | Create a content filter with contexts and keywords. |
| `filters.delete` | `mastodon.api.filters.delete` | `destructive` | Delete a content filter. |
| `filters.get` | `mastodon.api.filters.get` | `read` | Read a filter with keywords and individual posts. |
| `filters.list` | `mastodon.api.filters.list` | `read` | Read all active and expired filters. |
| `filters.update` | `mastodon.api.filters.update` | `destructive` | Update a content filter. A keyword marked _destroy removes that rule. |
| `lists.accounts` | `mastodon.api.lists.accounts` | `read` | Read members of a list. |
| `lists.addAccounts` | `mastodon.api.lists.addAccounts` | `write` | Add list members by account ID. |
| `lists.create` | `mastodon.api.lists.create` | `write` | Create a list of accounts. |
| `lists.delete` | `mastodon.api.lists.delete` | `destructive` | Permanently delete a list. |
| `lists.get` | `mastodon.api.lists.get` | `read` | Read one list. |
| `lists.list` | `mastodon.api.lists.list` | `read` | Read your lists. |
| `lists.removeAccounts` | `mastodon.api.lists.removeAccounts` | `destructive` | Remove list members by account ID. |
| `lists.update` | `mastodon.api.lists.update` | `write` | Update a list of accounts. |
| `notifications.clear` | `mastodon.api.notifications.clear` | `destructive` | Clear all notifications from your account. |
| `notifications.dismiss` | `mastodon.api.notifications.dismiss` | `destructive` | Permanently dismiss one notification. |
| `notifications.get` | `mastodon.api.notifications.get` | `read` | Read one notification. |
| `notifications.list` | `mastodon.api.notifications.list` | `read` | Read individual notifications filtered by account or event types. |
| `notifications.unread` | `mastodon.api.notifications.unread` | `read` | Count unread notifications up to the requested limit. |
| `polls.get` | `mastodon.api.polls.get` | `read` | Read poll options and available results. |
| `polls.vote` | `mastodon.api.polls.vote` | `destructive` | Submit zero-based option indices as your vote. |
| `scheduled.create` | `mastodon.api.scheduled.create` | `destructive` | Schedule publication at least five minutes in the future. |
| `scheduled.delete` | `mastodon.api.scheduled.delete` | `destructive` | Cancel a scheduled post. |
| `scheduled.get` | `mastodon.api.scheduled.get` | `read` | Read a scheduled post. |
| `scheduled.list` | `mastodon.api.scheduled.list` | `read` | Read your queue of scheduled posts. |
| `scheduled.reschedule` | `mastodon.api.scheduled.reschedule` | `destructive` | Change a scheduled publication time. |
| `search.all` | `mastodon.api.search.all` | `read` | Search posts, hashtags and accounts on this server. |
| `server.directory` | `mastodon.api.server.directory` | `read` | Browse accounts opted into discovery. |
| `server.emojis` | `mastodon.api.server.emojis` | `read` | Read available custom emoji. |
| `server.instance` | `mastodon.api.server.instance` | `read` | Inspect server version, capabilities and upload limits. |
| `server.rules` | `mastodon.api.server.rules` | `read` | Read the server’s published rules. |
| `statuses.bookmark` | `mastodon.api.statuses.bookmark` | `write` | Bookmark a post. |
| `statuses.boost` | `mastodon.api.statuses.boost` | `destructive` | Boost a post. |
| `statuses.boostedBy` | `mastodon.api.statuses.boostedBy` | `read` | Read accounts that boosted a post. |
| `statuses.context` | `mastodon.api.statuses.context` | `read` | Read a post’s ancestors and replies. |
| `statuses.create` | `mastodon.api.statuses.create` | `destructive` | Publish a post, reply or poll. Reuse the idempotency key for the same submission. |
| `statuses.delete` | `mastodon.api.statuses.delete` | `destructive` | Delete your post and return its source text. |
| `statuses.favourite` | `mastodon.api.statuses.favourite` | `destructive` | Favourite a post. |
| `statuses.favouritedBy` | `mastodon.api.statuses.favouritedBy` | `read` | Read accounts that favourited a post. |
| `statuses.get` | `mastodon.api.statuses.get` | `read` | Read one visible post by local status ID. |
| `statuses.history` | `mastodon.api.statuses.history` | `read` | Read the edit history of a post. |
| `statuses.mute` | `mastodon.api.statuses.mute` | `write` | Mute notifications for a post. |
| `statuses.pin` | `mastodon.api.statuses.pin` | `destructive` | Pin a post. |
| `statuses.source` | `mastodon.api.statuses.source` | `read` | Retrieve editable text for your own post. |
| `statuses.unbookmark` | `mastodon.api.statuses.unbookmark` | `write` | Remove the bookmark for a post. |
| `statuses.unboost` | `mastodon.api.statuses.unboost` | `destructive` | Undo your boost of a post. |
| `statuses.unfavourite` | `mastodon.api.statuses.unfavourite` | `write` | Remove your favourite from a post. |
| `statuses.unmute` | `mastodon.api.statuses.unmute` | `write` | Resume notifications for a post. |
| `statuses.unpin` | `mastodon.api.statuses.unpin` | `write` | Unpin a post. |
| `statuses.update` | `mastodon.api.statuses.update` | `destructive` | Edit a published post. |
| `tags.follow` | `mastodon.api.tags.follow` | `write` | Follow a hashtag. |
| `tags.followed` | `mastodon.api.tags.followed` | `read` | Read hashtags you follow. |
| `tags.get` | `mastodon.api.tags.get` | `read` | Read a hashtag and its usage history. |
| `tags.unfollow` | `mastodon.api.tags.unfollow` | `write` | Unfollow a hashtag. |
| `timelines.bookmarks` | `mastodon.api.timelines.bookmarks` | `read` | Read your bookmarks. |
| `timelines.favourites` | `mastodon.api.timelines.favourites` | `read` | Read your favourites. |
| `timelines.home` | `mastodon.api.timelines.home` | `read` | Read your home feed. |
| `timelines.list` | `mastodon.api.timelines.list` | `read` | Read a list timeline. |
| `timelines.public` | `mastodon.api.timelines.public` | `read` | Read the public feed where the server permits it. |
| `timelines.tag` | `mastodon.api.timelines.tag` | `read` | Read posts containing a hashtag. |
| `trends.links` | `mastodon.api.trends.links` | `read` | Read trending links. |
| `trends.statuses` | `mastodon.api.trends.statuses` | `read` | Read trending statuses. |
| `trends.tags` | `mastodon.api.trends.tags` | `read` | Read trending tags. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mastodon

## License

Apache-2.0
