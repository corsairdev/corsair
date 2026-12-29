# @corsair-dev/oksign

OKSign plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/oksign
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `briefcases.remove` | `oksign.api.briefcases.remove` | `destructive` | Remove a briefcase |
| `briefcases.retrieve` | `oksign.api.briefcases.retrieve` | `read` | Read a briefcase |
| `contacts.remove` | `oksign.api.contacts.remove` | `destructive` | Remove a contact |
| `contacts.retrieve` | `oksign.api.contacts.retrieve` | `read` | List contact names |
| `contacts.upload` | `oksign.api.contacts.upload` | `write` | Add a contact |
| `credits.retrieve` | `oksign.api.credits.retrieve` | `read` | Read the credit balance |
| `documents.active` | `oksign.api.documents.active` | `read` | List active documents |
| `documents.exists` | `oksign.api.documents.exists` | `read` | Check whether a document exists |
| `documents.linked` | `oksign.api.documents.linked` | `read` | Read the linked source and signed document ids |
| `documents.remove` | `oksign.api.documents.remove` | `destructive` | Remove a document |
| `documents.upload` | `oksign.api.documents.upload` | `write` | Upload a PDF document |
| `forms.upload` | `oksign.api.forms.upload` | `write` | Upload a form descriptor for a document |
| `notifications.upload` | `oksign.api.notifications.upload` | `write` | Send a signing notification |
| `sessions.create` | `oksign.api.sessions.create` | `write` | Create an editor session |
| `signexpress.remove` | `oksign.api.signexpress.remove` | `destructive` | Remove a SignExpress token |
| `tokens.update` | `oksign.api.tokens.update` | `write` | Update organization token callback URLs |
| `users.retrieve` | `oksign.api.users.retrieve` | `read` | List account users |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/oksign

## License

Apache-2.0
