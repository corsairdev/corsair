# @corsair-dev/openlibrary

Find books, authors and editions, explore trending works, reading logs and catalog changes, and manage personal lists on Open Library.

## Install

```bash
pnpm add @corsair-dev/openlibrary
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.check` | `openlibrary.api.account.check` | `read` | Verify the Internet Archive key pair and return the linked Open Library username. |
| `authors.get` | `openlibrary.api.authors.get` | `read` | Look up an author’s biography, alternate names and dates. |
| `authors.search` | `openlibrary.api.authors.search` | `read` | Search authors and find their catalog IDs, top works and subjects. |
| `authors.works` | `openlibrary.api.authors.works` | `read` | Browse a page of works associated with an author. |
| `changes.recent` | `openlibrary.api.changes.recent` | `read` | Read recent catalog changes by date and kind. Omits IP addresses, comments and raw edit data. |
| `editions.byIsbn` | `openlibrary.api.editions.byIsbn` | `read` | Resolve an ISBN-10 or ISBN-13 to an edition, checking the ISBN before access. |
| `editions.get` | `openlibrary.api.editions.get` | `read` | Read the ISBNs, publication details, pagination and linked works of an edition. |
| `editions.search` | `openlibrary.api.editions.search` | `read` | Search editions and optionally narrow the results by work ID or language. |
| `lists.byUser` | `openlibrary.api.lists.byUser` | `read` | Browse public lists belonging to a reader. |
| `lists.containing` | `openlibrary.api.lists.containing` | `read` | Find lists that include a work, edition, author or subject. |
| `lists.create` | `openlibrary.api.lists.create` | `destructive` | Create a public list on the connected reader’s profile, optionally with tags and initial entries. |
| `lists.delete` | `openlibrary.api.lists.delete` | `destructive` | Delete a public list owned by the connected reader. |
| `lists.editions` | `openlibrary.api.lists.editions` | `read` | Page through editions associated with a list. |
| `lists.get` | `openlibrary.api.lists.get` | `read` | Read a personal or community list’s description, size and revision. |
| `lists.search` | `openlibrary.api.lists.search` | `read` | Search for public lists and find their owners and list IDs. |
| `lists.seeds` | `openlibrary.api.lists.seeds` | `read` | Read the works, editions, authors and subjects selected for a list. |
| `lists.subjects` | `openlibrary.api.lists.subjects` | `read` | See common topics, people, times and places in a list. |
| `lists.updateSeeds` | `openlibrary.api.lists.updateSeeds` | `destructive` | Add or remove entries in a public list owned by the connected reader. |
| `readingLog.get` | `openlibrary.api.readingLog.get` | `read` | Browse a public reading shelf, optionally filtering by search text. |
| `subjects.get` | `openlibrary.api.subjects.get` | `read` | Browse works by subject, with optional publication range, ebook availability and related subjects. |
| `subjects.search` | `openlibrary.api.subjects.search` | `read` | Find matching subject headings and their work counts. |
| `works.bookshelves` | `openlibrary.api.works.bookshelves` | `read` | Count readers who plan to read, are reading or have read a work. |
| `works.editions` | `openlibrary.api.works.editions` | `read` | Page through editions, translations and formats cataloged for a work. |
| `works.get` | `openlibrary.api.works.get` | `read` | Read the shared title, description, author references and subjects for a work. |
| `works.ratings` | `openlibrary.api.works.ratings` | `read` | Get the average rating, number of ratings and distribution by star count. |
| `works.search` | `openlibrary.api.works.search` | `read` | Search the catalog by title, author or query. Choose result fields, preferred language and ordering. |
| `works.trending` | `openlibrary.api.works.trending` | `read` | Browse popular books for a time period. Page numbers start at one. |

## Auth

Public reads are anonymous. Account checks and personal list changes require both the Internet Archive S3 access key and secret for your linked account.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/openlibrary

## License

Apache-2.0
