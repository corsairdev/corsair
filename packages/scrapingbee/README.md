# @corsair-dev/scrapingbee

Scrape web pages, search Google, Amazon, Walmart and YouTube, and ask ChatGPT or Gemini through the ScrapingBee API.

## Install

```bash
pnpm add @corsair-dev/scrapingbee
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `amazon.getPricing` | `scrapingbee.api.amazon.getPricing` | `read` | Get current offers and prices for one Amazon product by ASIN. |
| `amazon.getProduct` | `scrapingbee.api.amazon.getProduct` | `read` | Get structured details for one Amazon product by ASIN. |
| `amazon.search` | `scrapingbee.api.amazon.search` | `read` | Search Amazon products and return structured results. |
| `chatgpt.ask` | `scrapingbee.api.chatgpt.ask` | `read` | Ask ChatGPT a prompt through ScrapingBee, optionally with web search. |
| `gemini.ask` | `scrapingbee.api.gemini.ask` | `read` | Ask Gemini a prompt through ScrapingBee and return the answer with citations. |
| `google.fastSearch` | `scrapingbee.api.google.fastSearch` | `read` | Run a fast, lightweight Google search that returns organic results and top stories. |
| `google.search` | `scrapingbee.api.google.search` | `read` | Search Google and return structured results (organic, ads, maps, news, shopping, images, AI mode). |
| `usage.get` | `scrapingbee.api.usage.get` | `read` | Get the account credit and concurrency usage. |
| `walmart.getProduct` | `scrapingbee.api.walmart.getProduct` | `read` | Get structured details for one Walmart product by product ID. |
| `walmart.search` | `scrapingbee.api.walmart.search` | `read` | Search Walmart products and return structured results with facets. |
| `web.post` | `scrapingbee.api.web.post` | `destructive` | Send a POST request to a web page through ScrapingBee, forwarding the body to the target. |
| `web.put` | `scrapingbee.api.web.put` | `destructive` | Send a PUT request to a web page through ScrapingBee, forwarding the body to the target. |
| `web.scrape` | `scrapingbee.api.web.scrape` | `read` | Fetch a web page through ScrapingBee with optional JavaScript rendering, proxies, screenshots and data extraction. |
| `youtube.getMetadata` | `scrapingbee.api.youtube.getMetadata` | `read` | Get metadata for one YouTube video. |
| `youtube.getSubtitles` | `scrapingbee.api.youtube.getSubtitles` | `read` | Get the subtitles of one YouTube video. |
| `youtube.search` | `scrapingbee.api.youtube.search` | `read` | Search YouTube videos, channels, playlists and movies. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/scrapingbee

## License

Apache-2.0
