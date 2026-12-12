# @corsair-dev/webcrawlerapi

Extract webpage content, manage crawl jobs, and retrieve results from WebCrawlerAPI.

## Install

```bash
pnpm add @corsair-dev/webcrawlerapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `batches.cancel` | `webcrawlerapi.api.batches.cancel` | `destructive` | Cancel outstanding work in a batch scrape. |
| `batches.get` | `webcrawlerapi.api.batches.get` | `read` | Get batch progress and one page of results. Pass next as cursor to get the following page. |
| `batches.listErrors` | `webcrawlerapi.api.batches.listErrors` | `read` | Get failures and robot-blocked URLs from a batch scrape. |
| `batches.start` | `webcrawlerapi.api.batches.start` | `destructive` | Start a paid scrape across a list of explicit URLs. |
| `jobs.cancel` | `webcrawlerapi.api.jobs.cancel` | `destructive` | Cancel a running crawl and stop queued items from incurring charges. |
| `jobs.downloadMarkdown` | `webcrawlerapi.api.jobs.downloadMarkdown` | `read` | Read the combined Markdown text from a completed markdown crawl. |
| `jobs.get` | `webcrawlerapi.api.jobs.get` | `read` | Get a crawl job’s state and page results. |
| `jobs.getMarkdownLink` | `webcrawlerapi.api.jobs.getMarkdownLink` | `read` | Get the combined Markdown URL from a completed markdown crawl. |
| `jobs.listUrls` | `webcrawlerapi.api.jobs.listUrls` | `read` | Read URLs and path clusters from a completed crawl. |
| `jobs.start` | `webcrawlerapi.api.jobs.start` | `destructive` | Create a paid crawl with a crawl depth and page limit. The crawler respects robots.txt. |
| `organization.getBalance` | `webcrawlerapi.api.organization.getBalance` | `read` | Read the balance for the API key’s organization in US dollars. |
| `pages.get` | `webcrawlerapi.api.pages.get` | `read` | Poll an asynchronous single-page scrape for its status and available content. |
| `pages.getCleanMarkdown` | `webcrawlerapi.api.pages.getCleanMarkdown` | `destructive` | Get LLM-cleaned Markdown for one webpage. This is a paid request. |
| `pages.scrape` | `webcrawlerapi.api.pages.scrape` | `destructive` | Scrape one page and wait for the selected output formats. This is a paid request. |
| `pages.start` | `webcrawlerapi.api.pages.start` | `destructive` | Start a paid asynchronous one-page scrape. |

## Auth

Create a WebCrawlerAPI key on the [Access Keys page](https://webcrawlerapi.com/docs/access-key) and provide it as the factory `key` or store it for the account. Crawl and extraction operations can incur charges. Use the status and results operations to poll a job after starting it.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/webcrawlerapi

## License

Apache-2.0
