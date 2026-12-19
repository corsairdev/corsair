# @corsair-dev/worldbank

Read World Bank development indicators, compare economies and explore sources, topic classifications and metadata.

## Install

```bash
pnpm add @corsair-dev/worldbank
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `countries.get` | `worldbank.api.countries.get` | `read` | Get a country or aggregate by two or three character code. |
| `countries.list` | `worldbank.api.countries.list` | `read` | List economies and aggregates by region, income level or lending type. |
| `incomeLevels.list` | `worldbank.api.incomeLevels.list` | `read` | List income groups for country filters. |
| `indicators.get` | `worldbank.api.indicators.get` | `read` | Get indicator definitions, sources, organizations and topic tags. |
| `indicators.list` | `worldbank.api.indicators.list` | `read` | Browse available indicators by source or topic. |
| `lendingTypes.list` | `worldbank.api.lendingTypes.list` | `read` | List lending types for country filters. |
| `metadata.get` | `worldbank.api.metadata.get` | `read` | Get metadata for one or more countries, series or other concept values. |
| `metadata.search` | `worldbank.api.metadata.search` | `read` | Search source metadata text, optionally within a single concept. |
| `metadata.types` | `worldbank.api.metadata.types` | `read` | Discover metadata fields by source and optional concept. |
| `observations.list` | `worldbank.api.observations.list` | `read` | Read indicator values by country and period, with recent-value, gap filling and footnote options. |
| `regions.list` | `worldbank.api.regions.list` | `read` | List World Bank regions and aggregates with their codes. |
| `sources.concepts` | `worldbank.api.sources.concepts` | `read` | List dimensions in a source, such as Country, Series and Time. |
| `sources.get` | `worldbank.api.sources.get` | `read` | Look up a data source by numeric ID and read its refresh date. |
| `sources.list` | `worldbank.api.sources.list` | `read` | Browse data sources and check data and metadata availability. |
| `topics.list` | `worldbank.api.topics.list` | `read` | Discover topics for filtering indicators. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/worldbank

## License

Apache-2.0
