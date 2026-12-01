# @corsair-dev/formcarry

Formcarry plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/formcarry
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `auth.verify` | `formcarry.api.auth.verify` | `read` | Check the API key against the current account. Email addresses are not stored. |
| `forms.create` | `formcarry.api.forms.create` | `write` | Create a form. Submission values are not stored. |
| `forms.delete` | `formcarry.api.forms.delete` | `destructive` | Delete a form and its submissions. |
| `submissions.list` | `formcarry.api.submissions.list` | `read` | List submission ids for a form. Field values are not stored. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use. Account checks send it as a Bearer token. Form and submission calls send it in the api_key header.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/formcarry

## License

Apache-2.0
