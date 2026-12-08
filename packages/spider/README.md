# @corsair-dev/spider

Crawl sites, scrape pages, collect links, search the web, take screenshots and run prompt-guided AI extraction through the Spider API (16 operations).

## Install

```bash
pnpm add @corsair-dev/spider
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `ai.browse` | `spider.api.ai.browse` | `destructive` | Drives a browser to carry out the prompt, so clicks and form steps happen before extraction. Needs a key on an account with an active AI plan, see https://spider.cloud/ai/pricing. Extracted fields arrive under metadata.extracted_data. Spends credits for the page and the model (`costs.ai_cost`). The docs say AI routes need an AI plan; on 2026-12-08 /ai/scrape, /ai/crawl, /ai/links and /ai/search answered 200 on a free account. Because the model clicks and fills forms on the target site, this is not a read: cautious mode asks first. The call waits up to 5 minutes. |
| `ai.collectLinks` | `spider.api.ai.collectLinks` | `read` | Returns the links on a page that match the prompt. Needs a key on an account with an active AI plan, see https://spider.cloud/ai/pricing. Extracted fields arrive under metadata.extracted_data. Spends credits for the page and the model (`costs.ai_cost`). The docs say AI routes need an AI plan; on 2026-12-08 /ai/scrape, /ai/crawl, /ai/links and /ai/search answered 200 on a free account. |
| `ai.crawl` | `spider.api.ai.crawl` | `read` | Crawls a site and lets the prompt decide what to extract from each page. Needs a key on an account with an active AI plan, see https://spider.cloud/ai/pricing. Extracted fields arrive under metadata.extracted_data. The call waits up to 5 minutes for the answer; set limit on a large site. Spends credits for the page and the model (`costs.ai_cost`). The docs say AI routes need an AI plan; on 2026-12-08 /ai/scrape, /ai/crawl, /ai/links and /ai/search answered 200 on a free account. |
| `ai.scrape` | `spider.api.ai.scrape` | `read` | Fetches one page and extracts what the prompt asks for. Needs a key on an account with an active AI plan, see https://spider.cloud/ai/pricing. Extracted fields arrive under metadata.extracted_data. Spends credits for the page and the model (`costs.ai_cost`). The docs say AI routes need an AI plan; on 2026-12-08 /ai/scrape, /ai/crawl, /ai/links and /ai/search answered 200 on a free account. |
| `ai.search` | `spider.api.ai.search` | `read` | Searches the web with a query built from the prompt and returns the results. Needs a key on an account with an active AI plan, see https://spider.cloud/ai/pricing. Extracted fields arrive under metadata.extracted_data. Without fetch_page_content the results come under `content` (title, description, url), as web.search answers (live 2026-12-08); with it, one object per page. Spends credits for the page and the model (`costs.ai_cost`). The docs say AI routes need an AI plan; on 2026-12-08 /ai/scrape, /ai/crawl, /ai/links and /ai/search answered 200 on a free account. |
| `credits.get` | `spider.api.credits.get` | `read` | Returns the credits left on the account. There is no GET /credits. Free. |
| `html.transform` | `spider.api.html.transform` | `read` | Converts HTML to markdown or text. It fetches nothing. Up to 10 MB per request. Spends credits for the conversion (10,000 credits are $1). The answer is { content: [...] } with no per-page `costs` (live 2026-12-08). |
| `pages.fetch` | `spider.api.pages.fetch` | `read` | Reads one page. The target is the path instead of a url field, so POST /fetch/news.ycombinator.com/newest reads https://news.ycombinator.com/newest. The settings saved for that domain and exact path apply before the fetch, and a body overrides them. The input has no url or text field and refuses one: give domain and, below the site root, path. The first call for a path with no stored settings runs discovery, which is slow and can return a retryable 503. A GET returns 400. Spends credits for the bandwidth and compute it uses (10,000 credits are $1), whatever status the page returns; each page reports its `costs`. |
| `screenshots.capture` | `spider.api.screenshots.capture` | `read` | Renders the page in a browser and returns the image, which the plugin hands back as a file output (`file`) instead of base64 text. One viewport of a small page was about 60 KB (live 2026-12-08); full_page is the default and can be far larger. Spends credits for the bandwidth and compute it uses (10,000 credits are $1), whatever status the page returns; each page reports its `costs`. |
| `unlimited.collectLinks` | `spider.api.unlimited.collectLinks` | `read` | Needs a key on an account with an active Unlimited plan. Billing is by purchased concurrency, not credits. AI parameters are refused with a 400. With every seat busy the route answers 429 at once and queues nothing. With no key it answers 401. Without a plan Spider answers 403 unlimited_plan_required (live 2026-12-08). "The plan starts at $40 a month for 2 requests at once in http mode" (spider.cloud/pricing). |
| `unlimited.crawl` | `spider.api.unlimited.crawl` | `read` | Needs a key on an account with an active Unlimited plan. Billing is by purchased concurrency, not credits. AI parameters are refused with a 400. With every seat busy the route answers 429 at once and queues nothing. With no key it answers 401. Without a plan Spider answers 403 unlimited_plan_required (live 2026-12-08). "The plan starts at $40 a month for 2 requests at once in http mode" (spider.cloud/pricing). The call waits up to 5 minutes for the answer; set limit on a large site. |
| `unlimited.scrape` | `spider.api.unlimited.scrape` | `read` | Needs a key on an account with an active Unlimited plan. Billing is by purchased concurrency, not credits. AI parameters are refused with a 400. With every seat busy the route answers 429 at once and queues nothing. With no key it answers 401. Without a plan Spider answers 403 unlimited_plan_required (live 2026-12-08). "The plan starts at $40 a month for 2 requests at once in http mode" (spider.cloud/pricing). |
| `web.collectLinks` | `spider.api.web.collectLinks` | `read` | Crawls like /crawl and returns the URLs found on each page instead of the content. Content is null on each page. Spends credits for the bandwidth and compute it uses (10,000 credits are $1), whatever status the page returns; each page reports its `costs`. |
| `web.crawl` | `spider.api.web.crawl` | `read` | Follows links from the starting URL and returns one object per page. Set limit to bound the crawl. Returns the pages in return_format. Spends credits for the bandwidth and compute it uses (10,000 credits are $1), whatever status the page returns; each page reports its `costs`. The call waits up to 5 minutes for the answer; set limit on a large site. |
| `web.scrape` | `spider.api.web.scrape` | `read` | Fetches one page with no traversal and returns it in return_format, inside a one-item array. Spider's keyless free tier (the key `free`, rate limited per IP) covers this route only. Spends credits for the bandwidth and compute it uses (10,000 credits are $1), whatever status the page returns; each page reports its `costs`. |
| `web.search` | `spider.api.web.search` | `read` | Returns ranked results for a query. With fetch_page_content: true it also fetches each result and returns page objects instead. Spends credits for the bandwidth and compute it uses (10,000 credits are $1), whatever status the page returns; each page reports its `costs`. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/spider

## License

Apache-2.0
