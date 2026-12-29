# @corsair-dev/creatomate

Render videos, images and GIFs from Creatomate templates or RenderScript JSON, track renders, manage templates and read bulk-render feeds through the Creatomate API.

## Install

```bash
pnpm add @corsair-dev/creatomate
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `feeds.get` | `creatomate.api.feeds.get` | `read` | Returns one feed of the project. Feeds are read-only through the API. |
| `feeds.getSample` | `creatomate.api.feeds.getSample` | `read` | Returns a sample of a feed: its last rows. Feeds are read-only through the API. |
| `feeds.list` | `creatomate.api.feeds.list` | `read` | Returns the feeds in the project: the spreadsheet-like tables in the Creatomate dashboard where each row becomes one render. Feeds are read-only through the API: rows and mappings are edited in the dashboard. |
| `renders.create` | `creatomate.api.renders.create` | `destructive` | Starts a render and answers right away (202) with the render at status `planned`; its `url` links to the file only once status is `succeeded`. Poll renders.get, or set `webhook_url`. Render a template with `template_id` plus `modifications`, or leave `template_id` out and send RenderScript at the top level (`output_format`, `width`, `height`, `elements`, ...); a template render can also override RenderScript root settings such as `output_format`. The response may carry `errors` (the render will fail) and `warnings` (parts ignored, such as a modification that matches no element). Each finished render spends credits: an image is 1 credit, a video scales with width x height x frame rate x duration. Set `dry_run: true` to validate instead: Creatomate answers 200 with `valid`, `errors`, `warnings` and the effective `source`, spends nothing and queues nothing. |
| `renders.createForTags` | `creatomate.api.renders.createForTags` | `destructive` | Creatomate's v1 render route: like renders.create, but it returns an array with one render per template. Send `tags` to render every template carrying those tags with the same modifications (batch rendering), or a single `template_id`. Each render spends credits. Poll each render with renders.get, or set `webhook_url`. |
| `renders.get` | `creatomate.api.renders.get` | `read` | Returns a render with its current `status`: planned, waiting, transcribing, rendering, succeeded or failed. On succeeded, `url` is the finished file (plus `snapshot_url` when a snapshot time is set); on failed, read `error_message`. Renders and their files expire 30 days after creation. Creatomate recommends a webhook over polling for large batches. |
| `templates.create` | `creatomate.api.templates.create` | `write` | Adds a template to the project from RenderScript (201 with the new template). A value the engine would reject answers 400 with a `hint` listing the first problems and nothing is saved; parts it would ignore, such as a misspelled property, are saved and listed in `warnings`. |
| `templates.delete` | `creatomate.api.templates.delete` | `destructive` | Deletes a template from the project (204, no body). The template stops resolving for new renders; renders already made from it are not affected. |
| `templates.get` | `creatomate.api.templates.get` | `read` | Returns one template including its RenderScript in `source`, for example to edit it or render a variation of it. A template ID is also the last part of the template editor URL. |
| `templates.list` | `creatomate.api.templates.list` | `read` | Returns the metadata of every template in the project (ID, name, tags, creation and update dates), newest update first. It never includes the RenderScript source: use templates.get for that. |
| `templates.update` | `creatomate.api.templates.update` | `destructive` | A partial update: only the fields sent change. Send at least one of `name`, `tags` or `source`. `tags` and `source` replace the current values with no undo (destructive, like the delete). A `source` is checked like a new template: a rejected value answers 400 and nothing changes; ignored parts are saved and listed in `warnings`. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/creatomate

## License

Apache-2.0
