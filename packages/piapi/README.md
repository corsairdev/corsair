# @corsair-dev/piapi

Submit and monitor PiAPI generation tasks.

## Install

```bash
pnpm add @corsair-dev/piapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `piapi.api.account.get` | `read` | Read the account name, identifier and remaining credits for the API key. |
| `tasks.create` | `piapi.api.tasks.create` | `destructive` | Submit a billed image, audio, video or other generation task with PiAPI. Select the model and task type, and send that model’s input fields. Poll tasks.get for the result. |
| `tasks.get` | `piapi.api.tasks.get` | `read` | Read the current status and output of a Unified API task. Completed outputs can expire under the model’s retention policy. |
| `tasks.listActive` | `piapi.api.tasks.listActive` | `read` | List running jobs for the PiAPI account associated with the key. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/piapi

## License

Apache-2.0
