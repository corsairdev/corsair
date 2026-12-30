# @corsair-dev/fashn

Check FASHN credits, run virtual try-ons and product edits, and submit image or video Agent jobs.

## Install

```bash
pnpm add @corsair-dev/fashn
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agent.get` | `fashn.api.agent.get` | `read` | Poll a FASHN Agent run without revealing media. |
| `agent.images` | `fashn.api.agent.images` | `destructive` | Start an experimental Agent run for images. Costs up to 24 credits. |
| `agent.results` | `fashn.api.agent.results` | `destructive` | Reveal private media from a completed Agent run. |
| `agent.videos` | `fashn.api.agent.videos` | `destructive` | Start an experimental Agent run for videos. Costs up to 480 credits. |
| `credits.get` | `fashn.api.credits.get` | `read` | Check purchased and subscription credit balances. |
| `predictions.animate` | `fashn.api.predictions.animate` | `destructive` | Animate a still image. Spends credits. |
| `predictions.changeBackground` | `fashn.api.predictions.changeBackground` | `destructive` | Replace the background from a prompt. Spends credits. |
| `predictions.createModel` | `fashn.api.predictions.createModel` | `destructive` | Create a fashion model from a description. Spends credits. |
| `predictions.edit` | `fashn.api.predictions.edit` | `destructive` | Edit an image with a prompt or mask. Spends credits. |
| `predictions.get` | `fashn.api.predictions.get` | `read` | Poll a single prediction without revealing media. |
| `predictions.packshot` | `fashn.api.predictions.packshot` | `destructive` | Create a catalog product photo. Spends credits. |
| `predictions.productToModel` | `fashn.api.predictions.productToModel` | `destructive` | Show a product on a fashion model. Spends credits. |
| `predictions.reframe` | `fashn.api.predictions.reframe` | `destructive` | Extend a photo to a new aspect ratio. Spends credits. |
| `predictions.removeBackground` | `fashn.api.predictions.removeBackground` | `destructive` | Remove a product background. Spends credits. |
| `predictions.results` | `fashn.api.predictions.results` | `destructive` | Reveal private media from a completed prediction. |
| `predictions.tryOn` | `fashn.api.predictions.tryOn` | `destructive` | Run virtual try-on v1.6. Spends credits. |
| `predictions.tryOnMax` | `fashn.api.predictions.tryOnMax` | `destructive` | Run a high fidelity try-on. Spends credits. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fashn

## License

Apache-2.0
