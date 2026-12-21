# @corsair-dev/greptile

Start and inspect code reviews, read findings, manage repository settings and custom rules, and consult authorized repository documentation.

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
| `reviews.create` | `greptile.api.reviews.create` | `destructive` | Start a billable review of a pull request, two pushed commits or a diff. Posting on a pull request is opt-in. |
| `reviews.findings` | `greptile.api.reviews.findings` | `read` | Give a reviewId by itself, a customRuleId, or both repositoryId and mergeRequestKey. The last pair can also be restricted by customRuleId. |
| `reviews.get` | `greptile.api.reviews.get` | `read` | Check review progress and confidence without review content |
| `reviews.list` | `greptile.api.reviews.list` | `read` | List recent review metadata for a repository or pull request |
| `reviews.settings` | `greptile.api.reviews.settings` | `read` | Read effective review preferences for the organization or repository |
| `reviews.updateSettings` | `greptile.api.reviews.updateSettings` | `destructive` | Change draft review, strictness and status checks for a specific repository. |
| `rules.create` | `greptile.api.rules.create` | `destructive` | Create a rule in a namespace. New rules default to inactive until enabled. |
| `rules.delete` | `greptile.api.rules.delete` | `destructive` | Permanently delete a custom review rule. |
| `rules.get` | `greptile.api.rules.get` | `read` | Read the instructions and scope of a custom rule. |
| `rules.list` | `greptile.api.rules.list` | `read` | List custom rules with namespace, origin and lifecycle filters. |
| `rules.update` | `greptile.api.rules.update` | `destructive` | Change rule text, scope, namespace or status. |

## Auth

Store a Greptile API key for each tenant or account before its first call.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/greptile

## License

Apache-2.0
