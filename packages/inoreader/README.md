# @corsair-dev/inoreader

Follow feeds, read and tag articles, and keep folders tidy in Inoreader.

## Install

```bash
pnpm add @corsair-dev/inoreader
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `inoreader.api.account.get` | `read` | Read the signed-in Inoreader user. |
| `articles.broadcast` | `inoreader.api.articles.broadcast` | `destructive` | Broadcast an article from your Inoreader account, so that others can see it. articles.updateTags can remove the broadcast tag again. |
| `articles.list` | `inoreader.api.articles.list` | `read` | Read the articles of a feed, a folder, a tag or everything you follow, with their text as HTML. Pass continuation back for the next page, until it is missing. Counts against the daily limit of your Inoreader app, 100 reads by default. |
| `articles.listIds` | `inoreader.api.articles.listIds` | `read` | List only the IDs of articles, up to 1,000 at a time. Use it to compare or count, since it is much lighter than articles.list. |
| `articles.markAllRead` | `inoreader.api.articles.markAllRead` | `destructive` | Mark every article of a feed, folder or tag as read, up to the time the list was last loaded. The API has no way back. |
| `articles.updateTags` | `inoreader.api.articles.updateTags` | `write` | Add a tag to articles or take one off. The read, starred and like tags mark articles as read, star them or like them. Rules and automations that watch a tag, such as in IFTTT, can run, and a team tag is shared with the team. |
| `feedOrder.list` | `inoreader.api.feedOrder.list` | `read` | Read the order of feeds and folders. The value of subscription-ordering is a row of 8-character sort IDs, which feeds.list and tags.list explain. user/-/state/com.google/root is the top level. |
| `feedOrder.set` | `inoreader.api.feedOrder.set` | `write` | Save the order of the feeds and folders in a folder, or at the top level. The list replaces the saved order, so read it first with feedOrder.list and send every sort ID. |
| `feeds.follow` | `inoreader.api.feeds.follow` | `write` | Follow a feed by its address. numResults is 1 when you follow it, also when you already did, and 0 when Inoreader could not add it. |
| `feeds.followInFolder` | `inoreader.api.feeds.followInFolder` | `write` | Follow a feed and give it a title or a folder in the same step. |
| `feeds.list` | `inoreader.api.feeds.list` | `read` | List the feeds you follow with their folders. team_assets also lists team channels. |
| `feeds.unfollow` | `inoreader.api.feeds.unfollow` | `destructive` | Stop following a feed. It leaves your folders, and its articles leave your list. |
| `feeds.update` | `inoreader.api.feeds.update` | `write` | Rename a feed, put it in a folder or take it out of one. It stays in its other folders. |
| `tags.delete` | `inoreader.api.tags.delete` | `destructive` | Delete a folder, a tag or an active search, shared ones of a team included. Inoreader does not say what happens to the feeds inside a folder. |
| `tags.list` | `inoreader.api.tags.list` | `read` | List the folders, tags and active searches. counts adds how many unread articles each has. |
| `tags.rename` | `inoreader.api.tags.rename` | `write` | Rename a folder or tag. Choose a name you do not use yet: Inoreader does not say what happens to the other one. |
| `unreadCounts.list` | `inoreader.api.unreadCounts.list` | `read` | Count the unread articles of each feed, folder and tag. The reading-list stream is the total. A count equal to max means that many or more. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/inoreader

## License

Apache-2.0
