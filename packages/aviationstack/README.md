# @corsair-dev/aviationstack

Look up flights, airport schedules, and airline and airport reference data.

## Install

```bash
pnpm add @corsair-dev/aviationstack
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `aircraftTypes.list` | `aviationstack.api.aircraftTypes.list` | `read` | Look up aircraft types in the aviation catalog. |
| `airlines.list` | `aviationstack.api.airlines.list` | `read` | Look up airlines in the aviation catalog. |
| `airplanes.list` | `aviationstack.api.airplanes.list` | `read` | Look up airplane records in the aviation catalog. |
| `airports.list` | `aviationstack.api.airports.list` | `read` | Look up airports in the aviation catalog. |
| `cities.list` | `aviationstack.api.cities.list` | `read` | Look up aviation cities in the aviation catalog. |
| `countries.list` | `aviationstack.api.countries.list` | `read` | Look up aviation countries in the aviation catalog. |
| `flights.list` | `aviationstack.api.flights.list` | `read` | List real-time or historical flights. |
| `routes.list` | `aviationstack.api.routes.list` | `read` | List airline routes and their airports. |
| `schedules.listFuture` | `aviationstack.api.schedules.listFuture` | `read` | Get airport flight schedules for a future date. |
| `schedules.listTimetable` | `aviationstack.api.schedules.listTimetable` | `read` | Get current arrivals or departures for an airport. |
| `taxes.list` | `aviationstack.api.taxes.list` | `read` | Look up aviation tax codes in the aviation catalog. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/aviationstack

## License

Apache-2.0
