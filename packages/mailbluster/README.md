# @corsair-dev/mailbluster

MailBluster plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/mailbluster
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `fields.create` | `mailbluster.api.fields.create` | `write` | Create a custom lead field (label and merge tag). |
| `fields.delete` | `mailbluster.api.fields.delete` | `destructive` | Delete a custom field and the values every lead holds in it. |
| `fields.list` | `mailbluster.api.fields.list` | `read` | List the brand’s custom lead fields. |
| `fields.update` | `mailbluster.api.fields.update` | `write` | Rename a custom field or change its merge tag. |
| `leads.create` | `mailbluster.api.leads.create` | `destructive` | Add a lead (subscriber) to the brand. With doubleOptIn it emails the lead an opt-in confirmation; a subscribed lead also receives campaigns and automations. |
| `leads.delete` | `mailbluster.api.leads.delete` | `destructive` | Delete a lead. It cannot be restored. |
| `leads.get` | `mailbluster.api.leads.get` | `read` | Get one lead by email or by its MD5 email hash. |
| `leads.update` | `mailbluster.api.leads.update` | `write` | Update a lead found by email or hash: name, email, custom fields, timezone, subscription, and tags to add or remove. |
| `orders.create` | `mailbluster.api.orders.create` | `destructive` | Record an order for a customer email. A new email becomes a lead; with customer.doubleOptIn it gets an opt-in email. Order revenue feeds campaign reports. |
| `orders.delete` | `mailbluster.api.orders.delete` | `destructive` | Delete an order. |
| `orders.get` | `mailbluster.api.orders.get` | `read` | Get one order by id. |
| `orders.list` | `mailbluster.api.orders.list` | `read` | List orders with customer, campaign and items. |
| `orders.update` | `mailbluster.api.orders.update` | `destructive` | Update an order: customer, currency, total, campaign, or replace all items. With customer.doubleOptIn it emails the customer. |
| `products.create` | `mailbluster.api.products.create` | `write` | Create a product with your own id. |
| `products.delete` | `mailbluster.api.products.delete` | `destructive` | Delete a product. |
| `products.get` | `mailbluster.api.products.get` | `read` | Get one product by id. |
| `products.list` | `mailbluster.api.products.list` | `read` | List products, one page at a time. |
| `products.update` | `mailbluster.api.products.update` | `write` | Rename a product. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mailbluster

## License

Apache-2.0
