# @corsair-dev/gist

GitHub Gists plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/gist
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `comments.create` | `gist.api.comments.create` | `write` | Create a gist comment. Comment text is not stored. |
| `comments.delete` | `gist.api.comments.delete` | `destructive` | Delete a gist comment. |
| `comments.get` | `gist.api.comments.get` | `read` | Get one gist comment. Comment text is not stored. |
| `comments.list` | `gist.api.comments.list` | `read` | List comments on a gist. Comment text is not stored. |
| `comments.update` | `gist.api.comments.update` | `write` | Update a gist comment. Comment text is not stored. |
| `gists.checkStar` | `gist.api.gists.checkStar` | `read` | Check whether a gist is starred. |
| `gists.create` | `gist.api.gists.create` | `write` | Create a gist. File contents are not stored. |
| `gists.delete` | `gist.api.gists.delete` | `destructive` | Delete a gist. |
| `gists.fork` | `gist.api.gists.fork` | `write` | Fork a gist. |
| `gists.get` | `gist.api.gists.get` | `read` | Get one gist by id. |
| `gists.getRevision` | `gist.api.gists.getRevision` | `read` | Get one gist revision. |
| `gists.list` | `gist.api.gists.list` | `read` | List gists for the authenticated user. |
| `gists.listCommits` | `gist.api.gists.listCommits` | `read` | List commits for a gist. |
| `gists.listForks` | `gist.api.gists.listForks` | `read` | List forks of a gist. |
| `gists.listForUser` | `gist.api.gists.listForUser` | `read` | List public gists for one user. |
| `gists.listPublic` | `gist.api.gists.listPublic` | `read` | List public gists. |
| `gists.listStarred` | `gist.api.gists.listStarred` | `read` | List starred gists for the authenticated user. |
| `gists.star` | `gist.api.gists.star` | `write` | Star a gist. |
| `gists.unstar` | `gist.api.gists.unstar` | `destructive` | Unstar a gist. |
| `gists.update` | `gist.api.gists.update` | `write` | Update a gist. File contents are not stored. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/gist

## License

Apache-2.0
