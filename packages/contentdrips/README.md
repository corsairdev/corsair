# @corsair-dev/contentdrips

Generate graphics and carousels from ContentDrips templates.

## Install

```bash
pnpm add @corsair-dev/contentdrips
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `jobs.getResult` | `contentdrips.api.jobs.getResult` | `read` | Get the exported file URL or the list of carousel frame URLs after the render completes. |
| `jobs.getStatus` | `contentdrips.api.jobs.getStatus` | `read` | Read the progress or failure reason of a render job. |
| `queue.getStats` | `contentdrips.api.queue.getStats` | `read` | Read total render queue counts for waiting, active, completed, and failed jobs. |
| `renders.createCarousel` | `contentdrips.api.renders.createCarousel` | `destructive` | Queue a template carousel in PNG or PDF. Uses one render call. Supplying ai_carousel also uses AI credits. |
| `renders.createGraphic` | `contentdrips.api.renders.createGraphic` | `destructive` | Queue a template graphic in PNG or PDF. Uses one render call. Read the job status and then its result using the returned job ID. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/contentdrips

## License

Apache-2.0
