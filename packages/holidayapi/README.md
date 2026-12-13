# @corsair-dev/holidayapi

Find public holidays, list supported regions and calculate business days with Holiday API.

## Install

```bash
pnpm add @corsair-dev/holidayapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `countries.list` | `holidayapi.api.countries.list` | `read` | List supported countries and subdivisions. |
| `holidays.list` | `holidayapi.api.holidays.list` | `read` | Find holidays by region, date, name or direction. |
| `languages.list` | `holidayapi.api.languages.list` | `read` | Look up language codes. |
| `workdays.count` | `holidayapi.api.workdays.count` | `read` | Count working days for a region over a date range. |
| `workdays.offset` | `holidayapi.api.workdays.offset` | `read` | Move forward or backward by a nonzero number of business days. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/holidayapi

## License

Apache-2.0
