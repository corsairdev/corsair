# @corsair-dev/crawlbase

Crawl web pages through proxies with optional JavaScript rendering, run Enterprise Crawler queues, and read pages from Cloud Storage through the Crawlbase API.

## Install

```bash
pnpm add @corsair-dev/crawlbase
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getUsage` | `crawlbase.api.account.getUsage` | `read` | Monthly usage for one product, optionally with the previous month. Limited to 1 request per 5 minutes: a second call inside the window answers 429 with the reset time (X-RateLimit-Reset) and is not retried. |
| `crawlers.create` | `crawlbase.api.crawlers.create` | `write` | Create a named crawler for the connected token's type (Normal or JavaScript). Without callback_url its results go to Cloud Storage; with one, Crawlbase POSTs each result there, gzip-compressed. The delivery mode is fixed at creation. |
| `crawlers.delete` | `crawlbase.api.crawlers.delete` | `destructive` | Delete a crawler and everything still queued in it; there is no undo. |
| `crawlers.get` | `crawlbase.api.crawlers.get` | `read` | A crawler's delivery target (callback_url), token type, status (active or paused) and the number of pages waiting in it. For a Storage-mode crawler, callback_url is Crawlbase's storage webhook, which ends with the account token: it is returned as ***. An unknown name answers 404. |
| `crawlers.getStats` | `crawlbase.api.crawlers.getStats` | `read` | Queue depth, concurrency and crawl counts across all crawlers, per crawler and with a daily history (optionally limited to a date range). An account with no crawlers gets an empty object (live 2026-12-08). |
| `crawlers.pause` | `crawlbase.api.crawlers.pause` | `write` | Pause a crawler: pushed URLs keep queueing but are not crawled until it is unpaused. |
| `crawlers.purge` | `crawlbase.api.crawlers.purge` | `destructive` | Empty a crawler's queue: every pending URL is dropped, with no undo; the crawler stays. A crawler name that does not exist answers 400 "Invalid Crawler" (live 2026-12-08), not 404. |
| `crawlers.push` | `crawlbase.api.crawlers.push` | `destructive` | Enqueue one URL in an Enterprise Crawler and return its rid. The crawler crawls it in the background at its own concurrency and delivers the result to its delivery target (its webhook, or Cloud Storage for a crawler created without callback_url). Each crawl is charged. At most 30 pushes per second per token; a crawler holds up to 100,000 waiting URLs. |
| `crawlers.unpause` | `crawlbase.api.crawlers.unpause` | `destructive` | Unpause a crawler so it resumes crawling (and spending credits on) its queue. |
| `crawlers.update` | `crawlbase.api.crawlers.update` | `write` | Change a crawler's webhook URL. Results crawled after the change go to the new URL. |
| `pages.get` | `crawlbase.api.pages.get` | `read` | Crawl a page through Crawlbase proxies, optionally rendering JavaScript, and return its body with the crawl metadata (cb_status, original_status, url). Charged only when cb_status is 200 or 207 and the target answered a success (or a status listed in custom_success_codes); failed crawls (HTTP 520) are free and are retried twice. |
| `pages.post` | `crawlbase.api.pages.post` | `destructive` | Forward a form or JSON body to the target with POST and return its answer. Normal token only: the JavaScript token and rendering options do not apply to POST. The target decides whether to accept the body; its answer shows in originalStatus. |
| `pages.put` | `crawlbase.api.pages.put` | `destructive` | Forward a body to the target with PUT and return its answer; the same rules as pages.post (Normal token only). |
| `pages.queue` | `crawlbase.api.pages.queue` | `read` | Async mode: Crawlbase queues the crawl and answers at once with its rid; the result is stored in Cloud Storage, where storage.get reads it by rid once the crawl finishes (seconds for a plain page). Charged like pages.get. The webhook callback is left out. |
| `storage.count` | `crawlbase.api.storage.count` | `read` | Count the pages currently in Cloud Storage. |
| `storage.delete` | `crawlbase.api.storage.delete` | `destructive` | Delete one page from Cloud Storage by rid; there is no undo. |
| `storage.deleteMany` | `crawlbase.api.storage.deleteMany` | `destructive` | Delete stored pages by rid. Each rid gets its own result: status true with "Deleted", or status false with "Not Found" or "Failed" (a rid that was never stored answered "Failed" live on 2026-12-08). |
| `storage.get` | `crawlbase.api.storage.get` | `read` | Read a stored page (stored with store=true, pages.queue or a Storage-mode crawler) by rid, or the most recent one stored for a URL. Free. Pass exactly one of rid and url. A rid that is not in storage answers 404 Not Found. |
| `storage.getMany` | `crawlbase.api.storage.getMany` | `read` | Read up to 100 stored pages by rid, decoded. A rid that is not in storage is left out of the answer. Free. The auto_delete flag is left out: use storage.deleteMany. |
| `storage.list` | `crawlbase.api.storage.list` | `read` | Page through the rids in storage. Start with scroll=true and replay the returned scroll_id (without scroll) for the next page; a scroll_id expires after about 15 seconds of inactivity. |
| `userAgents.getRandom` | `crawlbase.api.userAgents.getRandom` | `read` | Random User-Agent strings weighted to match real traffic. Free; limited to 1 request per second. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/crawlbase

## License

Apache-2.0
