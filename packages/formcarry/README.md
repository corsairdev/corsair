# @corsair-dev/formcarry

Formcarry plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/formcarry
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `auth.verify` | `formcarry.api.auth.verify` | `read` | Retrieve the current key or connection |
| `emailServers.list` | `formcarry.api.emailServers.list` | `read` | List email servers |
| `forms.create` | `formcarry.api.forms.create` | `write` | Create a form |
| `forms.delete` | `formcarry.api.forms.delete` | `destructive` | Delete a form |
| `forms.get` | `formcarry.api.forms.get` | `read` | Retrieve a form |
| `forms.list` | `formcarry.api.forms.list` | `read` | List forms |
| `forms.listFields` | `formcarry.api.forms.listFields` | `read` | List a form's fields |
| `forms.update` | `formcarry.api.forms.update` | `write` | Update a form |
| `forms.uploadImage` | `formcarry.api.forms.uploadImage` | `write` | Upload an image |
| `health.check` | `formcarry.api.health.check` | `read` | Check that the API is up |
| `legacy.createForm` | `formcarry.api.legacy.createForm` | `write` | Create a form with the legacy API |
| `legacy.deleteForm` | `formcarry.api.legacy.deleteForm` | `destructive` | Delete a form with the legacy API |
| `legacy.listSubmissions` | `formcarry.api.legacy.listSubmissions` | `read` | List form submissions with legacy page numbers |
| `legacy.verify` | `formcarry.api.legacy.verify` | `read` | Call the legacy auth route. It answers success for any key, so use auth.verify to check a key |
| `recipients.add` | `formcarry.api.recipients.add` | `destructive` | Add a recipient |
| `recipients.remove` | `formcarry.api.recipients.remove` | `destructive` | Remove a recipient |
| `submissions.delete` | `formcarry.api.submissions.delete` | `destructive` | Delete a submission |
| `submissions.get` | `formcarry.api.submissions.get` | `read` | Retrieve a submission |
| `submissions.list` | `formcarry.api.submissions.list` | `read` | List submissions |
| `submissions.listDeliveries` | `formcarry.api.submissions.listDeliveries` | `read` | Read what happened to submissions |
| `submissions.restore` | `formcarry.api.submissions.restore` | `write` | Restore a submission from spam |
| `submissions.search` | `formcarry.api.submissions.search` | `read` | Search submissions across forms |
| `submissions.spam` | `formcarry.api.submissions.spam` | `write` | Mark a submission as spam |
| `submissions.summary` | `formcarry.api.submissions.summary` | `read` | Count submissions |
| `webhookDeliveries.get` | `formcarry.api.webhookDeliveries.get` | `read` | Retrieve a delivery |
| `webhookDeliveries.list` | `formcarry.api.webhookDeliveries.list` | `read` | List deliveries |
| `webhookDeliveries.redeliver` | `formcarry.api.webhookDeliveries.redeliver` | `destructive` | Send a submission again |
| `webhooks.create` | `formcarry.api.webhooks.create` | `write` | Add a webhook |
| `webhooks.delete` | `formcarry.api.webhooks.delete` | `destructive` | Delete a webhook |
| `webhooks.get` | `formcarry.api.webhooks.get` | `read` | Retrieve a webhook |
| `webhooks.list` | `formcarry.api.webhooks.list` | `read` | List webhooks |
| `webhooks.update` | `formcarry.api.webhooks.update` | `write` | Update a webhook |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use. The same team API key is sent as a Bearer token on v1 calls and in the `api_key` header on `legacy.*` calls.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/formcarry

## License

Apache-2.0
