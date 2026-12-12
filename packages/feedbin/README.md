# @corsair-dev/feedbin

Manage Feedbin subscriptions, entries, tags, saved searches, and OPML imports.

## Install

```bash
pnpm add @corsair-dev/feedbin
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.verify` | `feedbin.api.account.verify` | `read` | Verify the connected Feedbin credentials using the authentication status. |
| `entries.get` | `feedbin.api.entries.get` | `read` | Read one entry and request original, enclosure, or diff metadata when needed. |
| `entries.list` | `feedbin.api.entries.list` | `read` | Retrieve a page of account entries. Repeat the same filters with nextPage to continue. A conditional request can return notModified. |
| `entries.listByFeed` | `feedbin.api.entries.listByFeed` | `read` | Retrieve a page of entries for a single subscribed feed, optionally limiting the date or reading state. |
| `feeds.get` | `feedbin.api.feeds.get` | `read` | Read feed metadata by its feed ID. |
| `icons.list` | `feedbin.api.icons.list` | `read` | List icons for the account subscriptions. |
| `imports.create` | `feedbin.api.imports.create` | `destructive` | Submit an OPML document and return the import ID for status polling. |
| `imports.get` | `feedbin.api.imports.get` | `read` | Read an OPML import and the pending, complete, or failed status of its entries. |
| `imports.list` | `feedbin.api.imports.list` | `read` | List OPML imports and whether they have finished. |
| `pages.create` | `feedbin.api.pages.create` | `destructive` | Save an article URL as an entry. The title is used if Feedbin cannot find a title. |
| `pages.delete` | `feedbin.api.pages.delete` | `destructive` | Remove the saved page with the specified entry ID. |
| `recentlyReadEntries.list` | `feedbin.api.recentlyReadEntries.list` | `read` | List recently read entries by entry ID. |
| `recentlyReadEntries.record` | `feedbin.api.recentlyReadEntries.record` | `destructive` | Record the entries in the recently-read history. The response contains the IDs that were changed. |
| `savedSearches.create` | `feedbin.api.savedSearches.create` | `destructive` | Create a saved search with a name and query. |
| `savedSearches.delete` | `feedbin.api.savedSearches.delete` | `destructive` | Remove the selected saved search. |
| `savedSearches.list` | `feedbin.api.savedSearches.list` | `read` | List the saved search definitions. |
| `savedSearches.results` | `feedbin.api.savedSearches.results` | `read` | Page through matching entry IDs or retrieve the full matching entries. |
| `savedSearches.update` | `feedbin.api.savedSearches.update` | `destructive` | Change the name or query of a saved search. |
| `starredEntries.list` | `feedbin.api.starredEntries.list` | `read` | List starred entries by entry ID. |
| `starredEntries.star` | `feedbin.api.starredEntries.star` | `destructive` | Star the entry IDs. The response contains the IDs that were changed. |
| `starredEntries.unstar` | `feedbin.api.starredEntries.unstar` | `destructive` | Remove the stars from the entry IDs. The response contains the IDs that were changed. |
| `subscriptions.create` | `feedbin.api.subscriptions.create` | `destructive` | Subscribe to a feed by URL or look up feed choices by hostname or search text. Multiple candidates are returned as a list. |
| `subscriptions.delete` | `feedbin.api.subscriptions.delete` | `destructive` | Remove a subscription by its subscription ID. |
| `subscriptions.get` | `feedbin.api.subscriptions.get` | `read` | Read the subscription with the specified subscription ID. |
| `subscriptions.list` | `feedbin.api.subscriptions.list` | `read` | List subscriptions and optionally return feed metadata from extended mode. |
| `subscriptions.update` | `feedbin.api.subscriptions.update` | `destructive` | Change the display title of an existing subscription. |
| `taggings.create` | `feedbin.api.taggings.create` | `destructive` | Tag a feed. For an existing association, read the returned ID. |
| `taggings.delete` | `feedbin.api.taggings.delete` | `destructive` | Remove a tag association without altering other associations. |
| `taggings.get` | `feedbin.api.taggings.get` | `read` | Read a specific tag association. |
| `taggings.list` | `feedbin.api.taggings.list` | `read` | List feed-to-tag associations. |
| `tags.delete` | `feedbin.api.tags.delete` | `destructive` | Delete a tag and return the remaining associations. |
| `tags.rename` | `feedbin.api.tags.rename` | `destructive` | Rename a tag and return the resulting associations. |
| `unreadEntries.list` | `feedbin.api.unreadEntries.list` | `read` | List unread entries by entry ID. |
| `unreadEntries.markRead` | `feedbin.api.unreadEntries.markRead` | `destructive` | Mark the entry IDs as read. The response contains the IDs that were changed. |
| `unreadEntries.markUnread` | `feedbin.api.unreadEntries.markUnread` | `destructive` | Mark the entry IDs as unread. The response contains the IDs that were changed. |
| `updatedEntries.list` | `feedbin.api.updatedEntries.list` | `read` | List updated entries by entry ID. |
| `updatedEntries.markRead` | `feedbin.api.updatedEntries.markRead` | `destructive` | Acknowledge the specified updated entry IDs. The response contains the IDs that were changed. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/feedbin

## License

Apache-2.0
