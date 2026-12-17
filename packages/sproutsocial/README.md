# @corsair-dev/sproutsocial

Query Sprout Social analytics, messages, listening topics and cases, upload media and schedule posts.

## Install

```bash
pnpm add @corsair-dev/sproutsocial
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `analytics.posts` | `sproutsocial.api.analytics.posts` | `read` | Query analytics posts |
| `analytics.profiles` | `sproutsocial.api.analytics.profiles` | `read` | Query analytics profiles |
| `cases.filter` | `sproutsocial.api.cases.filter` | `read` | Query cases filter |
| `listening.messages` | `sproutsocial.api.listening.messages` | `read` | Query listening messages |
| `listening.metrics` | `sproutsocial.api.listening.metrics` | `read` | Query listening metrics |
| `media.start` | `sproutsocial.api.media.start` | `write` | Start a multipart submission |
| `media.status` | `sproutsocial.api.media.status` | `read` | Check media processing |
| `media.upload` | `sproutsocial.api.media.upload` | `write` | Upload media |
| `media.uploadPart` | `sproutsocial.api.media.uploadPart` | `write` | Append a media part |
| `messages.search` | `sproutsocial.api.messages.search` | `read` | Query messages search |
| `metadata.customers` | `sproutsocial.api.metadata.customers` | `read` | List customers |
| `metadata.groups` | `sproutsocial.api.metadata.groups` | `read` | List groups |
| `metadata.profiles` | `sproutsocial.api.metadata.profiles` | `read` | List profiles |
| `metadata.queues` | `sproutsocial.api.metadata.queues` | `read` | List queues |
| `metadata.tags` | `sproutsocial.api.metadata.tags` | `read` | List tags |
| `metadata.teams` | `sproutsocial.api.metadata.teams` | `read` | List teams |
| `metadata.topics` | `sproutsocial.api.metadata.topics` | `read` | List topics |
| `metadata.users` | `sproutsocial.api.metadata.users` | `read` | List users |
| `publishing.create` | `sproutsocial.api.publishing.create` | `destructive` | Create a draft or schedule a post |
| `publishing.get` | `sproutsocial.api.publishing.get` | `read` | Read a publishing post |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sproutsocial

## License

Apache-2.0
