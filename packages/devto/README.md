# @corsair-dev/devto

Search DEV posts, manage drafts, publish articles and read comments through Forem API v1.

## Install

```bash
pnpm add @corsair-dev/devto
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `articles.byPath` | `devto.api.articles.byPath` | `read` | Read a post by username and slug |
| `articles.create` | `devto.api.articles.create` | `destructive` | Create a draft or publish an article |
| `articles.drafts` | `devto.api.articles.drafts` | `read` | List my drafts |
| `articles.get` | `devto.api.articles.get` | `read` | Read one article |
| `articles.latest` | `devto.api.articles.latest` | `read` | List the latest posts |
| `articles.list` | `devto.api.articles.list` | `read` | List published articles by tag or author |
| `articles.mine` | `devto.api.articles.mine` | `read` | List my drafts and public posts |
| `articles.published` | `devto.api.articles.published` | `read` | List my published posts |
| `articles.search` | `devto.api.articles.search` | `read` | Search article titles, tags and content |
| `articles.update` | `devto.api.articles.update` | `destructive` | Replace article content and set publication status |
| `comments.get` | `devto.api.comments.get` | `read` | Get a comment |
| `comments.list` | `devto.api.comments.list` | `read` | Read comments on an article |
| `readingList.list` | `devto.api.readingList.list` | `read` | Read saved posts |
| `tags.list` | `devto.api.tags.list` | `read` | List tags |
| `users.get` | `devto.api.users.get` | `read` | Get a user by ID |
| `users.me` | `devto.api.users.me` | `read` | Read the authenticated profile |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Sign up at [DEV](https://dev.to/), then create an API key under Settings → Extensions. There are no inbound events to configure. [Forem removed its webhook implementation](https://github.com/forem/forem/commit/06d6b68d9d51bc293c57bce3e0758c5341303dae), and the [current v1 API](https://developers.forem.com/api/v1) documents no authenticated callback for articles or comments. Use the read endpoints to check for changes.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/devto

## License

Apache-2.0
