# @corsair-dev/segmetrics

SegMetrics plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/segmetrics
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `contacts.delete` | `segmetrics.api.contacts.delete` | `destructive` | Delete a contact by email or contact id |
| `contacts.save` | `segmetrics.api.contacts.save` | `write` | Save a contact by email or contact id |
| `products.create` | `segmetrics.api.products.create` | `write` | Create a product id and name |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/segmetrics

## License

Apache-2.0
