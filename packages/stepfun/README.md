# @corsair-dev/stepfun

Run StepFun language and audio models and read model, voice and account information.

## Install

```bash
pnpm add @corsair-dev/stepfun
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `stepfun.api.account.get` | `read` | Get the account balance and cash and voucher totals. |
| `audio.generate` | `stepfun.api.audio.generate` | `destructive` | Generate designed speech or sounds and return the temporary audio URL. |
| `audio.synthesize` | `stepfun.api.audio.synthesize` | `destructive` | Synthesize speech and return the temporary audio URL. |
| `chat.complete` | `stepfun.api.chat.complete` | `destructive` | Create a non-streaming OpenAI-compatible chat completion. |
| `messages.create` | `stepfun.api.messages.create` | `destructive` | Create a non-streaming Anthropic-compatible message. |
| `models.get` | `stepfun.api.models.get` | `read` | Get a model by ID. |
| `models.list` | `stepfun.api.models.list` | `read` | List models available to this key. |
| `music.get` | `stepfun.api.music.get` | `read` | Query an existing music generation task by ID. |
| `music.submit` | `stepfun.api.music.submit` | `destructive` | Start an asynchronous music generation task. |
| `responses.create` | `stepfun.api.responses.create` | `destructive` | Create a non-streaming OpenAI-compatible Responses result. |
| `tokens.count` | `stepfun.api.tokens.count` | `read` | Count tokens in a model conversation. |
| `voices.listCloned` | `stepfun.api.voices.listCloned` | `read` | List the account’s existing cloned voices, with cursor pagination. |
| `voices.listSystem` | `stepfun.api.voices.listSystem` | `read` | List built-in voices supported by the StepAudio 2.5 TTS model. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/stepfun

## License

Apache-2.0
