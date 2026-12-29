# @corsair-dev/oddsrelay

Sports betting odds from OddsRelay: 240+ bookmakers live in the UK & Ireland and 20 more regions. It has prices before the start, in play and in the past. The UK & Ireland also has betting exchange prices. Matched boards there put back and lay prices side by side.

## Install

```bash
pnpm add @corsair-dev/oddsrelay
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bookmakers.list` | `oddsrelay.api.bookmakers.list` | `read` | List the bookmakers and betting exchanges of a region with their keys. Costs no tokens. |
| `coverage.get` | `oddsrelay.api.coverage.get` | `read` | See the market keys of one board and which bookmakers carry which sports on it. Market keys differ from board to board, so look here first. Costs no tokens. |
| `coverage.getForKey` | `oddsrelay.api.coverage.getForKey` | `read` | See how many events each bookmaker has now per sport on one board, and when it was last read. Costs no tokens. |
| `events.list` | `oddsrelay.api.events.list` | `read` | List the events of a sport or competition with their IDs, teams and start times, but no prices. Give these IDs to odds.getRaw to pay for a few events only. Costs no tokens. |
| `events.listChanges` | `oddsrelay.api.events.listChanges` | `read` | Follow what happens to events since a position from events.listStates: starts, new kick-off times, merged IDs. Call again with meta.next_since. Costs no tokens. |
| `events.listStates` | `oddsrelay.api.events.listStates` | `read` | See what became of events: still to come, started, withdrawn, or merged into another ID. Keep meta.since of the first page to follow them with events.listChanges. Costs no tokens. |
| `health.get` | `oddsrelay.api.health.get` | `read` | See how old the prices of each board are and how many events it holds. Costs no tokens. |
| `historical.downloadFile` | `oddsrelay.api.historical.downloadFile` | `read` | Download one file of past prices: a sport on one day, every bookmaker and market, as a gzip CSV of up to 25 MB. Spends tokens by its size, in full even when the download breaks off. historical.listFiles shows the price, and nothing is spent when it is above maxTokens. |
| `historical.getClosing` | `oddsrelay.api.historical.getClosing` | `read` | Read the opening and closing prices of a day's events, with the highest and lowest price and the number of moves. Spends tokens, the same for each page whatever it holds: the price is checked first, and nothing is spent when it is above maxTokens. |
| `historical.getEventOdds` | `oddsrelay.api.historical.getEventOdds` | `read` | Read every price change of one event within 24 hours in the past. Spends tokens, the same for each page whatever it holds: the price is checked first, and nothing is spent when it is above maxTokens. |
| `historical.getOdds` | `oddsrelay.api.historical.getOdds` | `read` | Read the prices of a sport as they stood at a time in the past. A day is added the night after it ends. Spends tokens, the same for each page whatever it holds and lately 1,000, so it needs a higher maxTokens: the price is checked first, and nothing is spent when it is above maxTokens. |
| `historical.listFiles` | `oddsrelay.api.historical.listFiles` | `read` | List the files of past prices, one for each sport and day, with their size and price. Costs no tokens. |
| `odds.getBoard` | `oddsrelay.api.odds.getBoard` | `read` | Read a matched board of the UK and Ireland: each bookmaker's back price beside the lay prices of the exchanges, or the best prices that cover every outcome (dutching). Spends tokens: the price is checked first, and nothing is spent when it is above maxTokens. |
| `odds.getEvent` | `oddsrelay.api.odds.getEvent` | `read` | Read every price of one event, all markets and bookmakers, which can be several MB for a football match. When you need a few markets only, odds.getRaw with the ID of the event costs less. Spends tokens: the price is checked first, and nothing is spent when it is above maxTokens. |
| `odds.getRaw` | `oddsrelay.api.odds.getRaw` | `read` | Read each bookmaker's own prices for a sport or for the events you name, in any region, before the start or in play. Name the markets and bookmakers you need, because each one adds to the price. Spends tokens: the price is checked first, and nothing is spent when it is above maxTokens. |
| `pricing.get` | `oddsrelay.api.pricing.get` | `read` | Read the table of a region that every price is worked out from. For the price of one call, pass quote to that call instead. Costs no tokens. |
| `regions.list` | `oddsrelay.api.regions.list` | `read` | List the regions this API key can read, and whether each has matched boards and exchanges. Costs no tokens. |
| `sports.list` | `oddsrelay.api.sports.list` | `read` | List every name of a sport or competition in a region with its key, 250 a page and over 1,000 in uk. To find one, sports.search is shorter. Costs no tokens. |
| `sports.search` | `oddsrelay.api.sports.search` | `read` | Find the key of a sport or competition by its name, such as premier league or nba. The other operations take it as sports, except historical.getOdds and historical.getClosing, which go by an event's sport_key: events.listStates shows it for events that have started. One competition has many names at the bookmakers, and this gives each competition once. Costs no tokens. |
| `status.get` | `oddsrelay.api.status.get` | `read` | See whether the prices of each board in a region are up to date: ok, slow or stale. Costs no tokens. |
| `usage.get` | `oddsrelay.api.usage.get` | `read` | See the plan of the account, the tokens left and when they reset, and what this API key can read. Costs no tokens. |

## Auth

Create a server key in the OddsRelay dashboard at https://app.oddsrelay.io. It starts with or_live_. A new account has 50,000 tokens for 14 days.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/oddsrelay

## License

Apache-2.0
