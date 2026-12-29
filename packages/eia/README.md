# @corsair-dev/eia

Read U.S. energy statistics: electricity prices and generation, oil and gas prices, forecasts and hundreds of other data sets.

## Install

```bash
pnpm add @corsair-dev/eia
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `datasets.browse` | `eia.api.datasets.browse` | `read` | Look around the tree of data sets. A branch lists the routes below it. A data set lists its columns with their units, its filters (facets), its frequencies and its first and last period, which datasets.getData needs. endPeriod shows whether a data set is still updated. |
| `datasets.getData` | `eia.api.datasets.getData` | `read` | Read rows of any data set. Look up its columns, filters and frequencies with datasets.browse first. Without filters, totals and their parts come together, such as a country and its states, so do not add the rows up. |
| `datasets.listFacetValues` | `eia.api.datasets.listFacetValues` | `read` | List the values that a filter of a data set takes, such as every sector or region. |
| `electricity.listDemandBySubregion` | `eia.api.electricity.listDemandBySubregion` | `read` | List the electricity demand of the parts of a grid operator, hour by hour, in megawatthours. Hours are in UTC. |
| `electricity.listGenerationByFuel` | `eia.api.electricity.listGenerationByFuel` | `read` | List how much electricity each grid operator made from each fuel, hour by hour, in megawatthours. Hours are in UTC. Grid operators, regions and the whole country (US48) come in one list, so name operators before you add rows up. |
| `electricity.listRetailSales` | `eia.api.electricity.listRetailSales` | `read` | List the price, revenue, sales and number of customers of electricity by state and sector. Without filters, states, groups of states, the whole country (US) and all sectors together (ALL) come in one list, so name states and sectors before you add rows up. Values come with their unit in the same row. |
| `international.list` | `eia.api.international.list` | `read` | List energy statistics of countries. The same figure comes once for each unit, and groups of countries come together with countries, so name units and countries before you add rows up. |
| `naturalGas.listPrices` | `eia.api.naturalGas.listPrices` | `read` | List the spot price of natural gas at Henry Hub, or past prices of futures contracts. EIA has no prices of futures after April 5, 2024. Only the spot price, series RNGWHHD, goes on. Values come with their unit in the same row. |
| `outlook.listShortTerm` | `eia.api.outlook.listShortTerm` | `read` | List the Short-Term Energy Outlook of EIA: past values and the forecast. Rows do not say which is which. Newest first starts with the last month of the forecast, up to two years ahead, so set end to the present month for past values. Values come with their unit in the same row. |
| `petroleum.listSpotPrices` | `eia.api.petroleum.listSpotPrices` | `read` | List spot prices of crude oil and fuels, such as WTI crude. Without series, all products come in one list. Values come with their unit in the same row. |
| `series.get` | `eia.api.series.get` | `read` | Read a series by the ID that older EIA pages show, such as ELEC.SALES.CO-RES.A or PET.RWTC.D, up to 5000 rows a page. The rows come in the order EIA gives them, so look at `period` for the newest. EIA warns that such an ID can return more or fewer rows than expected. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/eia

## License

Apache-2.0
