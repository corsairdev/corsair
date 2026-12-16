# @corsair-dev/opoint

Pull Opoint SafeFeed and StoredSearch news feeds and manage stored searches.

## Install

```bash
pnpm add @corsair-dev/opoint
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getUsage` | `opoint.api.account.getUsage` | `read` | Read usage totals and activity for the token’s account and selected date range. |
| `safeFeeds.get` | `opoint.api.safeFeeds.get` | `read` | Retrieve configuration and metadata for a SafeFeed that the account can access. |
| `safeFeeds.getStats` | `opoint.api.safeFeeds.getStats` | `read` | Get statistics for a specific safefeed with timestamp filtering. Required query parameters: - start_time: Unix timestamp (seconds since epoch) - end_time: Unix timestamp (seconds since epoch). |
| `safeFeeds.list` | `opoint.api.safeFeeds.list` | `read` | List the SafeFeeds available to the current account. Use an ID to fetch its articles. |
| `safeFeeds.listCheckpoints` | `opoint.api.safeFeeds.listCheckpoints` | `read` | Get named last ids for a specific safefeed. |
| `safeFeeds.listLogs` | `opoint.api.safeFeeds.listLogs` | `read` | Get logs for a specific safefeed with timestamp filtering. Required query parameters: - start_time: Unix timestamp (seconds since epoch) - end_time: Unix timestamp (seconds since epoch) Optional query parameters: - limit: Maximum number of records to return (default: 100) - offset: Number of records to skip (default: 0). |
| `safeFeeds.pull` | `opoint.api.safeFeeds.pull` | `read` | Fetch SafeFeed articles. Set lastid to ? to obtain an initial checkpoint, then use the response searchresult.search_start value as the next lastid. |
| `storedSearches.create` | `opoint.api.storedSearches.create` | `destructive` | Register a search that matches newly crawled articles. Backfill can collect up to 25,000 past articles. |
| `storedSearches.createMany` | `opoint.api.storedSearches.createMany` | `destructive` | Register multiple StoredSearches in a single call. Each can include up to 25,000 past articles when backfill is enabled. |
| `storedSearches.delete` | `opoint.api.storedSearches.delete` | `destructive` | Delete an existing stored search. |
| `storedSearches.get` | `opoint.api.storedSearches.get` | `read` | Returns full details for a single stored search including access groups. |
| `storedSearches.list` | `opoint.api.storedSearches.list` | `read` | Returns a list of the user's stored searches. |
| `storedSearches.pull` | `opoint.api.storedSearches.pull` | `read` | Pull matching articles from stored searches within a time window. Use searchresult.next_from from the response to continue. |
| `storedSearches.replace` | `opoint.api.storedSearches.replace` | `destructive` | Replace the configuration of a running StoredSearch. The request can backfill up to 25,000 existing articles. |
| `storedSearches.update` | `opoint.api.storedSearches.update` | `destructive` | Update selected attributes of a running StoredSearch. The search determines which new articles enter the feed. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/opoint

## License

Apache-2.0
