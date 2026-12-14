# @corsair-dev/dpd2

DPD plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/dpd2
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.ping` | `dpd2.api.account.ping` | `read` | Check that the DPD API accepts the credentials |
| `customers.list` | `dpd2.api.customers.list` | `read` | List DPD customers |
| `notifications.verify` | `dpd2.api.notifications.verify` | `read` | Verify a DPD purchase notification |
| `purchases.list` | `dpd2.api.purchases.list` | `read` | List DPD purchases |
| `storefronts.get` | `dpd2.api.storefronts.get` | `read` | Get a DPD storefront |
| `storefronts.list` | `dpd2.api.storefronts.list` | `read` | List DPD storefronts |
| `subscribers.list` | `dpd2.api.subscribers.list` | `read` | List subscribers on a storefront |
| `subscribers.verify` | `dpd2.api.subscribers.verify` | `read` | Read a subscriber status |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dpd2

## License

Apache-2.0
