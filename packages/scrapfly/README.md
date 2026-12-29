# @corsair-dev/scrapfly

Scrape pages, take screenshots, extract structured data, and crawl, search and query whole websites with the Scrapfly API.

## Install

```bash
pnpm add @corsair-dev/scrapfly
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `scrapfly.api.account.get` | `read` | Get the account, project and subscription details, with the credits used and left. |
| `alerts.get` | `scrapfly.api.alerts.get` | `destructive` | Get one alert definition, including its webhook signing secret (hmac_key). |
| `alerts.listMetricFamilies` | `scrapfly.api.alerts.listMetricFamilies` | `read` | List the metrics an alert can watch, with their unit, product and allowed dimensions. |
| `alerts.test` | `scrapfly.api.alerts.test` | `destructive` | Send a test notification (transition test_fire) to every channel configured on an alert. |
| `crawls.cancel` | `scrapfly.api.crawls.cancel` | `write` | Cancel a running crawl; the pages already crawled stay available. |
| `crawls.create` | `scrapfly.api.crawls.create` | `destructive` | Start a crawl of a website from a seed URL or a URL list, with content formats, extraction and limits. |
| `crawls.extract` | `scrapfly.api.crawls.extract` | `read` | Extract structured data matching a JSON Schema from the pages of one or more crawls. |
| `crawls.getArtifact` | `scrapfly.api.crawls.getArtifact` | `read` | Download a finished crawl as a WARC or HAR archive file. |
| `crawls.getContents` | `scrapfly.api.crawls.getContents` | `read` | Get the extracted content of a crawl's pages, one page by URL or every page in pages of up to 50. |
| `crawls.getStatus` | `scrapfly.api.crawls.getStatus` | `read` | Get the status, counters, stop reason, search index and refresh state of a crawl. |
| `crawls.listRefreshHistory` | `scrapfly.api.crawls.listRefreshHistory` | `read` | List a crawl's refresh runs, oldest first, with URLs added, updated, removed and failed. |
| `crawls.listUrls` | `scrapfly.api.crawls.listUrls` | `read` | List the URLs of a crawl, one per line, filtered by status (first 50). |
| `crawls.prompt` | `scrapfly.api.crawls.prompt` | `read` | Ask a question answered from the pages of one or more crawls, with citations. |
| `crawls.promptOne` | `scrapfly.api.crawls.promptOne` | `read` | Ask a question answered from the pages of one crawl, with citations. |
| `crawls.refresh` | `scrapfly.api.crawls.refresh` | `destructive` | Re-crawl a crawl's URLs now (needs refresh enabled), spending credits like the first run. |
| `crawls.search` | `scrapfly.api.crawls.search` | `read` | Search the pages of one or more crawls created with search enabled (semantic and full-text). |
| `crawls.searchOne` | `scrapfly.api.crawls.searchOne` | `read` | Search the pages of one crawl that was created with search enabled (semantic and full-text). |
| `crawls.updateRefresh` | `scrapfly.api.crawls.updateRefresh` | `destructive` | Turn a crawl's automatic refresh on or off, or change its interval. |
| `crawlSchedules.cancel` | `scrapfly.api.crawlSchedules.cancel` | `destructive` | Cancel a crawl schedule for good (it cannot be resumed). |
| `crawlSchedules.create` | `scrapfly.api.crawlSchedules.create` | `destructive` | Create a recurring crawl schedule that posts each result to a webhook. |
| `crawlSchedules.execute` | `scrapfly.api.crawlSchedules.execute` | `destructive` | Fire a crawl schedule now, outside its recurrence. |
| `crawlSchedules.get` | `scrapfly.api.crawlSchedules.get` | `read` | Get one crawl schedule. |
| `crawlSchedules.list` | `scrapfly.api.crawlSchedules.list` | `read` | List the crawl schedules of the key's project and environment. |
| `crawlSchedules.pause` | `scrapfly.api.crawlSchedules.pause` | `write` | Pause a crawl schedule; missed fires are not replayed. |
| `crawlSchedules.resume` | `scrapfly.api.crawlSchedules.resume` | `destructive` | Resume a paused crawl schedule. |
| `crawlSchedules.update` | `scrapfly.api.crawlSchedules.update` | `destructive` | Change an active crawl schedule's recurrence, configuration, retries or notes. |
| `extraction.extract` | `scrapfly.api.extraction.extract` | `read` | Extract structured data from a document you send, with a template, an LLM prompt or an AI model. |
| `schedules.list` | `scrapfly.api.schedules.list` | `read` | List every schedule (scrape, screenshot and crawl) of the key's project and environment. |
| `scrape.classify` | `scrapfly.api.scrape.classify` | `read` | Check whether an HTTP response you already have is a block page, and which anti-bot sent it. |
| `scrape.get` | `scrapfly.api.scrape.get` | `read` | Scrape a web page with optional JavaScript rendering, proxies, the Unblocker, screenshots and data extraction. |
| `scrape.patch` | `scrapfly.api.scrape.patch` | `destructive` | Send a PATCH request to a web page through Scrapfly, forwarding a body to the target. |
| `scrape.post` | `scrapfly.api.scrape.post` | `destructive` | Send a POST request to a web page through Scrapfly, forwarding a body to the target. |
| `scrape.put` | `scrapfly.api.scrape.put` | `destructive` | Send a PUT request to a web page through Scrapfly, forwarding a body to the target. |
| `scrapeSchedules.cancel` | `scrapfly.api.scrapeSchedules.cancel` | `destructive` | Cancel a scrape schedule for good (it cannot be resumed). |
| `scrapeSchedules.create` | `scrapfly.api.scrapeSchedules.create` | `destructive` | Create a recurring scrape schedule that posts each result to a webhook. |
| `scrapeSchedules.execute` | `scrapfly.api.scrapeSchedules.execute` | `destructive` | Fire a scrape schedule now, outside its recurrence. |
| `scrapeSchedules.get` | `scrapfly.api.scrapeSchedules.get` | `read` | Get one scrape schedule. |
| `scrapeSchedules.list` | `scrapfly.api.scrapeSchedules.list` | `read` | List the scrape schedules of the key's project and environment. |
| `scrapeSchedules.pause` | `scrapfly.api.scrapeSchedules.pause` | `write` | Pause a scrape schedule; missed fires are not replayed. |
| `scrapeSchedules.resume` | `scrapfly.api.scrapeSchedules.resume` | `destructive` | Resume a paused scrape schedule. |
| `scrapeSchedules.update` | `scrapfly.api.scrapeSchedules.update` | `destructive` | Change an active scrape schedule's recurrence, configuration, retries or notes. |
| `screenshots.capture` | `scrapfly.api.screenshots.capture` | `read` | Take a screenshot of a web page (viewport, full page or one element) and return the image. |
| `screenshotSchedules.cancel` | `scrapfly.api.screenshotSchedules.cancel` | `destructive` | Cancel a screenshot schedule for good (it cannot be resumed). |
| `screenshotSchedules.create` | `scrapfly.api.screenshotSchedules.create` | `destructive` | Create a recurring screenshot schedule that posts each result to a webhook. |
| `screenshotSchedules.execute` | `scrapfly.api.screenshotSchedules.execute` | `destructive` | Fire a screenshot schedule now, outside its recurrence. |
| `screenshotSchedules.get` | `scrapfly.api.screenshotSchedules.get` | `read` | Get one screenshot schedule. |
| `screenshotSchedules.list` | `scrapfly.api.screenshotSchedules.list` | `read` | List the screenshot schedules of the key's project and environment. |
| `screenshotSchedules.pause` | `scrapfly.api.screenshotSchedules.pause` | `write` | Pause a screenshot schedule; missed fires are not replayed. |
| `screenshotSchedules.resume` | `scrapfly.api.screenshotSchedules.resume` | `destructive` | Resume a paused screenshot schedule. |
| `screenshotSchedules.update` | `scrapfly.api.screenshotSchedules.update` | `destructive` | Change an active screenshot schedule's recurrence, configuration, retries or notes. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 13 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/scrapfly

## License

Apache-2.0
