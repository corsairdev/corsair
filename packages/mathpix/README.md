# Mathpix for Corsair

Recognize equations, handwriting and documents, convert Mathpix Markdown and track OCR usage.

```sh
pnpm add corsair @corsair-dev/mathpix
```

Get your own `app_id` and `app_key` from [Mathpix Console](https://console.mathpix.com). Enter them as `app_id` and `api_key` in Corsair or use `mathpix({appId: process.env.MATHPIX_APP_ID, key: process.env.MATHPIX_APP_KEY})` on the server. For [EU processing](https://docs.mathpix.com/concepts/eu-data-residency), enter `eu` in the optional region field in Corsair Cloud or set `region: 'eu'` in the SDK. A saved region overrides the SDK option. The default is `global`. Retrieve results in the same region that processed them. Never expose the app key to a browser. Only `tokens.create` returns a temporary client token, which allows billable requests.

Check the [Mathpix terms](https://mathpix.com/terms) and obtain any required permission before automating access. [Usage charges](https://mathpix.com/pricing/api) apply on your account. First-tier rates are $0.002 per image or handwriting request, $0.005 per document page and $0.0015 per Files API page. Images with over 12 text rows can be billed as pages. Read permission covers metered recognition of a single image, handwriting request or document. Bulk submissions require destructive permission. Each image in a batch is billed separately, up to 5 MB of JSON per batch. Jobs accept up to 200,000 documents and bill each one by page. Verify usage or check existing results before resubmitting an interrupted request.

Use `images.recognize` with a file or `images.recognizeUrl` with an HTTPS image. Set formats to text and latex_styled for a marked-up transcription and equation. Pass one x array and one matching y array per pen stroke to `strokes.recognize`. Open the returned JSON file for the full result. For asynchronous images use `images.queue` with a distinct tag, then `results.images` with that tag. Mathpix may retain images and use them for quality improvement. Set `metadata.improve_mathpix` to false to opt out. Those images will be absent from history, so use synchronous recognition when opting out. Legacy image batches are available for existing workflows.

For a PDF, DOCX or PPTX use `documents.submit` or `documents.submitUrl`. Keep the pdf_id and poll `documents.get` until completed. Use `conversions.get` with the same ID to check each requested conversion. For Mathpix Markdown use `conversions.submit` with text or a file object. Supply formats such as `{"docx":true,"tex.zip":true,"md":true}`. Download with the matching group's download operation. Choose mmd for the automatic Markdown output, tex.zip for LaTeX including assets or lines.json for PDF layout. If a result stays pending, check the matching status operation and the requested format before retrying. Delete only after saving your outputs.

For bulk processing use `files.submitUri` with an idempotencyKey or `jobs.submit` with a job_id and distinct custom_id per file. Use `storage.identities` and `storage.register` to authorize a connected bucket first. Use `jobs.listFiles` for file IDs and `files.get` for per-format status. Pass next_page_token back as paging_state. Job completion can include failed files. Retrieve large lists and results as Corsair files. Inline uploads are limited to 4.9 MB for images and 256 MiB for documents. Use a source URI for larger inputs. Downloads are capped at 256 MiB. Split large documents with page_ranges or deliver to storage.

The three Mathpix events (`file.completed`, `file.error` and `job.completed`) work with the self-hosted SDK. Corsair Cloud cannot receive them yet. For [signed callbacks](https://docs.mathpix.com/reference/files-v1-webhooks), run `notifications.configure` on a stored account or set webhookSecret for your default tenant. The secret is shared by the Mathpix application. Use a separate callback URL per tenant. Provide callback_url on a submission with `documents.submitWithCallback`, `files.submitWithCallback` or `jobs.deliver`. Finalize the job for job.completed. Verify the original request bytes, ignore the all-zero test file ID and deduplicate by event plus file_id or job_id. Use the signature to authenticate deliveries. The plugin does not pass custom callback headers. Unsigned image callbacks are excluded.

## Examples

**Request a Word file and LaTeX archive**

```ts
await corsair.mathpix.api.documents.submitUrl({"url": "https://cdn.mathpix.com/examples/cs229-notes1.pdf", "conversion_formats": {"docx": true, "tex.zip": true}})
```
