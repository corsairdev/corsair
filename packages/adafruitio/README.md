# @corsair-dev/adafruitio

Manage Adafruit IO feeds, data points, groups, and dashboards through the HTTP API.

## Install

```bash
pnpm add @corsair-dev/adafruitio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `adafruitio.api.account.get` | `read` | Get information about the current user. Uses the connected Adafruit IO account. |
| `account.getThrottle` | `adafruitio.api.account.getThrottle` | `read` | Get the user's data rate limit and current activity level. Uses the connected Adafruit IO account. |
| `dashboards.create` | `adafruitio.api.dashboards.create` | `destructive` | Create a new Dashboard. Uses the connected Adafruit IO account. |
| `dashboards.delete` | `adafruitio.api.dashboards.delete` | `destructive` | Delete an existing Dashboard. Uses the connected Adafruit IO account. |
| `dashboards.get` | `adafruitio.api.dashboards.get` | `read` | Returns Dashboard based on ID. Uses the connected Adafruit IO account. |
| `dashboards.list` | `adafruitio.api.dashboards.list` | `read` | The Dashboards endpoint returns information about the user's dashboards. . Uses the connected Adafruit IO account. |
| `dashboards.update` | `adafruitio.api.dashboards.update` | `destructive` | Replace an existing Dashboard. Uses the connected Adafruit IO account. |
| `data.chart` | `adafruitio.api.data.chart` | `read` | The Chart API is what we use on io.adafruit.com to populate charts over varying timespans with a consistent number of data points. The maximum number of points returned is 480. This API works by aggregating slices of time into a single value by averaging. All time-based parameters are optional, if none are given it will default to 1 hour at the finest-grained resolution possible. Uses the connected Adafruit IO account. |
| `data.create` | `adafruitio.api.data.create` | `destructive` | Publish a reading to a feed. This can trigger configured automations or connected devices. |
| `data.createBatch` | `adafruitio.api.data.createBatch` | `destructive` | Publish multiple readings to one feed with history enabled. Each value counts toward the data rate and may trigger automations. |
| `data.delete` | `adafruitio.api.data.delete` | `destructive` | Delete existing Data. Uses the connected Adafruit IO account. |
| `data.get` | `adafruitio.api.data.get` | `read` | Returns data based on feed key. Uses the connected Adafruit IO account. |
| `data.getLatest` | `adafruitio.api.data.getLatest` | `destructive` | Return the latest reading and move the feed queue pointer to the end. |
| `data.getOldest` | `adafruitio.api.data.getOldest` | `destructive` | Return the oldest reading and move the feed queue pointer to the beginning. |
| `data.list` | `adafruitio.api.data.list` | `read` | List feed readings. The default is 100 records, with a maximum of 1000. Pass nextBefore as before and nextEndTime as end_time to continue with the same start_time and limit. |
| `data.update` | `adafruitio.api.data.update` | `destructive` | Replace existing Data. Uses the connected Adafruit IO account. |
| `feeds.create` | `adafruitio.api.feeds.create` | `destructive` | Create a new Feed. Uses the connected Adafruit IO account. |
| `feeds.delete` | `adafruitio.api.feeds.delete` | `destructive` | Delete an existing Feed. Uses the connected Adafruit IO account. |
| `feeds.get` | `adafruitio.api.feeds.get` | `read` | Returns feed based on the feed key. Uses the connected Adafruit IO account. |
| `feeds.getDetails` | `adafruitio.api.feeds.getDetails` | `read` | Returns more detailed feed record based on the feed key. Uses the connected Adafruit IO account. |
| `feeds.list` | `adafruitio.api.feeds.list` | `read` | The Feeds endpoint returns information about the user's feeds. The response includes the latest value of each feed, and other metadata about each feed. Uses the connected Adafruit IO account. |
| `feeds.update` | `adafruitio.api.feeds.update` | `destructive` | Replace an existing Feed. Uses the connected Adafruit IO account. |
| `groups.addFeed` | `adafruitio.api.groups.addFeed` | `destructive` | Add an existing Feed to a Group. Uses the connected Adafruit IO account. |
| `groups.create` | `adafruitio.api.groups.create` | `destructive` | Create a new Group. Uses the connected Adafruit IO account. |
| `groups.createData` | `adafruitio.api.groups.createData` | `destructive` | Publish readings to several feeds in one group. Missing feeds can be created automatically, inaccessible feeds can be skipped, and writes may trigger automations. |
| `groups.createFeed` | `adafruitio.api.groups.createFeed` | `destructive` | Create a new Feed in a Group. Uses the connected Adafruit IO account. |
| `groups.createFeedData` | `adafruitio.api.groups.createFeedData` | `destructive` | Publish a reading to a feed in the named group. This can trigger configured automations or connected devices. |
| `groups.createFeedDataBatch` | `adafruitio.api.groups.createFeedDataBatch` | `destructive` | Publish multiple readings to a feed in the named group. Each value counts toward the data rate and may trigger automations. |
| `groups.delete` | `adafruitio.api.groups.delete` | `destructive` | Delete the group, and permanently delete its data and feeds that belong exclusively to this group. The default group cannot be deleted. |
| `groups.get` | `adafruitio.api.groups.get` | `read` | Returns Group based on ID. Uses the connected Adafruit IO account. |
| `groups.list` | `adafruitio.api.groups.list` | `read` | The Groups endpoint returns information about the user's groups. The response includes the latest value of each feed in the group, and other metadata about the group. . Uses the connected Adafruit IO account. |
| `groups.listFeedData` | `adafruitio.api.groups.listFeedData` | `read` | List readings by group and feed key. Pass nextBefore as before and nextEndTime as end_time to continue with the same start_time and limit. |
| `groups.listFeeds` | `adafruitio.api.groups.listFeeds` | `read` | The Group Feeds endpoint returns information about the user's feeds. The response includes the latest value of each feed, and other metadata about each feed, but only for feeds within the given group. Uses the connected Adafruit IO account. |
| `groups.removeFeed` | `adafruitio.api.groups.removeFeed` | `destructive` | Remove an existing feed from a group. This may change its group-scoped key and break callers using that key. |
| `groups.update` | `adafruitio.api.groups.update` | `destructive` | Replace an existing Group. Uses the connected Adafruit IO account. |

## Auth

Auth: store an Adafruit IO key and the account username, or pass `adafruitio({ key, username })` for the default tenant.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/adafruitio

## License

Apache-2.0
