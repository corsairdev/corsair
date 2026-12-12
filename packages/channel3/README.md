# @corsair-dev/channel3

Search merchant catalogs, manage product subscriptions, and view affiliate analytics with Channel3.

## Install

```bash
pnpm add @corsair-dev/channel3
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `brands.get` | `channel3.api.brands.get` | `read` | Get detailed information about a specific brand by its ID. |
| `brands.list` | `channel3.api.brands.list` | `read` | Paginated list of brands, capped at the top 5,000. With `category_ids`, lists the brands selling those categories — best first, each category contributing at most its top 1,000. |
| `brands.search` | `channel3.api.brands.search` | `read` | Search brands by free-text query, optionally within categories. Category filtering matches within each category's top 1,000 brands. |
| `categories.get` | `channel3.api.categories.get` | `read` | Look up a category by slug. |
| `categories.list` | `channel3.api.categories.list` | `read` | Paginated list of all categories. |
| `categories.search` | `channel3.api.categories.search` | `read` | Search categories by keyword match and semantic similarity. |
| `collections.create` | `channel3.api.collections.create` | `destructive` | Create a collection. Clauses are optional so an empty collection can be curated later. Invalid brand, website, or category ids, including ids in exclude lists, return 422. |
| `collections.delete` | `channel3.api.collections.delete` | `destructive` | Delete a collection. |
| `collections.get` | `channel3.api.collections.get` | `read` | Get a collection. Merged brand ids are rewritten to the surviving brand. |
| `collections.list` | `channel3.api.collections.list` | `read` | List collections, optionally filtered to one partner user. |
| `collections.update` | `channel3.api.collections.update` | `destructive` | Rename a collection and/or add, replace, or remove clauses by id. |
| `conversations.createTurn` | `channel3.api.conversations.createTurn` | `destructive` | Run one conversation turn. Omit `conversation_id` to create the thread with this turn; pass it to continue an existing thread. |
| `conversations.get` | `channel3.api.conversations.get` | `read` | Thread metadata plus one page of its message history. Paginate `items` with `limit` and `cursor`. |
| `conversations.revokeClientToken` | `channel3.api.conversations.revokeClientToken` | `destructive` | Revoke a client token immediately. The token travels in the request body, not the URL, so it stays out of access logs; only the minting vendor can revoke it. |
| `health.get` | `channel3.api.health.get` | `read` | Health check endpoint. Returns unhealthy (503) if the event loop lag exceeds 1 second, indicating the server is too busy to handle requests promptly. This endpoint also records availability metrics for status page integration. |
| `priceTracking.listHistory` | `channel3.api.priceTracking.listHistory` | `read` | Get price history for a canonical product. |
| `priceTracking.listSubscriptions` | `channel3.api.priceTracking.listSubscriptions` | `read` | List your active price tracking subscriptions. |
| `priceTracking.start` | `channel3.api.priceTracking.start` | `destructive` | Start tracking prices for a canonical product. |
| `priceTracking.stop` | `channel3.api.priceTracking.stop` | `destructive` | Stop tracking prices for a canonical product. |
| `products.browse` | `channel3.api.products.browse` | `read` | List and page through products for a set of filters. Useful for a static, grid view of products for a brand, website, or category. At least one of `filters.brand_ids`, `filters.category_ids`, or `filters.website_ids` must be provided, unless `config.collection_id` is set. Pagination is capped at 5 pages per browse; `next_page_token` is null on the final page. Contact support@trychannel3.com for deeper paging. |
| `products.createSticker` | `channel3.api.products.createSticker` | `destructive` | Cut a catalog product's best image into a transparent-background sticker. Takes a product page ``url`` or a ``product_id`` for a product already in the Channel3 catalog. Charges 1 credit per call. |
| `products.findCommission` | `channel3.api.products.findCommission` | `read` | Return monetizable offers (with max commission rate) for a product URL. Access to this endpoint is restricted. If you think your use-case requires it, please contact us. Usually, developers actually want search. This is helpful for migrating to Channel3. |
| `products.findInImage` | `channel3.api.products.findInImage` | `destructive` | Name objects in a scene image, localize them, and search the catalog per crop. Charges 5 credits per call. ``filters`` apply to every per-thing search. ``limit`` is per thing, not across the whole response. |
| `products.findSimilar` | `channel3.api.products.findSimilar` | `read` | Find products similar to a given product. Results are pinned to the seed product's category. Consider setting ``filters`` to narrow further (gender, brand, price). Pass ``config.collection_id`` to keep neighbors inside a saved collection. |
| `products.get` | `channel3.api.products.get` | `read` | Get detailed information about a specific product by its ID. |
| `products.lookup` | `channel3.api.products.lookup` | `read` | Retrieve product information for any product URL. Returns the same Product model as GET /v1/products/{product_id}. The product_id in the response can be used with the Product Detail endpoint. Products from merchants outside the Channel3 catalog resolve for display purposes, but are not available to other endpoints (e.g. /v1/similar, price tracking). |
| `products.search` | `channel3.api.products.search` | `read` | Search for products with pagination support. At least one of `query`, `image_url`, `base64_image`, or `page_token` must be provided; requests with none of these will return 422. Conversation client tokens may only continue an existing search via `page_token`; fresh searches from a browser run as conversation turns. |
| `products.searchByImage` | `channel3.api.products.searchByImage` | `read` | Search the catalog by image (URL or base64), with pagination support. Provide exactly one of ``image_url`` or ``base64_image``. For text or text+image search, use ``POST /v1/search``. |
| `reporting.getUsage` | `channel3.api.reporting.getUsage` | `read` | Daily API request counts per endpoint for your account over a datetime window. Defaults to the last 30 days ending now. Maximum window is 90 days. Counts are near real-time and bucketed by calendar day in the requested timezone, matching the usage graph in the dashboard. |
| `reporting.listClicks` | `channel3.api.reporting.listClicks` | `read` | List clicks for your account over a datetime window. Defaults to the last 30 days ending now. Maximum window is 90 days. Pass an offset-aware ISO datetime to express local time (e.g. last 6 hours). Returns a summary plus a paginated list of click events (most recent first). |
| `reporting.listTransactions` | `channel3.api.reporting.listTransactions` | `read` | List transactions for your account over a datetime window. Defaults to the last 30 days ending now. Maximum window is 90 days. Pass an offset-aware ISO datetime to express local time (e.g. last 6 hours). Returns a summary of net commission (after take rate) and GMV plus a paginated list of transactions (most recent first). Network-approved commissions appear as pending. |
| `reporting.submitFeedback` | `channel3.api.reporting.submitFeedback` | `destructive` | Report a problem or share feedback about the API or its data. |
| `reviews.list` | `channel3.api.reviews.list` | `read` | List a product's reviews, newest first. A filtered page can hold fewer than `limit` items or none, so keep paging until `next_cursor` is null. |
| `reviews.submit` | `channel3.api.reviews.submit` | `destructive` | Leave a star rating and optional written review on a product. Reviews are final and cannot be edited. |
| `subscriptions.cancel` | `channel3.api.subscriptions.cancel` | `destructive` | Cancel a product subscription. No events are sent for it after this returns. |
| `subscriptions.create` | `channel3.api.subscriptions.create` | `destructive` | Subscribe to a canonical product's offer events. A product with variant options takes a `selection` naming one value per option; a selection that picks another product (e.g. another color) subscribes to that product, returned as `product_id`. An identical active subscription returns the existing one. |
| `subscriptions.get` | `channel3.api.subscriptions.get` | `read` | Get one of your product subscriptions. |
| `subscriptions.list` | `channel3.api.subscriptions.list` | `read` | List your product subscriptions by status. |
| `ucp.getBuyerProfile` | `channel3.api.ucp.getBuyerProfile` | `read` | Return the buyer agent profile for outbound merchant negotiation. |
| `ucp.getCatalogProfile` | `channel3.api.ucp.getCatalogProfile` | `read` | Return the catalog UCP profile. |
| `ucp.getCatalogProfileVersion` | `channel3.api.ucp.getCatalogProfileVersion` | `read` | Return the catalog UCP profile for a specific protocol version. |
| `websites.get` | `channel3.api.websites.get` | `read` | Get detailed information about a specific website by its ID or domain. |
| `websites.list` | `channel3.api.websites.list` | `read` | Paginated list of websites, capped at the top 5,000. With `category_ids`, lists the websites selling those categories — best first, each category contributing at most its top 1,000. Access to this endpoint is restricted. To request access, contact support@trychannel3.com. To check whether specific websites are covered, use Search Websites or Website Detail. |
| `websites.search` | `channel3.api.websites.search` | `read` | Search websites by retailer name or domain, optionally within categories. Category filtering matches within each category's top 1,000 websites. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/channel3

## License

Apache-2.0
