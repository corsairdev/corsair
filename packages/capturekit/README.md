# @corsair-dev/capturekit

Capture and analyze webpages, poll jobs, and monitor CaptureKit API usage.

## Install

```bash
pnpm add @corsair-dev/capturekit
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getStats` | `capturekit.api.account.getStats` | `read` | Read the last-hour operational metrics for an endpoint or engine on a workspace with stats enabled. |
| `account.getUsage` | `capturekit.api.account.getUsage` | `read` | Read the remaining credit balance and monthly usage without consuming credits. |
| `jobs.get` | `capturekit.api.jobs.get` | `read` | Poll an asynchronous request for its current status, progress and result without consuming credits. |
| `pages.analyze` | `capturekit.api.pages.analyze` | `destructive` | Ask CaptureKit to summarize a public page and return structured insights. This call can consume one credit. |
| `pages.capture` | `capturekit.api.pages.capture` | `destructive` | Capture an image or PDF of a webpage or start an asynchronous screenshot job. This call can consume one credit. |
| `pages.fetch` | `capturekit.api.pages.fetch` | `destructive` | Retrieve page source or the non-rendered crawler response. This call can consume one credit. |
| `pages.getContent` | `capturekit.api.pages.getContent` | `destructive` | Extract links, metadata, and optional HTML, Markdown or sitemap. This call can consume one credit. |

## Auth

Create an API key in the [CaptureKit dashboard](https://app.capturekit.dev/) and provide it as the factory `key` or store it for the account. Capture, analysis, and extraction can consume credits. For long operations set `is_async` and poll the returned job ID.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/capturekit

## License

Apache-2.0
