# @corsair-dev/theoddsapi

The Odds API plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/theoddsapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `events.list` | `theoddsapi.api.events.list` | `read` | List upcoming events for one sport. Bookmaker prices are not returned or stored. |
| `events.markets` | `theoddsapi.api.events.markets` | `read` | Get markets for one event. Bookmaker prices are not returned or stored. |
| `events.odds` | `theoddsapi.api.events.odds` | `read` | Get odds for one event. Bookmaker prices are not returned or stored. |
| `odds.get` | `theoddsapi.api.odds.get` | `read` | Get upcoming odds for one sport. Bookmaker prices are not returned or stored. |
| `odds.legacy` | `theoddsapi.api.odds.legacy` | `read` | Get odds from the v3 endpoint. Bookmaker prices are not returned or stored. |
| `participants.list` | `theoddsapi.api.participants.list` | `read` | List participants for one sport. Bookmaker prices are not returned or stored. |
| `scores.get` | `theoddsapi.api.scores.get` | `read` | Get scores for one sport. Bookmaker prices are not returned or stored. |
| `sports.list` | `theoddsapi.api.sports.list` | `read` | List in-season sports. Bookmaker prices are not returned or stored. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/theoddsapi

## License

Apache-2.0
