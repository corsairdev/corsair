# @corsair-dev/instapaper

Save articles, organize them in folders and tags, and read their text and highlights in Instapaper.

## Install

```bash
pnpm add @corsair-dev/instapaper
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `instapaper.api.account.get` | `read` | Read the signed-in account and whether it has Premium. |
| `bookmarks.delete` | `instapaper.api.bookmarks.delete` | `destructive` | Delete a saved article for good. To only put it away, move it to the archive with bookmarks.move. |
| `bookmarks.getContent` | `instapaper.api.bookmarks.getContent` | `read` | Read the text of a saved article as HTML, with its author and word count. For a sign-in to an app that someone else registered, it needs an Instaparser key on the connection and uses its credits. Instapaper licenses this text for the person who saved it, not for republishing. |
| `bookmarks.like` | `instapaper.api.bookmarks.like` | `write` | Like an article. Instapaper does not say whether likes show on a public profile. Automations the person set up, such as in IFTTT, can run on it. |
| `bookmarks.list` | `instapaper.api.bookmarks.list` | `read` | List saved articles in the home list, the archive, the liked list, a folder or a tag. total counts the whole section: raise offset until you have them all. |
| `bookmarks.listChanges` | `instapaper.api.bookmarks.listChanges` | `read` | List what was saved, changed or deleted anywhere in the account since a time. Raise offset by the bookmarks plus deleted_ids you got, until a page holds fewer than limit. |
| `bookmarks.move` | `instapaper.api.bookmarks.move` | `write` | Move an article to the archive, back to the home list, or into a folder. It refuses a public folder: bookmarks.publish does that. Automations the person set up, such as in IFTTT, can run on it. |
| `bookmarks.parseHtml` | `instapaper.api.bookmarks.parseHtml` | `write` | Turn HTML you have for a saved article into clean text. Instapaper does not say whether it keeps the result. For a sign-in to an app that someone else registered, it needs an Instaparser key on the connection and uses its credits. |
| `bookmarks.publish` | `instapaper.api.bookmarks.publish` | `destructive` | Move an article into a public folder. Anyone can then see it on the person's public profile, a private text included. Automations the person set up, such as in IFTTT, can run on it. |
| `bookmarks.save` | `instapaper.api.bookmarks.save` | `write` | Save an article by its address. One that is already saved is updated with what you send and moves to the top of the list. It refuses a public folder: bookmarks.publish does that. Automations the person set up, such as in IFTTT, can run on it. Save only what the person asked for: Instapaper's terms bar apps from adding articles on their own, such as from a feed. |
| `bookmarks.savePrivate` | `instapaper.api.bookmarks.savePrivate` | `write` | Save a text that has no public address, such as an email or a report, as HTML. It refuses a public folder: bookmarks.publish does that. Automations the person set up, such as in IFTTT, can run on it. Save only what the person asked for: Instapaper's terms bar apps from adding articles on their own, such as from a feed. |
| `bookmarks.unlike` | `instapaper.api.bookmarks.unlike` | `write` | Take the like off an article. |
| `bookmarks.update` | `instapaper.api.bookmarks.update` | `write` | Change the title, description or reading progress of a saved article. What you leave out stays as it is. An article in a public folder shows the change on the profile. |
| `bookmarks.updateTags` | `instapaper.api.bookmarks.updateTags` | `write` | Add tags to an article or take them off. Tags you leave out stay. The reply lists all tags of the article. Automations the person set up, such as in IFTTT, can run on it. |
| `bookmarks.uploadFile` | `instapaper.api.bookmarks.uploadFile` | `write` | Save a plain text or Markdown file of up to 5 MB to read later. It needs Instapaper Premium. A file that is already saved moves to the folder you name instead of being saved twice. It refuses a public folder: bookmarks.publish does that. Automations the person set up, such as in IFTTT, can run on it. |
| `folders.create` | `instapaper.api.folders.create` | `write` | Create a folder. Its title must be new. |
| `folders.delete` | `instapaper.api.folders.delete` | `destructive` | Delete a folder. Its articles move back to the home list. |
| `folders.list` | `instapaper.api.folders.list` | `read` | List the folders in the person's own order. Home, archive and liked are sections of bookmarks.list, not folders. |
| `folders.reorder` | `instapaper.api.folders.reorder` | `write` | Put folders in another order. Folders you leave out keep their position, and unknown ones are skipped. |
| `highlights.create` | `instapaper.api.highlights.create` | `write` | Highlight a passage in an article, with a note if you like. Accounts without Premium get five a month. Automations the person set up, such as in IFTTT, can run on it. |
| `highlights.delete` | `instapaper.api.highlights.delete` | `destructive` | Delete a highlight and its note for good. |
| `highlights.list` | `instapaper.api.highlights.list` | `read` | List the passages highlighted in an article, with their notes. |
| `tags.create` | `instapaper.api.tags.create` | `write` | Create a tag. Its name must be new. |
| `tags.list` | `instapaper.api.tags.list` | `read` | List the tags, with how many articles have each. |
| `tags.rename` | `instapaper.api.tags.rename` | `write` | Rename a tag on every article that has it. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/instapaper

## License

Apache-2.0
