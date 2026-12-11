# @corsair-dev/zyte

Fetch web pages over HTTP or a real browser, take screenshots, and extract products, articles, job postings, forum threads and search results through Zyte API.

## Install

```bash
pnpm add @corsair-dev/zyte
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `articleLists.extract` | `zyte.api.articleLists.extract` | `read` | Extract the list of articles from an article listing page. |
| `articleNavigation.extract` | `zyte.api.articleNavigation.extract` | `read` | Extract navigation data (subcategories, next page, article links) from an article listing page. |
| `articles.extract` | `zyte.api.articles.extract` | `read` | Extract article data (headline, body, authors, dates, ...) from an article page. |
| `extract.run` | `zyte.api.extract.run` | `destructive` | Send any Zyte API request: HTTP or browser fetch, actions, screenshots, automatic extraction and custom attributes in one call. |
| `forumThreads.extract` | `zyte.api.forumThreads.extract` | `read` | Extract a forum thread with its topic and posts. |
| `jobPostingNavigation.extract` | `zyte.api.jobPostingNavigation.extract` | `read` | Extract navigation data (job posting links, next page) from a job listing page. |
| `jobPostings.extract` | `zyte.api.jobPostings.extract` | `read` | Extract job posting data (title, hiring organization, location, salary, ...) from a job page. |
| `pageContent.extract` | `zyte.api.pageContent.extract` | `read` | Extract the main content (title and plain text) of any web page. |
| `pages.getBrowserHtml` | `zyte.api.pages.getBrowserHtml` | `read` | Render a URL in a Zyte API browser and return the rendered HTML. |
| `pages.getHttpResponse` | `zyte.api.pages.getHttpResponse` | `read` | Fetch a URL with an HTTP GET through Zyte API and return the response body (base64) and headers. |
| `pages.getMarkdown` | `zyte.api.pages.getMarkdown` | `read` | Fetch a URL through Zyte API and return the page as Markdown. |
| `pages.takeScreenshot` | `zyte.api.pages.takeScreenshot` | `read` | Render a URL in a Zyte API browser and return a screenshot (base64 JPEG or PNG). |
| `productLists.extract` | `zyte.api.productLists.extract` | `read` | Extract the list of products from a product listing or search results page. |
| `productNavigation.extract` | `zyte.api.productNavigation.extract` | `read` | Extract navigation data (subcategories, next page, product links) from a product listing page. |
| `products.extract` | `zyte.api.products.extract` | `read` | Extract product data (name, price, availability, images, ...) from a product detail page. |
| `serp.extract` | `zyte.api.serp.extract` | `read` | Extract the organic results of a Google search results page URL. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zyte

## License

Apache-2.0
