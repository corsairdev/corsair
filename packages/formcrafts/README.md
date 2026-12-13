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

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/formcrafts

## License

Apache-2.0
