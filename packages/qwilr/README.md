# @corsair-dev/qwilr

Create and publish Qwilr proposals, update quotes and taxes, and manage page event subscriptions.

## Install

```bash
pnpm add @corsair-dev/qwilr
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `blocks.list` | `qwilr.api.blocks.list` | `read` | Find saved blocks for building a proposal. |
| `pages.create` | `qwilr.api.pages.create` | `destructive` | Create a draft or live proposal from a template or saved blocks. |
| `pages.get` | `qwilr.api.pages.get` | `read` | Inspect page links, expiry and optional acceptance data. |
| `pages.list` | `qwilr.api.pages.list` | `read` | List pages by status, tags, owner and folder with cursor pagination. |
| `pages.update` | `qwilr.api.pages.update` | `destructive` | Publish or disable a page, edit payment settings or replace its contents. |
| `paymentGateways.list` | `qwilr.api.paymentGateways.list` | `read` | Find gateways available for payments on acceptance. |
| `subscriptions.create` | `qwilr.api.subscriptions.create` | `destructive` | Forward one of seven page events to an HTTPS callback. |
| `subscriptions.delete` | `qwilr.api.subscriptions.delete` | `destructive` | Stop delivery for one webhook subscription. |
| `subscriptions.list` | `qwilr.api.subscriptions.list` | `read` | List registered webhook URLs and their page events. |
| `taxes.create` | `qwilr.api.taxes.create` | `write` | Create a named tax for quotes. |
| `taxes.delete` | `qwilr.api.taxes.delete` | `destructive` | Delete a tax by its ID. |
| `taxes.list` | `qwilr.api.taxes.list` | `read` | List account taxes and their configured rates. |
| `taxes.update` | `qwilr.api.taxes.update` | `destructive` | Change the name or rate of an existing tax. |
| `users.list` | `qwilr.api.users.list` | `read` | Find account users, roles and teams for page ownership. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/qwilr

## License

Apache-2.0
