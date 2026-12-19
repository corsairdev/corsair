# @corsair-dev/nagerdate

Look up public holidays, national and regional observances, upcoming dates and country information with the Nager.Date Community API.

## Install

```bash
pnpm add @corsair-dev/nagerdate
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `countries.get` | `nagerdate.api.countries.get` | `read` | Get names, region and neighboring countries for an ISO alpha-2 code. |
| `countries.list` | `nagerdate.api.countries.list` | `read` | List supported countries and ISO alpha-2 codes. |
| `holidays.isToday` | `nagerdate.api.holidays.isToday` | `read` | Check whether today is a holiday in a country or subdivision with an optional UTC offset in hours. |
| `holidays.list` | `nagerdate.api.holidays.list` | `read` | List public holidays by country and calendar year, including subdivision codes and holiday types. |
| `holidays.next` | `nagerdate.api.holidays.next` | `read` | Get upcoming holidays in a country over the next 365 days. |
| `service.version` | `nagerdate.api.service.version` | `read` | Read the library version currently running on Nager.Date. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/nagerdate

## License

Apache-2.0
