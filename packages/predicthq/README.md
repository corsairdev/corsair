# @corsair-dev/predicthq

Find places, estimate a search radius, and explore local events and broadcast audiences in PredictHQ.

## Install

```bash
pnpm add @corsair-dev/predicthq
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `broadcasts.count` | `predicthq.api.broadcasts.count` | `read` | Count broadcasts by status, location, time or audience. |
| `broadcasts.search` | `predicthq.api.broadcasts.search` | `read` | List broadcasts with projected viewership and associated event details. |
| `events.count` | `predicthq.api.events.count` | `read` | Summarize event counts by category and label. |
| `events.search` | `predicthq.api.events.search` | `read` | Filter events by place, time, rank, keyword or category. |
| `places.hierarchies` | `predicthq.api.places.hierarchies` | `read` | Read ordered administrative levels around a place. |
| `places.radius` | `predicthq.api.places.radius` | `read` | Estimate an industry-specific search radius for a coordinate. |
| `places.search` | `predicthq.api.places.search` | `read` | Search for place identifiers by name, location or country. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/predicthq

## License

Apache-2.0
