# @corsair-dev/iqair

Read worldwide AirVisual air quality, weather and station data.

## Install

```bash
pnpm add @corsair-dev/iqair
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `cities.get` | `iqair.api.cities.get` | `read` | Read current city air quality and weather. Richer readings depend on your API plan. |
| `cities.getNearest` | `iqair.api.cities.getNearest` | `read` | Read the nearest city by GPS coordinates or a supplied IP address. An empty request uses the server or proxy outbound IP. |
| `cities.list` | `iqair.api.cities.list` | `read` | List supported cities by English state and country names. |
| `cities.listRanking` | `iqair.api.cities.listRanking` | `read` | List ranked cities worldwide or in one country. Availability depends on your subscription. |
| `countries.list` | `iqair.api.countries.list` | `read` | List countries with AirVisual air quality data. |
| `states.list` | `iqair.api.states.list` | `read` | List supported states and regions by English country name. |
| `stations.get` | `iqair.api.stations.get` | `read` | Read air quality and weather for a monitoring station by English station, city, state and country names. |
| `stations.getNearest` | `iqair.api.stations.getNearest` | `read` | Read the nearest reporting station by GPS coordinates or a supplied IP address. An empty request uses the server or proxy outbound IP. |
| `stations.list` | `iqair.api.stations.list` | `read` | List monitoring stations operating in the specified city, state and country. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/iqair

## License

Apache-2.0
