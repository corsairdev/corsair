# @corsair-dev/formcrafts

Inspect forms and submission metadata, list workspaces and download form files.

## Install

```bash
pnpm add @corsair-dev/formcrafts
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `files.content` | `formcrafts.api.files.content` | `read` | Download a file as base64. The file can contain personal data. |
| `files.list` | `formcrafts.api.files.list` | `read` | List files in creation order with date filters. |
| `forms.get` | `formcrafts.api.forms.get` | `read` | Inspect pages, fields and the response count. |
| `forms.list` | `formcrafts.api.forms.list` | `read` | List forms in creation order with date filters. |
| `forms.responses` | `formcrafts.api.forms.responses` | `read` | List submission times and field types without visitor details or answer values. |
| `workspaces.list` | `formcrafts.api.workspaces.list` | `read` | List workspaces in creation order with date filters. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

In the [Formcrafts workflow editor](https://formcrafts.com/help/workflows/webhooks), add a webhook action on submission. Choose Standard, POST and JSON. Set the HTTPS receiver URL and enable request signing. Store the same unique request signature key on the account with `keys.set_webhook_secret(secret)`. Ignore test deliveries for production actions and deduplicate by workspace_id, form_id and response_id. Form-encoded and arbitrary custom payloads are outside this contract. Answers and page URLs are discarded.

Use `events.responseReceived`. Receive response, form and workspace IDs and the test flag for standard JSON response webhooks.

Pass the original UTF-8 JSON string to `processWebhook` with an explicit tenantId (default for single tenancy). Bind the route to the account on your server. For multiple accounts pass accountId and accountRequired in SDK options. Reject duplicate signature headers before SDK normalization. Never log the input or the SDK request body. Consume only the verified after-hook data.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/formcrafts

## License

Apache-2.0
