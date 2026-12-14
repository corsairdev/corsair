# @corsair-dev/readwise

Readwise highlights, books, tags, daily review and export, and Reader documents (29 operations).

## Install

```bash
pnpm add @corsair-dev/readwise
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `auth.check` | `readwise.api.auth.check` | `read` | Checks that the access token is valid: Readwise answers `204` with no body. A wrong token fails with 401. |
| `books.get` | `readwise.api.books.get` | `read` | Returns one book: title, author, category, source, highlight count, cover and tags. |
| `books.list` | `readwise.api.books.list` | `read` | Lists the books, articles, tweets, supplementals and podcasts the highlights come from, 100 per page by default (1,000 at most), with `count` and `next`. Filter by category, source, last update or last highlight. Readwise allows 20 requests a minute on this route (240 on most others). |
| `books.update` | `readwise.api.books.update` | `write` | Shows a new title or author in place of the original, changes the category, or sets the cover. `cover_image` is a base64 string or a data URI (JPEG, PNG, GIF or WebP); `null` goes back to the default cover. Answers with the book. |
| `bookTags.create` | `readwise.api.bookTags.create` | `write` | Adds a tag to a book and answers with the tag. A name the book already has is a 400 ("The fields user_book, name must make a unique set." in our test). |
| `bookTags.delete` | `readwise.api.bookTags.delete` | `destructive` | Removes a tag from a book. Readwise answers `204` with no body. |
| `bookTags.get` | `readwise.api.bookTags.get` | `read` | Returns one tag of a book (`id` and `name`). |
| `bookTags.list` | `readwise.api.bookTags.list` | `read` | Lists the tags on one book. The docs show a page (`count`, `next`, `results`, 100 per page by default, 1,000 at most), but Readwise answered a plain list of tags in our test on 2026-12-08, with or without `page_size` and `page`; this operation returns whichever of the two Readwise sends. (`highlightTags.list` does answer a page.) |
| `bookTags.update` | `readwise.api.bookTags.update` | `write` | Renames one of a book's tags and answers with the tag. |
| `dailyReview.complete` | `readwise.api.dailyReview.complete` | `write` | Marks the latest daily review complete and answers with its id and `review_completed: true`. Takes no input: the docs' examples send no body. With no daily review yet (a new account, in our test) Readwise answers 404 `{"detail": "Review not found."}`. |
| `dailyReview.get` | `readwise.api.dailyReview.get` | `read` | Returns the highlights of the latest daily review, with its id, link and whether it is completed. With no daily review yet, Readwise answers 404 `{"detail": "Review not found."}`. |
| `documents.create` | `readwise.api.documents.create` | `write` | Saves a document to Reader. Without `html`, Reader fetches the URL from the open web; with `html`, that is the content (`should_clean_html: true` cleans it and reads the title and author from it). Answers `201` with the new document's `id` and Reader `url`, or `200` when the URL was saved before. Readwise allows 50 requests a minute on this route. To highlight a passage of a saved document, use `documents.createHighlight`. |
| `documents.createHighlight` | `readwise.api.documents.createHighlight` | `write` | Highlights a passage of a saved document: `parent_id` is the document and `content` the passage as it reads in the document's content (`documents.list` with `withHtmlContent: true` shows it). A passage Reader can't find is a 400 ("Text not found in document.") and nothing is created: copy it exactly, quotes and punctuation included. A passage already highlighted answers `200` with that highlight, and its note is set to `notes` when sent (`""` clears it). Readwise allows 50 requests a minute on this route. |
| `documents.delete` | `readwise.api.documents.delete` | `destructive` | Deletes a document with its highlights and their notes; deleting a highlight also deletes its note. A note cannot be deleted directly: clear `notes` on its highlight with `documents.update`. Readwise answers `204` with no body and allows 20 requests a minute on this route. |
| `documents.list` | `readwise.api.documents.list` | `read` | Lists Reader documents, newest first, 100 per page at most; page through with `pageCursor` until `nextPageCursor` is null. Highlights and notes made in Reader are documents too, with `parent_id` set. Filter by id, location, category, tags or `updatedAfter`; `withHtmlContent: true` adds each document's `html_content`. Readwise allows 20 requests a minute on this route. |
| `documents.update` | `readwise.api.documents.update` | `write` | Changes a document's fields; the ones left out stay as they are. Move it with `location`, mark it seen with `seen`, set `reading_progress` (0 to 1; not for PDFs), replace `tags` or `notes` (`""` clears the note). On a highlight only `notes` and `tags` are accepted (any other field is a 400); a note itself cannot be updated: update `notes` on its highlight. Answers with the document's `id` and `url`. Readwise allows 50 requests a minute on this route. |
| `documents.updateMany` | `readwise.api.documents.updateMany` | `write` | Updates up to 50 documents in one request; each item names a document `id` and the fields to change on it. Readwise answers `200` when every update succeeded and `207` when some failed: check `success` and `error` on each result. Readwise allows 20 requests a minute on this route. |
| `documentTags.list` | `readwise.api.documentTags.list` | `read` | Lists the tags used in Reader, each with its `key` (what `tag` on `documents.list` takes) and `name`; page through with `pageCursor`. Readwise allows 20 requests a minute on this route. |
| `highlights.createMany` | `readwise.api.highlights.createMany` | `write` | Saves one or more highlights to the account, from the same or several books, articles or podcasts. Readwise de-dupes highlights by title, author, text and source URL: sending the same highlight again creates nothing (`modified_highlights` comes back empty). In our test the same four fields sent without the first request's `source_type` and `category` made a new highlight in a separate book, so send them the same way each time. A highlight with a `highlight_url` that was sent before gets the new `text` (an update). The answer lists the books that were created or updated, each with `modified_highlights`: the ids of the highlights this request created or changed. |
| `highlights.delete` | `readwise.api.highlights.delete` | `destructive` | Deletes a highlight. Readwise answers `204` with no body. |
| `highlights.export` | `readwise.api.highlights.export` | `read` | Pulls the account's highlights grouped by book, every field included. Page through with `pageCursor` until `nextPageCursor` is null; later, pass `updatedAfter` to get only what changed, and `includeDeleted: true` to learn about deletions. For `updatedAfter`, note the time before the first page request of a pull and keep it only once every page has arrived: a highlight changed during the pull then comes back next time, so upsert by `id`. All dates are UTC. |
| `highlights.get` | `readwise.api.highlights.get` | `read` | Returns one highlight: its text, note, location, color, tags, book id and Readwise link. |
| `highlights.list` | `readwise.api.highlights.list` | `read` | Lists the account's highlights, 100 per page by default (1,000 at most), with the total `count` and `next` page URL. Filter by book, by last update or by when the highlight was made. Readwise allows 20 requests a minute on this route (240 on most others). |
| `highlights.update` | `readwise.api.highlights.update` | `write` | Changes a highlight's text, note, location, URL or color; fields left out stay as they are. Answers with the updated highlight. |
| `highlightTags.create` | `readwise.api.highlightTags.create` | `write` | Adds a tag to a highlight and answers with the tag. |
| `highlightTags.delete` | `readwise.api.highlightTags.delete` | `destructive` | Removes a tag from a highlight. Readwise answers `204` with no body. |
| `highlightTags.get` | `readwise.api.highlightTags.get` | `read` | Returns one tag of a highlight (`id` and `name`). |
| `highlightTags.list` | `readwise.api.highlightTags.list` | `read` | Lists the tags on one highlight, 100 per page by default (1,000 at most), with `count` and `next`. |
| `highlightTags.update` | `readwise.api.highlightTags.update` | `write` | Renames one of a highlight's tags and answers with the tag. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 11 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/readwise

## License

Apache-2.0
