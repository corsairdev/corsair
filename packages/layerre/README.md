# @corsair-dev/layerre

Find Layerre templates, inspect layers and render customized variants.

## Install

```bash
pnpm add @corsair-dev/layerre
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `layers.get` | `layerre.api.layers.get` | `read` | Read a layer by template and layer ID. |
| `templates.get` | `layerre.api.templates.get` | `read` | Inspect template dimensions, tags and layers. |
| `templates.list` | `layerre.api.templates.list` | `read` | Find templates by tag or query and optionally include their layers. |
| `templates.tags` | `layerre.api.templates.tags` | `read` | List template tags and counts. |
| `variants.create` | `layerre.api.variants.create` | `destructive` | Render a billable variant with optional layer overrides. |
| `variants.get` | `layerre.api.variants.get` | `read` | Fetch the current render URL for one variant. |
| `variants.list` | `layerre.api.variants.list` | `read` | Page through previous variants of a template. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/layerre

## License

Apache-2.0
