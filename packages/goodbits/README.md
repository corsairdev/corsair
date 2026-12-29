# @corsair-dev/goodbits

Goodbits plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/goodbits
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `links.create` | `goodbits.api.links.create` | `write` | Save an article URL in the content library |
| `newsletter.get` | `goodbits.api.newsletter.get` | `read` | Read the newsletter id and name |
| `subscribers.create` | `goodbits.api.subscribers.create` | `write` | Add a subscriber email |
| `subscribers.delete` | `goodbits.api.subscribers.delete` | `destructive` | Mark a subscriber deleted |
| `subscribers.update` | `goodbits.api.subscribers.update` | `destructive` | Unsubscribe or delete a subscriber; the API cannot set them active again |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/goodbits

## License

Apache-2.0
