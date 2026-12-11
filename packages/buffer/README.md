# @corsair-dev/buffer

Create and schedule social posts, manage ideas and tags, and read connected channels through Buffer’s GraphQL API.

## Install

```bash
pnpm add @corsair-dev/buffer
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `buffer.api.account.get` | `read` | Read the authenticated Buffer account and its organizations. |
| `assets.list` | `buffer.api.assets.list` | `read` | List media assets with cursor pagination. |
| `channels.get` | `buffer.api.channels.get` | `read` | Read a connected social channel. |
| `channels.list` | `buffer.api.channels.list` | `read` | List connected channels for an organization. |
| `ideas.create` | `buffer.api.ideas.create` | `write` | Save a content idea for an organization. |
| `ideas.list` | `buffer.api.ideas.list` | `read` | List ideas for an organization with cursor pagination. |
| `ideas.listGroups` | `buffer.api.ideas.listGroups` | `read` | List idea groups for an organization. |
| `links.shorten` | `buffer.api.links.shorten` | `write` | Create a shortened link. |
| `posts.create` | `buffer.api.posts.create` | `destructive` | Create a Buffer draft, schedule a post, or publish it. |
| `posts.dailyLimits` | `buffer.api.posts.dailyLimits` | `read` | Read the daily publishing limits for social channels. |
| `posts.delete` | `buffer.api.posts.delete` | `destructive` | Delete a Buffer post. |
| `posts.get` | `buffer.api.posts.get` | `read` | Read a Buffer post and its publication state. |
| `posts.list` | `buffer.api.posts.list` | `read` | List Buffer posts with filters and cursor pagination. |
| `posts.metrics` | `buffer.api.posts.metrics` | `read` | Read aggregate metrics for eligible posts. |
| `posts.moveInQueue` | `buffer.api.posts.moveInQueue` | `write` | Move a queued post to the top or bottom. Experimental. |
| `posts.publishNow` | `buffer.api.posts.publishNow` | `destructive` | Send an eligible post for immediate publishing. Experimental. |
| `posts.update` | `buffer.api.posts.update` | `destructive` | Edit a Buffer post and its schedule. |
| `tags.create` | `buffer.api.tags.create` | `write` | Create an organization tag. Experimental. |
| `tags.delete` | `buffer.api.tags.delete` | `destructive` | Delete an organization tag. Experimental. |
| `tags.get` | `buffer.api.tags.get` | `read` | Read an organization tag. Experimental. |
| `tags.list` | `buffer.api.tags.list` | `read` | List organization tags with pagination. Experimental. |
| `tags.update` | `buffer.api.tags.update` | `write` | Update an organization tag. Experimental. |
| `templates.catalog` | `buffer.api.templates.catalog` | `read` | List entries in the public template catalog. |
| `templates.catalogEntry` | `buffer.api.templates.catalogEntry` | `read` | Read a post template catalog entry. |
| `templates.create` | `buffer.api.templates.create` | `write` | Create a reusable post template. |
| `templates.delete` | `buffer.api.templates.delete` | `destructive` | Delete a reusable post template. |
| `templates.get` | `buffer.api.templates.get` | `read` | Read an organization post template. |
| `templates.list` | `buffer.api.templates.list` | `read` | List organization post templates. |
| `templates.taxonomy` | `buffer.api.templates.taxonomy` | `read` | Read available template catalog filters. |
| `templates.update` | `buffer.api.templates.update` | `write` | Update a reusable post template. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/buffer

## License

Apache-2.0
