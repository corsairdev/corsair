# @corsair-dev/fred

Search economic series, read historical observations and track releases with the FRED® API. This product uses the FRED® API but is not endorsed or certified by the Federal Reserve Bank of St. Louis.

## Install

```bash
pnpm add @corsair-dev/fred
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `categories.children` | `fred.api.categories.children` | `read` | Browse child categories. |
| `categories.get` | `fred.api.categories.get` | `read` | Read a category by ID. |
| `categories.related` | `fred.api.categories.related` | `read` | Find related categories. |
| `categories.relatedTags` | `fred.api.categories.relatedTags` | `read` | Find related tags in a category. |
| `categories.series` | `fred.api.categories.series` | `read` | Browse series in a category. |
| `categories.tags` | `fred.api.categories.tags` | `read` | Browse tags in a category. |
| `releases.calendar` | `fred.api.releases.calendar` | `read` | Read the release calendar across publishers. |
| `releases.dates` | `fred.api.releases.dates` | `read` | Find dates for a single release. |
| `releases.get` | `fred.api.releases.get` | `read` | Read release information. |
| `releases.list` | `fred.api.releases.list` | `read` | List data releases. |
| `releases.relatedTags` | `fred.api.releases.relatedTags` | `read` | Find additional tags for a release. |
| `releases.series` | `fred.api.releases.series` | `read` | List the series in a release. |
| `releases.sources` | `fred.api.releases.sources` | `read` | Look up the publishers of a release. |
| `releases.tags` | `fred.api.releases.tags` | `read` | Find tags for a release. |
| `series.categories` | `fred.api.series.categories` | `read` | Find the categories containing a series. |
| `series.get` | `fred.api.series.get` | `read` | Read the title, units and frequency for one series. |
| `series.observations` | `fred.api.series.observations` | `read` | Retrieve values by observation date and real-time period. |
| `series.relatedTags` | `fred.api.series.relatedTags` | `read` | Find additional tags for matching series. |
| `series.release` | `fred.api.series.release` | `read` | Look up the release for a series. |
| `series.search` | `fred.api.series.search` | `read` | Find series by keyword or identifier. |
| `series.searchTags` | `fred.api.series.searchTags` | `read` | Identify tags for a series search. |
| `series.tags` | `fred.api.series.tags` | `read` | List the tags on a series. |
| `series.updates` | `fred.api.series.updates` | `read` | Page through recently updated series. |
| `series.vintages` | `fred.api.series.vintages` | `read` | List dates when series data changed. |
| `sources.get` | `fred.api.sources.get` | `read` | Read one data publisher by ID. |
| `sources.list` | `fred.api.sources.list` | `read` | Browse data publishers. |
| `sources.releases` | `fred.api.sources.releases` | `read` | List releases from a publisher. |
| `tags.list` | `fred.api.tags.list` | `read` | Search available tags. |
| `tags.related` | `fred.api.tags.related` | `read` | Find tags related to a tag set. |
| `tags.series` | `fred.api.tags.series` | `read` | Discover series matching all specified tags. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fred

## License

Apache-2.0
