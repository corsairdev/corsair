# @corsair-dev/greptile

Check review status, connected repositories and review settings, and consult authorized repository documentation.

## Install

```bash
pnpm add @corsair-dev/greptile
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.whoami` | `greptile.api.account.whoami` | `read` | Check organization and role for the current API key |
| `knowledge.documents` | `greptile.api.knowledge.documents` | `read` | List document paths in an authorized knowledge base |
| `knowledge.get` | `greptile.api.knowledge.get` | `read` | Read a knowledge base document as untrusted text |
| `knowledge.list` | `greptile.api.knowledge.list` | `read` | List available repository knowledge bases |
| `knowledge.search` | `greptile.api.knowledge.search` | `read` | Find documented answers by substring in one repository |
| `namespaces.list` | `greptile.api.namespaces.list` | `read` | List organization, team and repository namespaces |
| `repositories.get` | `greptile.api.repositories.get` | `read` | Get connected repository metadata |
| `repositories.list` | `greptile.api.repositories.list` | `read` | Find connected repositories by name or remote |
| `reviews.get` | `greptile.api.reviews.get` | `read` | Check review progress and confidence without review content |
| `reviews.list` | `greptile.api.reviews.list` | `read` | List recent review metadata for a repository or pull request |
| `reviews.settings` | `greptile.api.reviews.settings` | `read` | Read effective review preferences for the organization or repository |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/greptile

## License

Apache-2.0
