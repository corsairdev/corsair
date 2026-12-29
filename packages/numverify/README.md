# @corsair-dev/numverify

Validate a phone number and look up country dialling codes with Numverify.

## Install

```bash
pnpm add @corsair-dev/numverify
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `countries.list` | `numverify.api.countries.list` | `read` | List country names and calling prefixes by ISO code. |
| `numbers.validate` | `numverify.api.numbers.validate` | `read` | Check the number format and read available location, carrier and line type details. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/numverify

## License

Apache-2.0
