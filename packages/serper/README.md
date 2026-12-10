# @corsair-dev/serper

Serper plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/serper
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `autocomplete.search` | `serper.api.autocomplete.search` | `read` | Return query suggestions |
| `images.search` | `serper.api.images.search` | `read` | Search images and return titles and image links |
| `maps.search` | `serper.api.maps.search` | `read` | Search maps and return titles and links |
| `news.search` | `serper.api.news.search` | `read` | Search news and return titles, links, and snippets |
| `places.search` | `serper.api.places.search` | `read` | Search places and return titles and links |
| `scholar.search` | `serper.api.scholar.search` | `read` | Search scholar results and return titles and links |
| `shopping.search` | `serper.api.shopping.search` | `read` | Search shopping results and return titles and links |
| `videos.search` | `serper.api.videos.search` | `read` | Search videos and return titles and links |
| `web.search` | `serper.api.web.search` | `read` | Search the web and return titles, links, and snippets |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/serper

## License

Apache-2.0
