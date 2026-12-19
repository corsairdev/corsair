# @corsair-dev/openmeteo

Read commercial Open-Meteo forecasts, historical weather, air quality, marine and river data, climate projections, geocoding and elevation.

## Install

```bash
pnpm add @corsair-dev/openmeteo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `airQuality.forecast` | `openmeteo.api.airQuality.forecast` | `read` | Get current and hourly pollutant concentrations, pollen and air quality indexes. |
| `climate.projections` | `openmeteo.api.climate.projections` | `read` | Compare daily climate projections from CMIP6 models on a Professional or Enterprise plan. |
| `elevation.get` | `openmeteo.api.elevation.get` | `read` | Get terrain elevation in meters for up to 100 paired coordinates. |
| `floods.discharge` | `openmeteo.api.floods.discharge` | `read` | Read daily river discharge estimates and GloFAS flood forecasts. |
| `marine.forecast` | `openmeteo.api.marine.forecast` | `read` | Read current sea conditions, hourly waves and daily marine forecasts. |
| `places.get` | `openmeteo.api.places.get` | `read` | Look up a GeoNames location or administrative area by numeric ID. |
| `places.search` | `openmeteo.api.places.search` | `read` | Find places by name or postcode with optional country and language filters. |
| `weather.ensemble` | `openmeteo.api.weather.ensemble` | `read` | Read ensemble forecasts by model and member on a Professional or Enterprise plan. |
| `weather.forecast` | `openmeteo.api.weather.forecast` | `read` | Get current weather, 15-minute intervals, hourly forecasts and daily aggregates with selectable units. |
| `weather.historical` | `openmeteo.api.weather.historical` | `read` | Read historical reanalysis for a date range on a Professional or Enterprise plan. |

## Auth

Configure a commercial Open-Meteo API key. The connection check consumes quota. Store credentials for each tenant or account before its first authenticated call.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/openmeteo

## License

Apache-2.0
