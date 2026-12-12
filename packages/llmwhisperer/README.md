# @corsair-dev/llmwhisperer

LLMWhisperer plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/llmwhisperer
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `highlights.get` | `llmwhisperer.api.highlights.get` | `read` | Read line highlight boxes |
| `usage.get` | `llmwhisperer.api.usage.get` | `read` | Read account page usage |
| `usage.stats` | `llmwhisperer.api.usage.stats` | `read` | Read page usage for one tag |
| `webhooks.delete` | `llmwhisperer.api.webhooks.delete` | `destructive` | Delete a conversion webhook |
| `webhooks.get` | `llmwhisperer.api.webhooks.get` | `read` | Read a webhook URL |
| `webhooks.register` | `llmwhisperer.api.webhooks.register` | `write` | Register a conversion webhook |
| `webhooks.update` | `llmwhisperer.api.webhooks.update` | `write` | Update a conversion webhook |
| `whisper.detail` | `llmwhisperer.api.whisper.detail` | `read` | Read extraction page counts |
| `whisper.start` | `llmwhisperer.api.whisper.start` | `destructive` | Start text extraction for a document URL; billed per converted page |
| `whisper.status` | `llmwhisperer.api.whisper.status` | `read` | Read extraction status |
| `whisper.text` | `llmwhisperer.api.whisper.text` | `destructive` | Read extracted text; the cloud API returns it only once, then it is gone |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/llmwhisperer

## License

Apache-2.0
