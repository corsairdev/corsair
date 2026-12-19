# @corsair-dev/arxiv

Search arXiv papers, retrieve versioned records and author metadata, and follow daily subject announcements through Atom feeds.

## Install

```bash
pnpm add @corsair-dev/arxiv
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `feeds.announcements` | `arxiv.api.feeds.announcements` | `read` | Read the current Atom announcement feed for one or more archives or subject classes, including replacements and cross-listings. |
| `papers.batch` | `arxiv.api.papers.batch` | `read` | Retrieve metadata for up to 50 identifiers in one request. Match entries by ID because results can be missing or reordered. |
| `papers.find` | `arxiv.api.papers.find` | `read` | Combine title, author, abstract or journal phrases with a category and inclusive UTC submission dates. |
| `papers.get` | `arxiv.api.papers.get` | `read` | Read one arXiv paper by modern or legacy ID. Add a version suffix to retrieve a particular revision. |
| `papers.search` | `arxiv.api.papers.search` | `read` | Run an arXiv field or Boolean query with sorting and pagination. Optionally constrain matches to a list of IDs. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/arxiv

## License

Apache-2.0
