# @corsair-dev/googleforms

Create and update forms, read responses, and receive form change notifications.

## Install

```bash
pnpm add @corsair-dev/googleforms
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `forms.batchUpdate` | `googleforms.api.forms.batchUpdate` | `destructive` | Apply a batch of form changes. A batch can delete questions and other items. |
| `forms.create` | `googleforms.api.forms.create` | `destructive` | Create an empty form with a title and optional Drive document title. |
| `forms.get` | `googleforms.api.forms.get` | `read` | Get a form. |
| `forms.setPublishSettings` | `googleforms.api.forms.setPublishSettings` | `destructive` | Publish or unpublish an existing form and control whether it accepts responses. |
| `responses.get` | `googleforms.api.responses.get` | `read` | Get one response from the form. |
| `responses.list` | `googleforms.api.responses.list` | `read` | List a page of form responses, optionally filtered by submission timestamp. |
| `watches.create` | `googleforms.api.watches.create` | `write` | Create a seven-day watch for form schema or response changes and send notifications to a Pub/Sub topic. |
| `watches.delete` | `googleforms.api.watches.delete` | `destructive` | Delete a watch. |
| `watches.list` | `googleforms.api.watches.list` | `read` | Return a list of the watches owned by the invoking project. The maximum number of watches is two: For each invoker, the limit is one for each event type per form. |
| `watches.renew` | `googleforms.api.watches.renew` | `write` | Renew an existing watch for seven days. The state of the watch after renewal is `ACTIVE`, and the `expire_time` is seven days from the renewal. Renewing a watch in an error state (e.g. `SUSPENDED`) succeeds if the error is no longer present, but fail otherwise. After a watch has expired, RenewWatch returns `NOT_FOUND`. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/googleforms

## License

Apache-2.0
