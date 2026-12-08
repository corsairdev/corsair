# @corsair-dev/yelp

Search Yelp businesses and read their details, review excerpts, events, and categories with 13 Places API operations.

## Install

```bash
pnpm add @corsair-dev/yelp
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `businesses.get` | `yelp.api.businesses.get` | `read` | Read details for a business by Yelp ID or alias. |
| `businesses.match` | `yelp.api.businesses.match` | `read` | Match a business name and address to Yelp listings. |
| `businesses.search` | `yelp.api.businesses.search` | `read` | Search for nearby businesses by area, category, and other available filters. |
| `businesses.searchByPhone` | `yelp.api.businesses.searchByPhone` | `read` | Find Yelp businesses with a given phone number. |
| `businesses.searchByTransaction` | `yelp.api.businesses.searchByTransaction` | `read` | Find businesses that support a transaction type, such as food delivery. |
| `categories.get` | `yelp.api.categories.get` | `read` | Read details for a Yelp category by alias. |
| `categories.list` | `yelp.api.categories.list` | `read` | List business categories, optionally filtered by locale. |
| `events.get` | `yelp.api.events.get` | `read` | Read the details for a Yelp event by ID. |
| `events.getFeatured` | `yelp.api.events.getFeatured` | `read` | Read the featured event for a location. |
| `events.search` | `yelp.api.events.search` | `read` | List events that match a location or date range. |
| `reviews.list` | `yelp.api.reviews.list` | `read` | Read the review excerpts available for a business. |
| `reviews.listHighlights` | `yelp.api.reviews.listHighlights` | `read` | Read the review highlights available for a business. |
| `suggestions.autocomplete` | `yelp.api.suggestions.autocomplete` | `read` | Suggest matching businesses, categories, and search terms. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/yelp

## License

Apache-2.0
