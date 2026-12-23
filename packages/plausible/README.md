# @corsair-dev/plausible

Plausible plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/plausible
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `events.record` | `plausible.api.events.record` | `write` | Record a pageview or custom event |
| `goals.list` | `plausible.api.goals.list` | `read` | List goals for a site |
| `guests.list` | `plausible.api.guests.list` | `read` | List guests invited to a site |
| `health.get` | `plausible.api.health.get` | `read` | Check that the Plausible API is up |
| `plugins.capabilities` | `plausible.api.plugins.capabilities` | `read` | Read which plugin features a token can use |
| `props.list` | `plausible.api.props.list` | `read` | List custom property names for a site |
| `sites.get` | `plausible.api.sites.get` | `read` | Read a site domain and timezone |
| `sites.list` | `plausible.api.sites.list` | `read` | List site domains |
| `stats.breakdown` | `plausible.api.stats.breakdown` | `read` | Break a site stats property into rows |
| `stats.query` | `plausible.api.stats.query` | `read` | Query site stats |
| `stats.realtime` | `plausible.api.stats.realtime` | `read` | Read how many visitors are on a site now |
| `stats.timeseries` | `plausible.api.stats.timeseries` | `read` | Read site stats over time |
| `teams.list` | `plausible.api.teams.list` | `read` | List teams the key can access |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/plausible

## License

Apache-2.0
