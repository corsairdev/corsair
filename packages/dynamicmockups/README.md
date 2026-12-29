# @corsair-dev/dynamicmockups

Render product mockups, generate mockup media, and browse templates.

## Install

```bash
pnpm add @corsair-dev/dynamicmockups
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `aiMockups.create` | `dynamicmockups.api.aiMockups.create` | `destructive` | Start a MockAnything task from a text prompt or a public image URL. Image generation costs four credits. Prompt costs depend on the model, and failed generations are uncharged. |
| `aiMockups.getStatus` | `dynamicmockups.api.aiMockups.getStatus` | `read` | Poll an AI mockup task. On success, the response includes the generated mockup and its renderable UUID. |
| `catalogs.create` | `dynamicmockups.api.catalogs.create` | `write` | Create a workspace catalog. Use its UUID to organize collections and templates. |
| `catalogs.list` | `dynamicmockups.api.catalogs.list` | `read` | List the workspace catalogs available to the API key. |
| `collections.create` | `dynamicmockups.api.collections.create` | `write` | Create a collection in the specified catalog or the workspace default. |
| `collections.list` | `dynamicmockups.api.collections.list` | `read` | List collections in the default catalog, a specific catalog, or all catalogs. |
| `effects.createEmbroidery` | `dynamicmockups.api.effects.createEmbroidery` | `destructive` | Apply an embroidery effect to a URL or base64 image. A successful request costs six credits. |
| `mockups.get` | `dynamicmockups.api.mockups.get` | `read` | Get a mockup with its template layers and smart object identifiers. |
| `mockups.list` | `dynamicmockups.api.mockups.list` | `read` | List My Templates. Filter by catalog UUID, collection UUID, or mockup name. |
| `motionMockups.create` | `dynamicmockups.api.motionMockups.create` | `destructive` | Queue a mockup video from an image. Credit cost depends on model, duration and audio. List models for current costs. Failed requests refund reserved credits. |
| `motionMockups.getStatus` | `dynamicmockups.api.motionMockups.getStatus` | `read` | Poll a video generation request. A completed request returns its video URL. |
| `motionMockups.listModels` | `dynamicmockups.api.motionMockups.listModels` | `read` | List video models with durations, aspect ratios, and credit costs with and without audio. |
| `products.get` | `dynamicmockups.api.products.get` | `read` | Get product colors, sizes, and decoration positions for MockAnything. |
| `products.search` | `dynamicmockups.api.products.search` | `read` | Search the print-on-demand catalog by product name to ground a mockup generation. |
| `psdFiles.delete` | `dynamicmockups.api.psdFiles.delete` | `destructive` | Delete a PSD file, optionally removing its related mockups. |
| `psdFiles.upload` | `dynamicmockups.api.psdFiles.upload` | `destructive` | Import a PSD from a URL and optionally create a reusable template in the account. |
| `renders.create` | `dynamicmockups.api.renders.create` | `destructive` | Render a template with design assets and return the export URL. A successful render consumes credits. |
| `renders.createBatch` | `dynamicmockups.api.renders.createBatch` | `destructive` | Render several templates in one request. Successful images consume credits individually. The response includes successes and failures. |
| `renders.createForCollection` | `dynamicmockups.api.renders.createForCollection` | `destructive` | Render all mockups linked to a collection using its artwork and color mappings. Credits depend on the number of outputs. |
| `renders.createPrintFiles` | `dynamicmockups.api.renders.createPrintFiles` | `destructive` | Export print-resolution files for the mockup smart objects. Each exported file consumes two credits. |
| `styles.list` | `dynamicmockups.api.styles.list` | `read` | List MockAnything visual styles and optionally filter by the generation model. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dynamicmockups

## License

Apache-2.0
