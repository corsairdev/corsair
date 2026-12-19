# @corsair-dev/openlibrary

Search Open Library for books and authors, compare editions, resolve ISBNs, and check subjects, ratings and reading activity.

## Install

```bash
pnpm add @corsair-dev/openlibrary
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `authors.get` | `openlibrary.api.authors.get` | `read` | Look up an author’s biography, alternate names and dates. |
| `authors.search` | `openlibrary.api.authors.search` | `read` | Search authors and find their catalog IDs, top works and subjects. |
| `authors.works` | `openlibrary.api.authors.works` | `read` | Browse a page of works associated with an author. |
| `editions.byIsbn` | `openlibrary.api.editions.byIsbn` | `read` | Resolve an ISBN-10 or ISBN-13 to an edition, checking the ISBN before access. |
| `editions.get` | `openlibrary.api.editions.get` | `read` | Read the ISBNs, publication details, pagination and linked works of an edition. |
| `subjects.get` | `openlibrary.api.subjects.get` | `read` | Browse works by subject, with optional publication range, ebook availability and related subjects. |
| `works.bookshelves` | `openlibrary.api.works.bookshelves` | `read` | Count readers who plan to read, are reading or have read a work. |
| `works.editions` | `openlibrary.api.works.editions` | `read` | Page through editions, translations and formats cataloged for a work. |
| `works.get` | `openlibrary.api.works.get` | `read` | Read the shared title, description, author references and subjects for a work. |
| `works.ratings` | `openlibrary.api.works.ratings` | `read` | Get the average rating, number of ratings and distribution by star count. |
| `works.search` | `openlibrary.api.works.search` | `read` | Search the catalog by title, author or query. Choose result fields, preferred language and ordering. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/openlibrary

## License

Apache-2.0
