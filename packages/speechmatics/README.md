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

Sign up for Speechmatics Batch and issue a portal API key. When submitting through your own trusted server, set [notification_config](https://docs.speechmatics.com/api-ref/batch/create-a-new-job) to a single POST destination on an HTTPS host you control, with `contents: []` and `auth_headers: ["X-Speechmatics-Token: YOUR_TOKEN"]`. Generate a random base64url token without padding and store it as `webhook_secret`. The plugin's `jobs.submit` never accepts callback destinations or forwards this token. For an empty-body [notification](https://beta-docs.speechmatics.com/speech-to-text/batch/notifications), `success` triggers `jobs.done`. The statuses `error`, `fetch_error` and `trim_error` trigger `jobs.rejected`. The after hook receives the query ID and original notification status in `response.data`. The fixed header authenticates the sender without signing the query. Confirm state with `jobs.get` before acting and deduplicate by job ID and status. Hub retries strip the header. Use a distinct secret per account. Bind the receiver to the intended tenant and account server-side. Reject duplicate credential headers before processWebhook normalizes them. Pass the original body string and query to processWebhook and consume only successful after-hook data. Never log the SDK's raw body.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/speechmatics

## License

Apache-2.0
