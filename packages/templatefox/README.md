# @corsair-dev/templatefox

Inspect templates and credits, render documents and images, and merge, extract or rotate PDF pages.

## Install

```bash
pnpm add @corsair-dev/templatefox
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `templatefox.api.account.get` | `read` | Check the available credit balance. |
| `account.transactions` | `templatefox.api.account.transactions` | `read` | Page through credit transactions. |
| `images.create` | `templatefox.api.images.create` | `destructive` | Render an image with optional layer changes. Costs one credit. |
| `jobs.list` | `templatefox.api.jobs.list` | `read` | Inspect PDF job status without download links. |
| `pdf.create` | `templatefox.api.pdf.create` | `destructive` | Render a PDF from template data. Costs one credit. |
| `pdf.extractPages` | `templatefox.api.pdf.extractPages` | `destructive` | Extract pages in the specified order. Costs one credit. |
| `pdf.merge` | `templatefox.api.pdf.merge` | `destructive` | Join PDFs in input order. Costs one credit. |
| `pdf.rotate` | `templatefox.api.pdf.rotate` | `destructive` | Rotate all pages or selected pages in degrees. Costs one credit. |
| `templates.fields` | `templatefox.api.templates.fields` | `read` | Inspect template variables. |
| `templates.list` | `templatefox.api.templates.list` | `read` | List team templates. |
| `templates.versions` | `templatefox.api.templates.versions` | `read` | List saved template versions. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

In the TemplateFox dashboard, obtain a team API key. For [async PDF jobs](https://templatefox.com/docs/api-reference/create-pdf-async), generate a separate random secret per account (32 random bytes encoded as hex). Store it with `keys.set_webhook_secret(secret)`. From your server, POST to `https://api.templatefox.com/v1/pdf/create-async` with the team key in `x-api-key` and JSON fields `template_id`, `data`, `webhook_url` and `webhook_secret`. Use the same secret and a fixed HTTPS receiver you control. Never take the callback URL from a caller. Submission costs one credit and runs outside this plugin. Keep the returned job_id for reconciliation with jobs.list. Signed download links and error details are discarded.

Use `events.jobResolved`. Receive the job ID, event and status for pdf.completed or pdf.failed.

Pass the original UTF-8 JSON string to `processWebhook` with an explicit tenantId (default for single tenancy). Bind the route to the account on your server. For multiple accounts pass accountId and accountRequired in SDK options. Reject duplicate signature and timestamp headers before SDK normalization. Never log the input or the SDK request body. Consume only the verified after-hook data. The plugin allows five minutes of clock skew.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/templatefox

## License

Apache-2.0
