# @corsair-dev/electricitymaps

Compare grid carbon intensity, renewable share and carbon-free electricity by zone or coordinates with Electricity Maps v5.

## Install

```bash
pnpm add @corsair-dev/electricitymaps
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `carbonFreeEnergy.getLatest` | `electricitymaps.api.carbonFreeEnergy.getLatest` | `read` | Read the freshest available carbon-free energy share measurement. |
| `carbonFreeEnergy.getRange` | `electricitymaps.api.carbonFreeEnergy.getRange` | `read` | Read carbon-free energy share over an inclusive time range. Missing measurements have null values. |
| `carbonIntensity.getForecast` | `electricitymaps.api.carbonIntensity.getForecast` | `read` | Get a carbon intensity forecast for the selected horizon. |
| `carbonIntensity.getLatest` | `electricitymaps.api.carbonIntensity.getLatest` | `read` | Read the freshest available carbon intensity measurement. |
| `carbonIntensity.getPast` | `electricitymaps.api.carbonIntensity.getPast` | `read` | Read grid intensity at a specific time. |
| `carbonIntensity.getRange` | `electricitymaps.api.carbonIntensity.getRange` | `read` | Read carbon intensity over an inclusive time range. Missing measurements have null values. |
| `renewableEnergy.getLatest` | `electricitymaps.api.renewableEnergy.getLatest` | `read` | Read the freshest available renewable energy share measurement. |
| `renewableEnergy.getRange` | `electricitymaps.api.renewableEnergy.getRange` | `read` | Read renewable energy share over an inclusive time range. Missing measurements have null values. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/electricitymaps

## License

Apache-2.0
