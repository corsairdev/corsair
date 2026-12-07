# @corsair-dev/theoddsapi

The Odds API plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/theoddsapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `events.list` | `theoddsapi.api.events.list` | `read` | List live and upcoming events for a sport (id, teams, start time) without odds. Free: costs no usage credits. |
| `events.markets` | `theoddsapi.api.events.markets` | `read` | List the market keys each bookmaker currently offers for one event. Costs 1 credit. |
| `events.odds` | `theoddsapi.api.events.odds` | `read` | Get one event's odds for any market, including player props and alternate lines. Costs 1 credit per market returned per region. |
| `historical.eventMarkets` | `theoddsapi.api.historical.eventMarkets` | `read` | List the market keys each bookmaker offered for one event at a past time (the event must have existed then; take its id from historical.events). Costs 1 credit; answered on a free key in our 12-02 test. |
| `historical.eventOdds` | `theoddsapi.api.historical.eventOdds` | `read` | Get one event's odds for any market as they were at a past time (take the event id from historical.events). Paid plans only; costs 10 credits per market returned per region. |
| `historical.events` | `theoddsapi.api.historical.events` | `read` | List a sport's events as they were at a past time, without odds, with the previous and next snapshot times. Costs 1 credit (nothing when empty); answered on a free key in our 12-02 test. |
| `historical.odds` | `theoddsapi.api.historical.odds` | `read` | Get a sport's odds as they were at a past time (snapshots every 5-10 minutes since June 2020), with the previous and next snapshot times. Paid plans only; costs 10 credits per market per region. |
| `odds.get` | `theoddsapi.api.odds.get` | `read` | Get live and upcoming games for a sport with each bookmaker's prices for the chosen markets (h2h, spreads, totals, outrights) and regions. Costs 1 credit per market per region; an empty result costs nothing. |
| `odds.legacy` | `theoddsapi.api.odds.legacy` | `read` | Get odds from the legacy v3 API (`/v3/odds`, one region and market). Prefer odds.get; kept for callers still on v3. Costs 1 credit. |
| `participants.list` | `theoddsapi.api.participants.list` | `read` | List the teams or players of a sport (id and full name). Costs 1 credit. |
| `scores.get` | `theoddsapi.api.scores.get` | `read` | Get live, upcoming and (with daysFrom 1-3) recently completed games for a sport with their scores. Costs 1 credit, or 2 with daysFrom. |
| `sports.list` | `theoddsapi.api.sports.list` | `read` | List sports and leagues with their keys (in season only unless all is true). Free: costs no usage credits. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/theoddsapi

## License

Apache-2.0
