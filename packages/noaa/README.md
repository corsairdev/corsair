# @corsair-dev/noaa

Find NOAA Climate Data Online datasets, stations and locations and retrieve historical weather observations.

## Install

```bash
pnpm add @corsair-dev/noaa
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `dataCategories.get` | `noaa.api.dataCategories.get` | `read` | Look up one data category by ID. |
| `dataCategories.list` | `noaa.api.dataCategories.list` | `read` | Find data categories available for a dataset, station or location. |
| `datasets.get` | `noaa.api.datasets.get` | `read` | Look up one climate dataset by ID. |
| `datasets.list` | `noaa.api.datasets.list` | `read` | Find climate datasets with matching measurements, dates or locations. |
| `dataTypes.get` | `noaa.api.dataTypes.get` | `read` | Look up one observation type by ID. |
| `dataTypes.list` | `noaa.api.dataTypes.list` | `read` | List the measurement codes supported by a dataset or station. |
| `locationCategories.get` | `noaa.api.locationCategories.get` | `read` | Look up one location category by ID. |
| `locationCategories.list` | `noaa.api.locationCategories.list` | `read` | List geographic groupings available in a dataset. |
| `locations.get` | `noaa.api.locations.get` | `read` | Look up one geographic location by ID. |
| `locations.list` | `noaa.api.locations.list` | `read` | Find location IDs by category, dates or dataset. |
| `observations.list` | `noaa.api.observations.list` | `read` | Read observations for a dataset and date range, optionally filtered by location, station or measurement code. |
| `stations.get` | `noaa.api.stations.get` | `read` | Look up one observation station by ID. |
| `stations.list` | `noaa.api.stations.list` | `read` | Find stations by dataset, location or extent in south, west, north, east order. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/noaa

## License

Apache-2.0
