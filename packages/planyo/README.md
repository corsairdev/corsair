# @corsair-dev/planyo

Planyo plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/planyo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addons.list` | `planyo.api.addons.list` | `read` | List Planyo add-on products |
| `availability.get` | `planyo.api.availability.get` | `read` | Check whether a Planyo resource is available |
| `blackouts.list` | `planyo.api.blackouts.list` | `read` | List Planyo resource vacations |
| `coupons.list` | `planyo.api.coupons.list` | `read` | List Planyo coupon ids |
| `reservations.create` | `planyo.api.reservations.create` | `destructive` | Create a Planyo reservation and send customer notifications |
| `reviews.list` | `planyo.api.reviews.list` | `read` | List Planyo review ratings |
| `users.create` | `planyo.api.users.create` | `write` | Create or update a Planyo user |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/planyo

## License

Apache-2.0
