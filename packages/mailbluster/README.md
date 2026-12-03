# @corsair-dev/mailbluster

MailBluster plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/mailbluster
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `fields.list` | `mailbluster.api.fields.list` | `read` | List custom fields. |
| `leads.create` | `mailbluster.api.leads.create` | `write` | Create a lead. The email address is not stored. |
| `leads.delete` | `mailbluster.api.leads.delete` | `destructive` | Delete a lead by hash. |
| `leads.get` | `mailbluster.api.leads.get` | `read` | Get a lead by hash. The email address is not stored. |
| `leads.update` | `mailbluster.api.leads.update` | `write` | Update a lead. The email address is not stored. |
| `orders.create` | `mailbluster.api.orders.create` | `write` | Create an order. Customer email is not stored. |
| `orders.delete` | `mailbluster.api.orders.delete` | `destructive` | Delete an order. |
| `orders.get` | `mailbluster.api.orders.get` | `read` | Get an order by id. |
| `orders.list` | `mailbluster.api.orders.list` | `read` | List orders. |
| `orders.update` | `mailbluster.api.orders.update` | `write` | Update an order. Customer email is not stored. |
| `products.create` | `mailbluster.api.products.create` | `write` | Create a product. |
| `products.delete` | `mailbluster.api.products.delete` | `destructive` | Delete a product. |
| `products.get` | `mailbluster.api.products.get` | `read` | Get a product by id. |
| `products.list` | `mailbluster.api.products.list` | `read` | List products. |
| `products.update` | `mailbluster.api.products.update` | `write` | Update a product. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mailbluster

## License

Apache-2.0
