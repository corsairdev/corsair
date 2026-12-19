# @corsair-dev/wikipedia

Search Wikipedia editions, read articles, inspect revision history and explore links, categories and media.

## Install

```bash
pnpm add @corsair-dev/wikipedia
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activity.changes` | `wikipedia.api.activity.changes` | `read` | Inspect recent edits, new pages and log events. |
| `activity.logs` | `wikipedia.api.activity.logs` | `read` | Inspect recent public page log entries, optionally for one title. |
| `categories.info` | `wikipedia.api.categories.info` | `read` | Read page, subcategory and file counts in a category. |
| `categories.members` | `wikipedia.api.categories.members` | `read` | Browse pages, files or subcategories in a category. |
| `pages.backlinks` | `wikipedia.api.pages.backlinks` | `read` | Find pages linking to an article. |
| `pages.categories` | `wikipedia.api.pages.categories` | `read` | List categories attached to a page. |
| `pages.coordinates` | `wikipedia.api.pages.coordinates` | `read` | Get the primary geographic coordinates of an article. |
| `pages.extract` | `wikipedia.api.pages.extract` | `read` | Read an article as plain text with an optional character limit. |
| `pages.fileHistory` | `wikipedia.api.pages.fileHistory` | `read` | Read file versions, dimensions, MIME type and description links. |
| `pages.images` | `wikipedia.api.pages.images` | `read` | List files embedded on a page. |
| `pages.info` | `wikipedia.api.pages.info` | `read` | Read canonical URLs, protection, timestamps and the current revision. |
| `pages.languages` | `wikipedia.api.pages.languages` | `read` | Find the same article on other Wikipedia editions. |
| `pages.links` | `wikipedia.api.pages.links` | `read` | List outgoing wiki links. |
| `pages.list` | `wikipedia.api.pages.list` | `read` | Browse article titles in a namespace with an optional prefix. |
| `pages.properties` | `wikipedia.api.pages.properties` | `read` | Read article properties including the linked Wikidata entity identifier. |
| `pages.random` | `wikipedia.api.pages.random` | `read` | Sample random pages within a namespace. |
| `pages.redirects` | `wikipedia.api.pages.redirects` | `read` | Find redirect pages which point at an article. |
| `pages.references` | `wikipedia.api.pages.references` | `read` | List external links without opening them. |
| `pages.revisions` | `wikipedia.api.pages.revisions` | `read` | Page through revision history, newest first. |
| `pages.sections` | `wikipedia.api.pages.sections` | `read` | Read section numbers, anchors and headings. Headings may contain HTML. |
| `pages.source` | `wikipedia.api.pages.source` | `read` | Get the current wikitext for a whole article or a numbered section. |
| `pages.summary` | `wikipedia.api.pages.summary` | `read` | Read the plain text lead, short description and page image. |
| `pages.templates` | `wikipedia.api.pages.templates` | `read` | List templates included on a page. |
| `search.fullText` | `wikipedia.api.search.fullText` | `read` | Find matching Wikipedia pages. Snippets may contain HTML. |
| `search.nearby` | `wikipedia.api.search.nearby` | `read` | Find articles near a latitude and longitude. Radius is in metres. |
| `search.prefix` | `wikipedia.api.search.prefix` | `read` | Find titles beginning with a phrase in a namespace. |
| `site.info` | `wikipedia.api.site.info` | `read` | Get edition metadata, namespace names and article counts. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/wikipedia

## License

Apache-2.0
