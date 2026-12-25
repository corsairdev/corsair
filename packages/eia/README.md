# @corsair-dev/eia

Read U.S. energy statistics: electricity prices and generation, oil and gas prices, forecasts and hundreds of other data sets.

## Install

```bash
pnpm add @corsair-dev/eia
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `datasets.browse` | `eia.api.datasets.browse` | `read` | Look around the tree of data sets. A branch lists the routes below it. A data set lists its columns, filters (facets), frequencies and first and last period, which datasets.getData needs. |
| `datasets.getData` | `eia.api.datasets.getData` | `read` | Read rows of any data set. Look up its columns, filters and frequencies with datasets.browse first. |
| `datasets.listFacetValues` | `eia.api.datasets.listFacetValues` | `read` | List the values that a filter of a data set takes, such as every sector or region. |
| `electricity.listDemandBySubregion` | `eia.api.electricity.listDemandBySubregion` | `read` | List the electricity demand of the parts of a grid operator, hour by hour, in megawatthours. |
| `electricity.listGenerationByFuel` | `eia.api.electricity.listGenerationByFuel` | `read` | List how much electricity each grid operator made from each fuel, hour by hour, in megawatthours. |
| `electricity.listRetailSales` | `eia.api.electricity.listRetailSales` | `read` | List the price, revenue, sales and number of customers of electricity by state and sector. |
| `international.list` | `eia.api.international.list` | `read` | List energy statistics of other countries. |
| `naturalGas.listFutures` | `eia.api.naturalGas.listFutures` | `read` | List prices of natural gas futures contracts. |
| `outlook.listShortTerm` | `eia.api.outlook.listShortTerm` | `read` | List the Short-Term Energy Outlook: past values and the forecast of EIA for the next months. |
| `petroleum.listSpotPrices` | `eia.api.petroleum.listSpotPrices` | `read` | List spot prices of crude oil and fuels, such as WTI crude. |
| `series.get` | `eia.api.series.get` | `read` | Read a series, up to 5000 rows a page, by the ID that older EIA pages show, such as ELEC.SALES.CO-RES.A or PET.RWTC.D. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/eia

## License

Apache-2.0
