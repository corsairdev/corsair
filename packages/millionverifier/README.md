# @corsair-dev/millionverifier

Verify email addresses one at a time or in bulk files, read the reports and check the credit balance through the MillionVerifier API.

## Install

```bash
pnpm add @corsair-dev/millionverifier
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getCredits` | `millionverifier.api.account.getCredits` | `read` | Read the credits left on the account (credits, bulk_credits, renewing_credits) and the plan number. Free. |
| `emails.verify` | `millionverifier.api.emails.verify` | `read` | Verify one email address in real time: result (ok, catch_all, unknown, disposable, invalid), quality, subresult, free/role flags, a did-you-mean suggestion and the credits left. Costs 1 credit, except risky results (catch_all, unknown). |
| `files.delete` | `millionverifier.api.files.delete` | `destructive` | Delete an uploaded file and its report. |
| `files.download` | `millionverifier.api.files.download` | `read` | Download a finished file's report as CSV text: all rows, the ok ones, ok and catch-all, unknown, invalid, or a custom mix of results and free/role flags. |
| `files.get` | `millionverifier.api.files.get` | `read` | Read one uploaded file's progress and counts: status, percent, unique emails, ok, catch_all, disposable, invalid, unknown, credits used and the estimated time left. |
| `files.list` | `millionverifier.api.files.list` | `read` | List uploaded files, newest first, up to 50 per page, filtered by id, name, state, dates, progress or errors. |
| `files.stop` | `millionverifier.api.files.stop` | `write` | Stop a file that is being verified. Emails already verified stay in its report, which can be downloaded a few seconds later; the rest are not verified. |
| `files.upload` | `millionverifier.api.files.upload` | `destructive` | Upload a list of emails for bulk verification, as a list or as the text of a .txt/.csv file, at most 10,000 emails per call. Verification starts at once and spends up to 1 credit per unique email (risky results are not charged), so at worst 10,000 credits a call. The list and its report stay stored at MillionVerifier until files.delete. The answer is the file record with its file_id. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/millionverifier

## License

Apache-2.0
