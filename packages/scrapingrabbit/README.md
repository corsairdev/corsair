# @corsair-dev/scrapingrabbit

ScrapingRabbit plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/scrapingrabbit
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.credits` | `scrapingrabbit.api.account.credits` | `read` | Read the credits left on the account; free, but it counts toward the rate limit |
| `google.mapsPlace` | `scrapingrabbit.api.google.mapsPlace` | `read` | Get one Google Maps place by name, data_id or link, with its rating, address and opening hours; costs 10 credits |
| `google.mapsReviews` | `scrapingrabbit.api.google.mapsReviews` | `read` | Get the reviews of a Google Maps place, up to 20 a page, with a token for the next page; costs 10 credits a page |
| `google.mapsSearch` | `scrapingrabbit.api.google.mapsSearch` | `read` | Find places on Google Maps with their rating, address, phone and website, about 20 a page; costs 10 credits a page |
| `google.searchLight` | `scrapingrabbit.api.google.searchLight` | `read` | Get the organic Google results for a search, about 10 a page; costs 25 credits a page |
| `instagram.profile` | `scrapingrabbit.api.instagram.profile` | `read` | Get the public profile of an Instagram account with its bio, links and counts; costs 10 credits |
| `tiktok.profile` | `scrapingrabbit.api.tiktok.profile` | `read` | Get the public profile of a TikTok account with its follower, like and video counts; costs 10 credits |
| `youtube.transcript` | `scrapingrabbit.api.youtube.transcript` | `read` | Get the transcript of a YouTube video from its captions, as timed lines or plain text; costs 10 credits a call |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/scrapingrabbit

## License

Apache-2.0
