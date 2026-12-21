# @corsair-dev/stability

Generate and transform audio and manage the full Stable Audio Signature Model workflow.

## Install

```bash
pnpm add @corsair-dev/stability
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `audio.generate` | `stability.api.audio.generate` | `destructive` | Start an asynchronous text-to-audio generation |
| `audio.inpaint` | `stability.api.audio.inpaint` | `destructive` | Start an asynchronous inpaint generation |
| `audio.result` | `stability.api.audio.result` | `read` | Poll for generated audio |
| `audio.transform` | `stability.api.audio.transform` | `destructive` | Start an asynchronous audio-to-audio generation |
| `audio2.generate` | `stability.api.audio2.generate` | `destructive` | Run a synchronous text-to-audio generation |
| `audio2.inpaint` | `stability.api.audio2.inpaint` | `destructive` | Run a synchronous inpaint generation |
| `audio2.transform` | `stability.api.audio2.transform` | `destructive` | Run a synchronous audio-to-audio generation |
| `models.cancel` | `stability.api.models.cancel` | `destructive` | Cancel training |
| `models.create` | `stability.api.models.create` | `destructive` | Create a Signature Model |
| `models.finalize` | `stability.api.models.finalize` | `destructive` | Finalize a Signature Model |
| `models.get` | `stability.api.models.get` | `read` | Get a Signature Model |
| `models.list` | `stability.api.models.list` | `read` | List Signature Models |
| `models.profile` | `stability.api.models.profile` | `destructive` | Profile the dataset |
| `models.remove` | `stability.api.models.remove` | `destructive` | Delete a Signature Model |
| `models.train` | `stability.api.models.train` | `destructive` | Train a Signature Model |
| `models.update` | `stability.api.models.update` | `destructive` | Update a Signature Model |
| `models.uploadUrls` | `stability.api.models.uploadUrls` | `destructive` | Get upload URLs for training data |
| `user.account` | `stability.api.user.account` | `read` | Account details |
| `user.balance` | `stability.api.user.balance` | `read` | Account balance |

## Auth

API key from the Stability AI developer platform.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/stability

## License

Apache-2.0
