# @corsair-dev/olostep

Search and scrape the web and manage Olostep crawls, monitors, batches, and files with 42 operations.

## Install

```bash
pnpm add @corsair-dev/olostep
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `answers.create` | `olostep.api.answers.create` | `destructive` | Create Answer on the connected Olostep account. |
| `answers.get` | `olostep.api.answers.get` | `read` | Get Answer on the connected Olostep account. |
| `batches.cancel` | `olostep.api.batches.cancel` | `destructive` | Cancel a batch on the connected Olostep account. |
| `batches.create` | `olostep.api.batches.create` | `destructive` | Start a new batch on the connected Olostep account. |
| `batches.get` | `olostep.api.batches.get` | `read` | Retrieve batch information. |
| `batches.items.list` | `olostep.api.batches.items.list` | `read` | Retrieve completed or failed items for a specific batch. |
| `batches.list` | `olostep.api.batches.list` | `read` | List recent batches on the connected Olostep account. |
| `batches.test` | `olostep.api.batches.test` | `destructive` | Test batch on the connected Olostep account. |
| `batches.update` | `olostep.api.batches.update` | `write` | Update batch metadata. |
| `crawls.create` | `olostep.api.crawls.create` | `destructive` | Start a new crawl on the connected Olostep account. |
| `crawls.get` | `olostep.api.crawls.get` | `read` | Retrieve crawl information. |
| `crawls.pages.list` | `olostep.api.crawls.pages.list` | `read` | Retrieve list of crawled pages optionally with content. |
| `credits.get` | `olostep.api.credits.get` | `read` | Get credit info on the connected Olostep account. |
| `credits.purchase` | `olostep.api.credits.purchase` | `destructive` | Purchase top-up on the connected Olostep account. |
| `feedback.submit` | `olostep.api.feedback.submit` | `destructive` | Submit feedback on the connected Olostep account. |
| `files.complete` | `olostep.api.files.complete` | `write` | Complete File Upload. |
| `files.create` | `olostep.api.files.create` | `destructive` | Create File Upload on the connected Olostep account. |
| `files.delete` | `olostep.api.files.delete` | `destructive` | Delete File on the connected Olostep account. |
| `files.get` | `olostep.api.files.get` | `read` | Get File Metadata by ID. |
| `files.getContent` | `olostep.api.files.getContent` | `destructive` | Get File Object by ID. |
| `files.list` | `olostep.api.files.list` | `read` | List Files on the connected Olostep account. |
| `maps.create` | `olostep.api.maps.create` | `read` | Get all the urls on a certain website. |
| `maps.get` | `olostep.api.maps.get` | `read` | Get Map on the connected Olostep account. |
| `monitors.create` | `olostep.api.monitors.create` | `destructive` | Create Monitor on the connected Olostep account. |
| `monitors.delete` | `olostep.api.monitors.delete` | `destructive` | Delete Monitor on the connected Olostep account. |
| `monitors.events.list` | `olostep.api.monitors.events.list` | `read` | List Monitor Events on the connected Olostep account. |
| `monitors.get` | `olostep.api.monitors.get` | `read` | Get Monitor on the connected Olostep account. |
| `monitors.getPlanning` | `olostep.api.monitors.getPlanning` | `read` | Get Monitor Planning. |
| `monitors.list` | `olostep.api.monitors.list` | `read` | List Monitors on the connected Olostep account. |
| `monitors.pause` | `olostep.api.monitors.pause` | `write` | Pause Monitor on the connected Olostep account. |
| `monitors.resume` | `olostep.api.monitors.resume` | `destructive` | Resume Monitor on the connected Olostep account. |
| `monitors.runs.get` | `olostep.api.monitors.runs.get` | `read` | Get Monitor Run on the connected Olostep account. |
| `monitors.update` | `olostep.api.monitors.update` | `destructive` | Update Monitor on the connected Olostep account. |
| `pages.get` | `olostep.api.pages.get` | `read` | Retrieve page content. |
| `schedules.create` | `olostep.api.schedules.create` | `destructive` | Create Schedule on the connected Olostep account. |
| `schedules.delete` | `olostep.api.schedules.delete` | `destructive` | Delete Schedule on the connected Olostep account. |
| `schedules.get` | `olostep.api.schedules.get` | `read` | Get Schedule on the connected Olostep account. |
| `schedules.list` | `olostep.api.schedules.list` | `read` | List Schedules on the connected Olostep account. |
| `scrapes.create` | `olostep.api.scrapes.create` | `read` | Initiate a web page scrape. |
| `scrapes.get` | `olostep.api.scrapes.get` | `read` | Retrieve scrape result. |
| `searches.create` | `olostep.api.searches.create` | `read` | Create Search on the connected Olostep account. |
| `searches.get` | `olostep.api.searches.get` | `read` | Get Search on the connected Olostep account. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/olostep

## License

Apache-2.0
