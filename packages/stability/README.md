# @corsair-dev/stability

Generate and transform audio and manage the full Stable Audio Signature Model workflow.

## Install

```bash
pnpm add @corsair-dev/stability
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `audio.generate` | `stability.api.audio.generate` | `destructive` | Stable Audio transforms existing audio samples into new high-quality compositions up to six minutes long at 44.1kHz stereo using text instructions. |
| `audio.getResult` | `stability.api.audio.getResult` | `read` | Fetch the result of an audio generation by ID. |
| `audio.inpaint` | `stability.api.audio.inpaint` | `destructive` | Stable Audio transforms existing audio samples into new high-quality compositions up to six minutes long at 44.1kHz stereo using text instructions. |
| `audio.transform` | `stability.api.audio.transform` | `destructive` | Stable Audio transforms existing audio samples into new high-quality compositions up to six minutes long at 44.1kHz stereo using text instructions. |
| `audio2.generate` | `stability.api.audio2.generate` | `destructive` | Generate text-to-audio audio. The default model costs 20 credits. Stable Audio 2.5 costs 8. |
| `audio2.inpaint` | `stability.api.audio2.inpaint` | `destructive` | Generate inpaint audio. The default model costs 20 credits. Stable Audio 2.5 costs 8. |
| `audio2.transform` | `stability.api.audio2.transform` | `destructive` | Generate audio-to-audio audio. The default model costs 20 credits. Stable Audio 2.5 costs 8. |
| `models.cancel` | `stability.api.models.cancel` | `destructive` | Stops the Signature Model's training run and moves it to cancelled. |
| `models.create` | `stability.api.models.create` | `write` | Create a free draft Signature Model after accepting Stability’s training terms. |
| `models.finalize` | `stability.api.models.finalize` | `destructive` | Keeps one checkpoint as the Signature Model's result and makes it finalized, ready to generate with. |
| `models.get` | `stability.api.models.get` | `read` | Returns the Signature Model, with its latest profile and the checkpoints of its latest training run. |
| `models.list` | `stability.api.models.list` | `read` | Lists your Signature Models, newest first, one page at a time. |
| `models.profile` | `stability.api.models.profile` | `destructive` | Sets the dataset to exactly the files listed, then checks it. |
| `models.remove` | `stability.api.models.remove` | `destructive` | Permanently deletes the Signature Model, with its training runs and checkpoints. |
| `models.requestUploadUrls` | `stability.api.models.requestUploadUrls` | `destructive` | Returns an upload URL for each file. |
| `models.train` | `stability.api.models.train` | `destructive` | Starts training on the dataset from the Signature Model's latest profile. |
| `models.update` | `stability.api.models.update` | `write` | Changes a Signature Model's name, description, metadata or sample_prompts. |
| `user.getAccount` | `stability.api.user.getAccount` | `read` | Get information about the account associated with the provided API key. |
| `user.getBalance` | `stability.api.user.getBalance` | `read` | Get the credit balance of the account/organization associated with the API key. |

## Auth

API key from the Stability AI developer platform.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/stability

## License

Apache-2.0
