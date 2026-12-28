# @corsair-dev/raindrop

Raindrop.io bookmarks, collections, highlights, tags, sharing and backups (49 operations).

## Install

```bash
pnpm add @corsair-dev/raindrop
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `backups.create` | `raindrop.api.backups.create` | `destructive` | Starts a new backup; it takes some time and then appears in backups.list. Raindrop also emails the account owner the HTML export when it is ready. The docs show a text answer ("We will send you email with html export file when it's ready!"); live it answered JSON, `result: true` with that text in `message`. The output is either. Needs approval because it sends an email (R8); the backup can't be deleted through the API. |
| `backups.download` | `raindrop.api.backups.download` | `read` | Downloads one backup as an HTML or CSV file. |
| `backups.list` | `raindrop.api.backups.list` | `read` | Returns the account's backups, newest first, each with its `_id` and `created` date (use the id with backups.download). |
| `collections.acceptInvitation` | `raindrop.api.collections.acceptInvitation` | `destructive` | Joins a shared collection with the secret token from the invitation email. Returns the `role` given. Needs approval because it joins the account to another person's collection (an access change). |
| `collections.create` | `raindrop.api.collections.create` | `write` | Creates a private collection, at the root or under `parent`. Returns it in `item`. Make it public with collections.update. |
| `collections.delete` | `raindrop.api.collections.delete` | `destructive` | Deletes one collection and all its descendants; their raindrops move to Trash. |
| `collections.deleteMany` | `raindrop.api.collections.deleteMany` | `destructive` | Deletes several collections at once; their raindrops move to Trash. Nested collections are not included: list their ids too. |
| `collections.emptyTrash` | `raindrop.api.collections.emptyTrash` | `destructive` | Permanently deletes every raindrop in Trash. |
| `collections.get` | `raindrop.api.collections.get` | `read` | Returns one collection: title, raindrop `count`, cover, parent, view, whether it is public or shared, and access. |
| `collections.getSystemCounts` | `raindrop.api.collections.getSystemCounts` | `read` | Returns the raindrop count of each system collection (`0` all, `-1` Unsorted, `-99` Trash) in `items`, and in `meta` whether the user is Pro, when bookmarks last changed and how many duplicates and broken links there are. |
| `collections.listChildren` | `raindrop.api.collections.listChildren` | `read` | Returns all nested collections (the ones with a parent, `parent.$id`), ordered among siblings by `sort`. |
| `collections.listCollaborators` | `raindrop.api.collections.listCollaborators` | `read` | Returns the people a collection is shared with: user id, name, email (empty for a read-only caller) and role. |
| `collections.listFeaturedCovers` | `raindrop.api.collections.listFeaturedCovers` | `read` | Returns Raindrop's featured cover icon sets, each with PNG URLs. |
| `collections.listRoot` | `raindrop.api.collections.listRoot` | `read` | Returns all root collections (no parent). Their order in the sidebar is in the user's `groups` (user.get). |
| `collections.merge` | `raindrop.api.collections.merge` | `destructive` | Merges the collections `ids` into the collection `to`: their raindrops move there and the merged collections are removed. |
| `collections.removeCollaborator` | `raindrop.api.collections.removeCollaborator` | `destructive` | Removes one person from a shared collection. |
| `collections.removeEmpty` | `raindrop.api.collections.removeEmpty` | `destructive` | Deletes every collection that holds no raindrops and returns how many were removed (`count`). |
| `collections.searchCovers` | `raindrop.api.collections.searchCovers` | `read` | Searches Raindrop's 10,000+ icons for collection covers by word (such as "pokemon"), grouped by source. Returns PNG (and sometimes SVG) URLs. |
| `collections.share` | `raindrop.api.collections.share` | `destructive` | Invites people to a collection: Raindrop emails each address a link to join it with `role`. Ten addresses per call; Raindrop refuses more than 100 pending invitations ("you will be banned if you continue send more"). |
| `collections.unshare` | `raindrop.api.collections.unshare` | `destructive` | For the owner, stops sharing the collection and removes every collaborator. For a member or viewer, removes the signed-in user from the collaborators (leaves the collection). |
| `collections.update` | `raindrop.api.collections.update` | `destructive` | Changes the given fields of one collection: rename, move under another parent, change the view or cover, expand or collapse it, or make it public (`public: true`: the collection and its raindrops are "accessible without authentication by public link"). Returns it in `item`. Needs approval because `public: true` publishes the collection. |
| `collections.updateAll` | `raindrop.api.collections.updateAll` | `write` | Changes every collection at once: `sort` reorders them all (`title` A to Z, `-title` Z to A, `-count` by number of raindrops), `expanded` expands (`true`) or collapses (`false`) them all. |
| `collections.updateCollaboratorRole` | `raindrop.api.collections.updateCollaboratorRole` | `destructive` | Changes a collaborator's access to a shared collection to `member` (write, can invite) or `viewer` (read only). |
| `collections.uploadCover` | `raindrop.api.collections.uploadCover` | `write` | Uploads a PNG, GIF or JPEG as the cover of one collection and returns the collection. |
| `filters.get` | `raindrop.api.filters.get` | `read` | Returns counts to filter a collection by (`0` for all): broken links, duplicates, favorites (`important`), raindrops without tags (`notag`), and each tag, type, domain and creation month with its count. A count of zero is left out (seen live). |
| `highlights.list` | `raindrop.api.highlights.list` | `read` | Returns the highlights of every raindrop, each with its text, color, note, tags and the raindrop's title, link and id (`raindropRef`). Add, change or remove highlights with raindrops.update. |
| `highlights.listInCollection` | `raindrop.api.highlights.listInCollection` | `read` | Returns the highlights of the raindrops in one collection, each with its text, color, note, tags and the raindrop's title, link and id (`raindropRef`). |
| `import.checkUrls` | `raindrop.api.import.checkUrls` | `read` | Tells whether the given URLs are already saved: `ids` lists the raindrops found (empty, with `result: false`, when none are). |
| `import.parseFile` | `raindrop.api.import.parseFile` | `read` | Converts an HTML bookmarks file (Netscape, Pocket or Instapaper format) to JSON folders and bookmarks. Saves nothing: create the raindrops with raindrops.createMany. The docs show `items`, nested folders with their bookmarks. Live (2026-12-08) it answered another shape: an import `_id`, `count` (bookmarks, duplicates, folders, tags, highlights) and `folders` as a flat list, each with its `_id`, `parent` (`null` at the top) and `count`, without the bookmarks. The output accepts both. |
| `import.parseUrl` | `raindrop.api.import.parseUrl` | `read` | Fetches a URL and returns what Raindrop reads from it: title, excerpt, cover media, type and meta (canonical URL, site name, tags). For a URL that fails, `error` and `errorMessage` (such as `url_status_404`) come with a fallback item. |
| `raindrops.create` | `raindrop.api.raindrops.create` | `write` | Saves a new raindrop (bookmark) for `link`. Without `collection` it goes to Unsorted. Send `pleaseParse: {}` to have Raindrop fetch the page's title, description and cover in the background. Returns the new raindrop in `item`. |
| `raindrops.createMany` | `raindrop.api.raindrops.createMany` | `write` | Saves up to 100 raindrops (bookmarks) at once; each item takes the fields of raindrops.create (`link` required). Returns the new raindrops in `items`. |
| `raindrops.delete` | `raindrop.api.raindrops.delete` | `destructive` | Moves one raindrop (bookmark) to Trash; a raindrop already in Trash is deleted permanently. |
| `raindrops.deleteMany` | `raindrop.api.raindrops.deleteMany` | `destructive` | Moves every raindrop of a collection that matches `ids` and/or `search` (all of them when both are left out) to Trash. With collection `-99` (Trash) they are deleted permanently. Returns how many were `modified`. With neither `ids` nor `search` it moves every raindrop in the collection. |
| `raindrops.export` | `raindrop.api.raindrops.export` | `read` | Exports the raindrops of a collection (`0` for all) as a CSV, HTML (Netscape bookmarks) or ZIP file, optionally sorted and filtered with `sort` and `search`. |
| `raindrops.get` | `raindrop.api.raindrops.get` | `read` | Returns one raindrop (bookmark), with its highlights in `item.highlights`. |
| `raindrops.list` | `raindrop.api.raindrops.list` | `read` | Returns the raindrops (bookmarks) of a collection, newest first unless `sort` says otherwise, 50 per page at most. Use collection `0` for every raindrop except Trash, `-1` for Unsorted and `-99` for Trash, and `search` to filter. The answer carries `items`, the total `count` and `collectionId`. |
| `raindrops.suggest` | `raindrop.api.raindrops.suggest` | `read` | Suggests collections (`item.collections`, as `{ "$id" }`) and `item.tags` for a saved raindrop. Pro plan only: a free account gets 403 "pro only" (seen live). |
| `raindrops.suggestForLink` | `raindrop.api.raindrops.suggestForLink` | `read` | Suggests collections (`item.collections`, as `{ "$id" }`) and `item.tags` for a link that is not saved yet. Saves nothing. Pro plan only: a free account gets 403 "pro only" (seen live). |
| `raindrops.update` | `raindrop.api.raindrops.update` | `write` | Changes the given fields of one raindrop (bookmark) and returns it in `item`. Highlights go through this call too: add one with `{ "highlights": [{ "text": "Some quote", "color": "red", "note": "Some note" }] }`, change one with its `_id` and the new fields, and remove one with its `_id` and `"text": ""`. |
| `raindrops.updateMany` | `raindrop.api.raindrops.updateMany` | `destructive` | Changes every raindrop of a collection that matches `ids` and/or `search` (all of them when both are left out): mark or unmark as favorite, append tags or media (`[]` removes all), set the cover (`<screenshot>` for screenshots), or move them with `collection: { "$id": collectionId }`. Returns how many were `modified`. With neither `ids` nor `search` it changes every raindrop in the collection. |
| `raindrops.uploadCover` | `raindrop.api.raindrops.uploadCover` | `write` | Uploads a PNG, GIF or JPEG as the cover of one raindrop and returns it with the new `cover` and `media`. |
| `raindrops.uploadFile` | `raindrop.api.raindrops.uploadFile` | `write` | Uploads a file (an image, PDF or other supported format) as a new raindrop, in `collectionId` or Unsorted. Raindrop answers 400 `file_invalid` for an unsupported format and `file_size_limit` past the account's upload space (see `files` on user.get). The plugin sends `collectionId` ahead of the file: Raindrop ignores fields after it (seen live). |
| `tags.deleteMany` | `raindrop.api.tags.deleteMany` | `destructive` | Removes the given tags from every raindrop, or only in one collection. |
| `tags.list` | `raindrop.api.tags.list` | `read` | Returns the tags used in a collection, or in every collection with `0`, each with its raindrop count (`{ "_id": "tag name", "count": 1 }`). |
| `tags.rename` | `raindrop.api.tags.rename` | `destructive` | Renames tags on every raindrop: one tag in `tags` is renamed to `replace`; several are merged into `replace`. Use a collection id to change only that collection, or `0` for all. Merging into an existing tag cannot be undone. |
| `user.get` | `raindrop.api.user.get` | `read` | Returns the signed-in user: name, email, Pro status and expiry, upload space used this month, settings (`config`) and the sidebar `groups`, which list the root collection ids in order. |
| `user.getById` | `raindrop.api.user.getById` | `read` | Returns the public details of a Raindrop user: id, full name, username (`name`), avatar, Pro status and registration date. The docs call the path value a name; it is the numeric user id (seen live: `/user/32` answers, a username answers 404), as in `creatorRef._id` or a collaborator's `_id`. |
| `user.update` | `raindrop.api.user.update` | `write` | Changes the signed-in user's name, settings (`config`) or sidebar `groups`, and returns the user. `groups` replaces the whole list: send every group, each with its collection ids in order. |

## Auth

A Raindrop.io test token by default, which reaches only the account that made it. Use `raindrop({ authType: 'managed' })` to let people sign in with Raindrop.io through Corsair Hub, or `raindrop({ authType: 'oauth_2' })` for your own Raindrop.io app.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/raindrop

## License

Apache-2.0
