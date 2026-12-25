# @corsair-dev/hardcover

Look up books and keep your Hardcover library, reading progress, journal, lists and goals up to date.

## Install

```bash
pnpm add @corsair-dev/hardcover
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `hardcover.api.account.get` | `read` | Read the Hardcover user this connection acts as. |
| `authors.get` | `hardcover.api.authors.get` | `read` | Read one author. The reply is null if there is none with this ID. |
| `authors.listBooks` | `hardcover.api.authors.listBooks` | `read` | List the books of an author, the newest first. |
| `books.get` | `hardcover.api.books.get` | `read` | Read one book. The reply is null if there is none with this ID. |
| `books.getMany` | `hardcover.api.books.getMany` | `read` | Read up to 100 books by ID, such as the ones in a list. An ID that Hardcover does not have is left out of the reply. |
| `books.listEditions` | `hardcover.api.books.listEditions` | `read` | List the editions of a book, the newest first. |
| `catalog.search` | `hardcover.api.catalog.search` | `read` | Search books, authors, series, characters or publishers by name. The reply holds IDs only, the best match first: read them with books.getMany, authors.get, series.get, characters.get or publishers.get. An empty reply can also mean a wrong query_type or spelling. |
| `characters.get` | `hardcover.api.characters.get` | `read` | Read one character. The reply is null if there is none with this ID. |
| `editions.findByIsbn` | `hardcover.api.editions.findByIsbn` | `read` | Find the edition and its book by ISBN. An empty reply means that Hardcover does not know this ISBN, not that the book is missing: try catalog.search. |
| `editions.get` | `hardcover.api.editions.get` | `read` | Read one edition. The reply is null if there is none with this ID. |
| `goals.create` | `hardcover.api.goals.create` | `write` | Set a reading goal. Only you can see it. |
| `goals.delete` | `hardcover.api.goals.delete` | `destructive` | Delete a reading goal. |
| `goals.list` | `hardcover.api.goals.list` | `read` | List your reading goals with their progress. |
| `goals.update` | `hardcover.api.goals.update` | `destructive` | Replace a reading goal, and decide who can see it. Send every field: Hardcover needs them all, and new conditions replace the old ones. |
| `journal.add` | `hardcover.api.journal.add` | `write` | Write a note or save a quote for a book. Only you can see it. journal.setPrivacy shares it. Add the book to your library first: journal.listForBook reads the entries of library books only. |
| `journal.delete` | `hardcover.api.journal.delete` | `destructive` | Delete a journal entry. |
| `journal.listForBook` | `hardcover.api.journal.listForBook` | `read` | List your journal for a book: progress, notes and quotes, newest first. |
| `journal.setPrivacy` | `hardcover.api.journal.setPrivacy` | `destructive` | Decide who can read a journal entry. |
| `journal.update` | `hardcover.api.journal.update` | `destructive` | Change the text or day of a journal entry. If the entry is shared, others see the new text at once: journal.listForBook shows its privacy_setting_id. What you leave out stays. |
| `library.addBook` | `hardcover.api.library.addBook` | `write` | Put a book in your library. Status 2 starts a read and status 3 finishes one, with entries in your journal. For a book that is there already, use library.update. Followers can see it if your Hardcover settings share your activity. |
| `library.getBook` | `hardcover.api.library.getBook` | `read` | Read your library entry for a book, with every time you read it. The reply is empty if the book is not in your library. |
| `library.list` | `hardcover.api.library.list` | `read` | List the books in your library, the last changed first. Filter by status or by date. |
| `library.publishReview` | `hardcover.api.library.publishReview` | `destructive` | Write or replace your review of a book. Others can read it, unless the library entry is private. |
| `library.removeBook` | `hardcover.api.library.removeBook` | `destructive` | Take a book out of your library, with its rating, review, notes and reading dates. |
| `library.setPrivacy` | `hardcover.api.library.setPrivacy` | `destructive` | Decide who can see a book in your library with its rating and review. |
| `library.update` | `hardcover.api.library.update` | `write` | Change the status, rating, edition or private notes of a book in your library. Status 2 starts a read, or a new one if you read it before. Status 3 finishes it. Hardcover writes the journal entries by itself. If you leave a setting out, check in the reply that it stayed: Hardcover does not say so. Followers can see it if your Hardcover settings share your activity. |
| `lists.addBook` | `hardcover.api.lists.addBook` | `write` | Put a book on a list of yours that only you can see. It checks that just before it adds the book, so do not share the list at the same moment. For a list that others can see, use lists.addBookToShared. Hardcover also writes an entry in your journal and does not say who can see that one. |
| `lists.addBookToShared` | `hardcover.api.lists.addBookToShared` | `destructive` | Put a book on a list that others can see. Hardcover also writes an entry in your journal and does not say who can see that one. |
| `lists.create` | `hardcover.api.lists.create` | `write` | Create a list that only you can see. lists.setPrivacy shares it. |
| `lists.delete` | `hardcover.api.lists.delete` | `destructive` | Delete a list for good, and take all books off it. |
| `lists.get` | `hardcover.api.lists.get` | `read` | Read one of your lists with the IDs of its books. Pass them to books.getMany for the titles. The reply is empty if you have no such list. |
| `lists.list` | `hardcover.api.lists.list` | `read` | List your own lists. |
| `lists.removeBook` | `hardcover.api.lists.removeBook` | `destructive` | Take a book off a list. If the list is shared, others see it at once. Adding it again gives it a new date. |
| `lists.setPrivacy` | `hardcover.api.lists.setPrivacy` | `destructive` | Decide who can see a list with its books. |
| `lists.update` | `hardcover.api.lists.update` | `destructive` | Change the name, description or ranking of a list. If the list is shared, others see the change at once. If you leave a setting out, check in the reply that it stayed: Hardcover does not say so. |
| `notifications.list` | `hardcover.api.notifications.list` | `read` | List your Hardcover notifications, newest first. |
| `publishers.get` | `hardcover.api.publishers.get` | `read` | Read one publisher. The reply is null if there is none with this ID. |
| `reads.add` | `hardcover.api.reads.add` | `write` | Record an earlier time you read a book, with its dates. To start reading now, set status 2 with library.update instead. Hardcover writes the journal entries by itself. |
| `reads.delete` | `hardcover.api.reads.delete` | `destructive` | Delete one time you read a book, with its dates and progress. |
| `reads.update` | `hardcover.api.reads.update` | `write` | Log progress on a read, or correct its dates. What you leave out stays, and null clears a date. Progress to the end of the edition finishes the read and marks the book as read. Followers can see it if your Hardcover settings share your activity. |
| `series.get` | `hardcover.api.series.get` | `read` | Read one series. The reply is null if there is none with this ID. |
| `series.listBooks` | `hardcover.api.series.listBooks` | `read` | List the books of a series in order. Some positions hold several versions of a book. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hardcover

## License

Apache-2.0
