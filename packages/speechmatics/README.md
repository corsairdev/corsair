# @corsair-dev/speechmatics

Submit Speechmatics batch transcription jobs, check progress, read timed words and delete jobs.

## Install

```bash
pnpm add @corsair-dev/speechmatics
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `jobs.delete` | `speechmatics.api.jobs.delete` | `destructive` | Permanently delete a job. Force also cancels running work. |
| `jobs.get` | `speechmatics.api.jobs.get` | `read` | Poll the current batch status. |
| `jobs.list` | `speechmatics.api.jobs.list` | `read` | List batch jobs by creation time. |
| `jobs.submit` | `speechmatics.api.jobs.submit` | `destructive` | Spend credits to transcribe a URL or base64 audio file. |
| `transcripts.get` | `speechmatics.api.transcripts.get` | `read` | Read timed JSON v2 results for a completed job. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/speechmatics

## License

Apache-2.0
