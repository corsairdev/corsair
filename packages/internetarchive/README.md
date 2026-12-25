# @corsair-dev/internetarchive

Search the Internet Archive, read items and archived web pages, save pages to the Wayback Machine, and upload and edit your own items.

## Install

```bash
pnpm add @corsair-dev/internetarchive
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.checkUploads` | `internetarchive.api.account.checkUploads` | `read` | Check whether the Archive takes uploads and deletions now. over_limit 1 means they would be turned away as busy. detail may change its shape. |
| `account.get` | `internetarchive.api.account.get` | `read` | Read the account the keys belong to. |
| `files.delete` | `internetarchive.api.files.delete` | `destructive` | Delete one file of an item of your own. There is no way back when keep_old_version is false. Copies that others downloaded stay. After an unclear answer, look with files.list first: a new file that someone uploaded under this name since then would be deleted too. |
| `files.download` | `internetarchive.api.files.download` | `read` | Download one file of an item, up to 50 MB. files.list has the names. The full text of a scanned book is in the file that ends in _djvu.txt. Files of a restricted item, such as a book to borrow, are refused. For a larger file, give the person https://archive.org/download/identifier/name. |
| `files.list` | `internetarchive.api.files.list` | `read` | List the files of an item with format, size and checksums. files.download takes the name. Without start and count it returns every file, which can be thousands. |
| `files.updateMetadata` | `internetarchive.api.files.updateMetadata` | `destructive` | Change the public description of one file in your own item, such as its title or track. The file itself stays the same. |
| `files.upload` | `internetarchive.api.files.upload` | `destructive` | Add a file, up to 100 MB, to an item of your own. Everyone can download it. A file with the same name is replaced. The change can take some minutes to show. A large file can take longer than a call may last: then look with files.list before you send it again. |
| `items.checkIdentifier` | `internetarchive.api.items.checkIdentifier` | `read` | Check whether an identifier is free for a new item. code is available, not_available or invalid. |
| `items.count` | `internetarchive.api.items.count` | `read` | Count the items that match a search, without reading them. |
| `items.create` | `internetarchive.api.items.create` | `destructive` | Create an item and upload its first file, up to 100 MB. Everyone can see and download it at once. The identifier is checked just before the upload, and nothing is sent when it is not free. The page can take some minutes to appear. A large file can take longer than a call may last: then look with files.list before you send it again. |
| `items.delete` | `internetarchive.api.items.delete` | `destructive` | Delete your own item with all its files. There is no way back. To take it offline and keep it, use items.hide. |
| `items.derive` | `internetarchive.api.items.derive` | `destructive` | Make the other formats of your own item again, such as searchable text, thumbnails or smaller videos. It can run for a long time. |
| `items.get` | `internetarchive.api.items.get` | `read` | Read everything about one item: its description, files, reviews, size and pending changes. This can be long. uploader is the email address of the account that uploaded it, so repeat it only when asked. For the description alone use items.getMetadata, for files alone files.list. |
| `items.getMetadata` | `internetarchive.api.items.getMetadata` | `read` | Read the description of an item: title, creator, date, subjects, collections, language and licence. uploader is the email address of the account that uploaded it, so repeat it only when asked. |
| `items.hide` | `internetarchive.api.items.hide` | `destructive` | Take your own item offline. Nobody can open it, you included, and search and metadata no longer show it. items.unhide brings it back. |
| `items.rename` | `internetarchive.api.items.rename` | `destructive` | Give your own item another identifier. Its address changes, so old links stop working, and some features can break because file names keep the old one. The Archive advises to create a new item and delete the old one. |
| `items.scan` | `internetarchive.api.items.scan` | `read` | Read a long list of matching items, 1,000 or more at a time and past result 10,000. Pass the cursor of a reply to get the next part, with the same query. The last part has no cursor. total counts what is left from that cursor on. |
| `items.search` | `internetarchive.api.items.search` | `read` | Search all items of the Internet Archive: books, films, music, software, images and collections. It searches titles and descriptions, not the text inside books. Results end at 10,000. Use items.scan for more. |
| `items.unhide` | `internetarchive.api.items.unhide` | `destructive` | Make a hidden item public again. |
| `items.updateMetadata` | `internetarchive.api.items.updateMetadata` | `destructive` | Change the public description of your own item. Fields you name are replaced or deleted, all others stay. Everyone sees the change at once. Changing collection moves the item, and noindex hides it from search. |
| `lists.addItem` | `internetarchive.api.lists.addItem` | `destructive` | Put an item on a public list of a collection, or change its notes there. Notes that were there are replaced. The Archive gives write access to a list on request only. |
| `lists.listForItem` | `internetarchive.api.lists.listForItem` | `read` | List the lists an item is on, such as favorites and library holdings. result is ordered by list name and then by the item that keeps the list. |
| `lists.listItems` | `internetarchive.api.lists.listItems` | `read` | List the items on a list, such as the holdings of a library. Results end at 10,000. |
| `lists.removeItem` | `internetarchive.api.lists.removeItem` | `destructive` | Take an item off a public list of a collection. The item stays. |
| `pages.getLimits` | `internetarchive.api.pages.getLimits` | `read` | Read how many saves your account can start now and how many are running. The answer can be some seconds old. |
| `pages.getSave` | `internetarchive.api.pages.getSave` | `read` | Read whether a page was saved. It is saved when status is success: the copy is at https://web.archive.org/web/timestamp/original_url. pending means ask again in some seconds. error means nothing was saved, and status_ext says why. |
| `pages.getServiceStatus` | `internetarchive.api.pages.getServiceStatus` | `read` | Read whether Save Page Now is working or overloaded. status is ok when all is well. |
| `pages.listOutlinkSaves` | `internetarchive.api.pages.listOutlinkSaves` | `read` | Read the outcome for the linked pages of a save that had capture_outlinks. |
| `pages.listSaves` | `internetarchive.api.pages.listSaves` | `read` | Read the outcome of several saves at once. |
| `pages.save` | `internetarchive.api.pages.save` | `destructive` | Save a web page to the Wayback Machine as it is now. The copy is public and this plugin cannot remove it, so never save an address that holds a private link or a token. When a job starts, the reply has its job_id: read the outcome with pages.getSave within an hour. A page saved less than an hour ago is not saved again: the reply then has no job_id, and a note that says so. Limits: 7 a minute, and 5 a day for one address. |
| `reviews.delete` | `internetarchive.api.reviews.delete` | `destructive` | Delete your own review of an item. |
| `reviews.getMine` | `internetarchive.api.reviews.getMine` | `read` | Read your own review of an item. |
| `reviews.list` | `internetarchive.api.reviews.list` | `read` | List the public reviews of an item. 0 stars means that the reviewer gave none. |
| `reviews.save` | `internetarchive.api.reviews.save` | `destructive` | Publish your review of an item under your screen name. A review you wrote before is overwritten. User items and collections take no reviews. |
| `tasks.getLimits` | `internetarchive.api.tasks.getLimits` | `read` | Read how many tasks of one kind your account may have open, and how many it has. |
| `tasks.getLog` | `internetarchive.api.tasks.getLog` | `read` | Read the log of a task on your own item, as text. A task that has not started has none. |
| `tasks.list` | `internetarchive.api.tasks.list` | `read` | List the running, waiting and finished work on items, such as uploads and edits. summary counts what is open, catalog lists it, and history lists what is finished. Pass the cursor of a reply to get the next part, with the same other fields. |
| `tasks.rerun` | `internetarchive.api.tasks.rerun` | `destructive` | Run a failed task on your own item again. Only for a task with status error. |
| `views.getCollectionRegions` | `internetarchive.api.views.getCollectionRegions` | `read` | Read from which countries and regions the views of all items of a collection came in a period. A long period of a large collection gives a very long reply. An empty counts_geo is also the answer to a name that does not exist. |
| `views.getContributorRegions` | `internetarchive.api.views.getContributorRegions` | `read` | Read from which countries and regions the views of all items of a contributor, such as a library came in a period. A long period of a large collection gives a very long reply. An empty counts_geo is also the answer to a name that does not exist. |
| `views.getDaily` | `internetarchive.api.views.getDaily` | `read` | Read views per day since 2017, split into people, robots and unknown. Each number in per_day belongs to the day at the same place in days. The reply is long: return only what you need. |
| `views.getItemRegions` | `internetarchive.api.views.getItemRegions` | `read` | Read from which countries and regions the views of an item came in a period. The reply also has the pages that linked to it. An empty counts_geo is also the answer to a name that does not exist. |
| `views.getTotals` | `internetarchive.api.views.getTotals` | `read` | Read how often items or collections were viewed: in all, in the last 30 days and in the last 7. A collection counts the views of all its items. |
| `wayback.findClosest` | `internetarchive.api.wayback.findClosest` | `read` | Find the capture of a web page that is nearest to a time. Give a full time and check the timestamp that comes back: 2015 alone can return a capture of 2016. An empty archived_snapshots means that none was found. |
| `wayback.listCaptures` | `internetarchive.api.wayback.listCaptures` | `read` | List the captures of a page or a whole site in the Wayback Machine, oldest first, with time, status and checksum. A person can open one at https://web.archive.org/web/timestamp/original. The Archive does not let programs read the page itself. Two captures with the same digest have the same content. |

## Auth

Public reads need no keys. Uploads, edits, reviews, tasks and Save Page Now use the S3 keys of an account, as access:secret.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/internetarchive

## License

Apache-2.0
