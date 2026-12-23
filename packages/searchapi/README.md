# @corsair-dev/searchapi

SearchAPI plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/searchapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.analytics` | `searchapi.api.account.analytics` | `read` | Count your searches and their success rate, by engine and by day or hour. |
| `account.get` | `searchapi.api.account.get` | `read` | Read account usage and the hourly limit. |
| `engines.get` | `searchapi.api.engines.get` | `read` | Read one engine's parameters: which are required, their types, defaults and allowed values. Uses no search. |
| `engines.list` | `searchapi.api.engines.list` | `read` | Find a SearchAPI engine by what it does (tiktok comments, flights, app reviews). Uses no search. |
| `links.resolve` | `searchapi.api.links.resolve` | `read` | Turn the link_token values Google and Brave results carry into the pages they point to. Uses no search. |
| `locations.list` | `searchapi.api.locations.list` | `read` | Look up Google locations by name. |
| `searches.get` | `searchapi.api.searches.get` | `read` | Read a cached search by id. Result rows are not stored. |
| `searches.html` | `searchapi.api.searches.html` | `read` | Read cached search HTML by id. The HTML is not stored. |
| `searches.run` | `searchapi.api.searches.run` | `read` | Run a search on any of 411 SearchAPI engines (google, google_maps, bing, youtube, amazon_search, tiktok_profile, ...). Uses one search. Results are not stored. |

## Auth

Auth: API key, or `authType: 'managed_pricing'` to run searches on Corsair's key, billed in Corsair credits. With an API key, Corsair prompts your tenant for it on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/searchapi

## License

Apache-2.0
