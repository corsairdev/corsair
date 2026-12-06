# Plugin catalogs

Some plugins run hundreds of things through one generic action: anyapi's
endpoints by SKU, Apify's Actors, fal's and Replicate's models. Their endpoint
metadata only says "run one by id", so an agent searching Corsair's catalog
can't see that anyapi transcribes Instagram reels. Each file pair here lists
those entries for one plugin, named by its plugin id:

- `<id>.mjs` says how to list them (a `CatalogSource`, see `scripts/plugin-catalogs.mjs`).
- `<id>.json` is the list as last read, committed.

`pnpm build:explorer-catalog` copies each list into
`explorer/data/plugins/<id>.json` as `catalog`, which Hub's action finder
reads. That build makes no requests. The files live here, not in the plugin's
package, because they don't ship: refreshing one releases nothing.

Refresh the lists with the key a source names in `needs` set in the environment
(Replicate's `REPLICATE_API_TOKEN`; a free Replicate account has one). A source
without its key, or one that fails, keeps its last list, so a refresh without
any key still updates the public ones.

The catalog bot (`.github/workflows/catalog-bot.yml`) refreshes them on every
run, daily at least, so new models and endpoints reach its PR within a day.
By hand:

```sh
pnpm refresh:plugin-catalogs                  # all; add --only anyapi,fal for some
pnpm build:explorer-catalog
```

To add a plugin: write `<id>.mjs` with `via` (the action that runs an entry),
`hint` (how an agent calls one) and `read`, which returns `{ args, description }`
per entry, then refresh.
