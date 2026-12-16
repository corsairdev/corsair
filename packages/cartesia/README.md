# @corsair-dev/cartesia

Find Cartesia voices, check model support and synthesize MP3 or WAV speech.

## Install

```bash
pnpm add @corsair-dev/cartesia
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accents.list` | `cartesia.api.accents.list` | `read` | List voice accents and locales. |
| `dictionaries.get` | `cartesia.api.dictionaries.get` | `read` | Get pronunciation rules by dictionary ID. |
| `dictionaries.list` | `cartesia.api.dictionaries.list` | `read` | List pronunciation dictionaries. |
| `models.list` | `cartesia.api.models.list` | `read` | List available models by capability. |
| `speech.generate` | `cartesia.api.speech.generate` | `destructive` | Spend credits to synthesize up to 5,000 characters as MP3 or WAV. |
| `voices.get` | `cartesia.api.voices.get` | `read` | Get a voice by ID. |
| `voices.list` | `cartesia.api.voices.list` | `read` | Search voices with cursor pagination. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Sign up for Cartesia and open [Playground Webhooks](https://play.cartesia.ai/webhooks). Create an HTTPS post-call webhook on port 443, attach it to an agent and save the one-time `whsec_` signing secret as `webhook_signature`. The [call_ended](https://docs.cartesia.ai/agents/webhooks) receiver checks Standard Webhooks signatures within five minutes. Deduplicate Standard Webhooks deliveries by the `webhook-id` header. For an existing legacy webhook use a separate account with its own X-Webhook-Secret value (visible ASCII without commas or a whsec_ prefix). Store that legacy secret in `webhook_signature` on the separate account. Deduplicate legacy deliveries by `webhook_request_id` in the JSON body. Legacy events are call_started, call_turn, call_completed, call_failed and post_call_analysis. Hub retries strip that fixed header. After hooks expose only type, IDs and the post-call status. Pre-call call_initiation requires a synchronous dynamic variables response and is outside this notification receiver. Use a distinct secret per account. Bind the receiver to the intended tenant and account server-side. Reject duplicate credential headers before processWebhook normalizes them. Pass the original body string and query to processWebhook and consume only successful after-hook data. Never log the SDK's raw body.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cartesia

## License

Apache-2.0
