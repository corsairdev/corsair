# @corsair-dev/formsite

Formsite plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/formsite
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `forms.get` | `formsite.api.forms.get` | `read` | Read one form directory and name |
| `forms.list` | `formsite.api.forms.list` | `read` | List form directories and names |
| `items.list` | `formsite.api.items.list` | `read` | List item ids and labels |
| `results.list` | `formsite.api.results.list` | `read` | List result ids, dates, and answer text |
| `webhooks.list` | `formsite.api.webhooks.list` | `read` | List webhook events and callback URLs |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/formsite

## License

Apache-2.0
