# @corsair-dev/getdpd

DPD plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/getdpd
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.ping` | `getdpd.api.account.ping` | `read` | Check that the DPD API accepts the credentials |
| `customers.list` | `getdpd.api.customers.list` | `read` | List DPD customers |
| `notifications.verify` | `getdpd.api.notifications.verify` | `read` | Verify a DPD purchase notification |
| `purchases.list` | `getdpd.api.purchases.list` | `read` | List DPD purchases |
| `storefronts.get` | `getdpd.api.storefronts.get` | `read` | Get a DPD storefront |
| `storefronts.list` | `getdpd.api.storefronts.list` | `read` | List DPD storefronts |
| `subscribers.list` | `getdpd.api.subscribers.list` | `read` | List subscribers on a storefront |
| `subscribers.verify` | `getdpd.api.subscribers.verify` | `read` | Read a subscriber status |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/getdpd

## License

Apache-2.0
