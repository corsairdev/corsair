# @corsair-dev/mathpix

Recognize equations, handwriting and documents, convert Mathpix Markdown and track OCR usage.

## Install

```bash
pnpm add @corsair-dev/mathpix
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `batches.get` | `mathpix.api.batches.get` | `read` | Get a JSON file with partial or complete recognition results. Wait about one second per five images between polls. |
| `batches.submit` | `mathpix.api.batches.submit` | `destructive` | Start a legacy OCR batch of as many images as fit in 5 MB of JSON. Mathpix bills each image separately from $0.002 ($0.005 above 12 text rows). Poll batches.get. Prefer images.queue for new integrations. |
| `conversions.delete` | `mathpix.api.conversions.delete` | `destructive` | Permanently delete stored input and converted results from Mathpix. Save needed files first. |
| `conversions.download` | `mathpix.api.conversions.download` | `read` | Download a result as a file. If pending, check conversions.get before retrying. Request LaTeX with assets as tex.zip. |
| `conversions.get` | `mathpix.api.conversions.get` | `read` | Check processing status. Wait for the requested format to complete independently of the overall status. Also accepts a pdf_id as conversion_id. |
| `conversions.submit` | `mathpix.api.conversions.submit` | `read` | Convert Mathpix Markdown text or a file object to requested formats on your API plan. Poll conversions.get for each format before downloading. |
| `documents.delete` | `mathpix.api.documents.delete` | `destructive` | Permanently delete the uploaded document and all OCR and conversion results. |
| `documents.download` | `mathpix.api.documents.download` | `read` | Download a result as a file. If pending, check documents.get before retrying. Request LaTeX with assets as tex.zip. Use lines.json in place of deprecated lines.mmd.json. |
| `documents.get` | `mathpix.api.documents.get` | `read` | Check processing status. Wait for the requested format to complete independently of the overall status. |
| `documents.stream` | `mathpix.api.documents.stream` | `read` | Save the page event stream as a file for a document submitted with streaming enabled. Pages may arrive out of order. |
| `documents.submit` | `mathpix.api.documents.submit` | `read` | Submit PDF, Word, PowerPoint or ebook OCR. First tier costs $0.005 per page. Poll documents.get, then documents.download. |
| `documents.submitUrl` | `mathpix.api.documents.submitUrl` | `read` | Submit PDF, Word, PowerPoint or ebook OCR. First tier costs $0.005 per page. Poll documents.get, then documents.download. |
| `documents.submitWithCallback` | `mathpix.api.documents.submitWithCallback` | `destructive` | Submit PDF, Word, PowerPoint or ebook OCR. First tier costs $0.005 per page. Poll documents.get, then documents.download. Sends document status to the specified callback. |
| `files.delete` | `mathpix.api.files.delete` | `destructive` | Permanently delete stored input and converted results from Mathpix. Save needed files first. |
| `files.deliver` | `mathpix.api.files.deliver` | `destructive` | Write OCR outputs to connected storage. Existing objects with matching names may be replaced. First Files API tier costs $0.0015 per page. Poll files.get before files.download. |
| `files.download` | `mathpix.api.files.download` | `read` | Download a result as a file. If pending, check files.get before retrying. Request LaTeX with assets as tex.zip. Use lines.json in place of deprecated lines.mmd.json. |
| `files.get` | `mathpix.api.files.get` | `read` | Check processing status. Wait for the requested format to complete independently of the overall status. |
| `files.submitUri` | `mathpix.api.files.submitUri` | `read` | Submit one public HTTPS or connected bucket URI. To add files to a job, use jobs.submit. Pass idempotencyKey to avoid a repeated charge. First Files API tier costs $0.0015 per page. Poll files.get before files.download. |
| `files.submitWithCallback` | `mathpix.api.files.submitWithCallback` | `destructive` | Send document status to the specified callback. First Files API tier costs $0.0015 per page. Poll files.get before files.download. |
| `files.upload` | `mathpix.api.files.upload` | `read` | Upload a document for asynchronous processing. First Files API tier costs $0.0015 per page. Poll files.get before files.download. |
| `images.queue` | `mathpix.api.images.queue` | `read` | Queue non-interactive OCR for $0.002 per image at the first tier ($0.005 above 12 rows). Find the result by tag with results.images. Mathpix may keep the image to improve its service, and a queued image can’t opt out. Use images.recognize for private images. |
| `images.recognize` | `mathpix.api.images.recognize` | `read` | Recognize printed or handwritten text, equations and tables. Returns a JSON file. Metered at $0.002 per image at the first tier, or the $0.005 page rate above 12 rows. Mathpix may keep the input to improve its service. Set metadata.improve_mathpix to false to opt out. |
| `images.recognizeUrl` | `mathpix.api.images.recognizeUrl` | `read` | Have Mathpix fetch an HTTPS image. Recognize printed or handwritten text, equations and tables. Returns a JSON file. Metered at $0.002 per image at the first tier, or the $0.005 page rate above 12 rows. Mathpix may keep the input to improve its service. Set metadata.improve_mathpix to false to opt out. |
| `jobs.deliver` | `mathpix.api.jobs.deliver` | `destructive` | Start OCR on up to 200,000 documents. Mathpix bills each document by page at $0.0015 per page in the first tier. An existing job_id appends files to that job. Use per-file custom_id for deduplication. Check jobs.get and jobs.listFiles. Destination files may be overwritten. An optional callback receives status after jobs.finalize. |
| `jobs.finalize` | `mathpix.api.jobs.finalize` | `destructive` | Permanently close the job to submissions and allow its completion notification. Poll jobs.get while outstanding files finish. |
| `jobs.get` | `mathpix.api.jobs.get` | `read` | Check batch counts and failed files. A completed job can include failures. |
| `jobs.getFile` | `mathpix.api.jobs.getFile` | `read` | Look up the file_id and processing state by your own job and file identifiers. |
| `jobs.list` | `mathpix.api.jobs.list` | `read` | List processing jobs in a JSON file. Pass next_page_token as paging_state. |
| `jobs.listFiles` | `mathpix.api.jobs.listFiles` | `read` | List file IDs and processing states as a JSON file. Return next_page_token as paging_state. |
| `jobs.submit` | `mathpix.api.jobs.submit` | `destructive` | Start OCR on up to 200,000 documents. Mathpix bills each document by page at $0.0015 per page in the first tier. An existing job_id appends files to that job. Use per-file custom_id for deduplication. Check jobs.get and jobs.listFiles. |
| `notifications.configure` | `mathpix.api.notifications.configure` | `write` | Fetch or initialize the signing key and save it to the selected stored account without exposing it. Supply the self-hosted SDK callback_url on each submission. Corsair Cloud cannot receive these events yet. |
| `notifications.rotate` | `mathpix.api.notifications.rotate` | `destructive` | Replace the application signing key for every consumer and save it locally. Other receivers need the new key within 24 hours. Force ends the grace period. |
| `notifications.test` | `mathpix.api.notifications.test` | `destructive` | Send a signed test file.completed notification with a zero file ID to the HTTPS receiver. |
| `results.documents` | `mathpix.api.results.documents` | `read` | Download a page of PDF IDs, timestamps and statuses as JSON. Increment page until count is below per_page. |
| `results.images` | `mathpix.api.results.images` | `read` | Download a page of OCR history as JSON. Records with improve_mathpix disabled are absent. Increment page until count is below per_page. |
| `storage.delete` | `mathpix.api.storage.delete` | `destructive` | Remove storage access for the group. Pending submissions that depend on this bucket can fail. |
| `storage.identities` | `mathpix.api.storage.identities` | `read` | Get Mathpix storage identities and the non-secret external ID used to grant access. |
| `storage.list` | `mathpix.api.storage.list` | `read` | List bucket registrations and IDs for the account group. |
| `storage.register` | `mathpix.api.storage.register` | `destructive` | Register a bucket using an AWS role, Azure AD or Google service account. Enables access to the granted storage for your group. |
| `storage.test` | `mathpix.api.storage.test` | `write` | Probe read and write access in the registered bucket. The write check can create a temporary object. |
| `strokes.recognize` | `mathpix.api.strokes.recognize` | `read` | Recognize digital ink from matching x and y coordinate arrays, one array per stroke. Returns a JSON file. First tier costs $0.002 per request. Mathpix may keep the input to improve its service. Set metadata.improve_mathpix to false to opt out. |
| `tokens.create` | `mathpix.api.tokens.create` | `destructive` | Issue a temporary client credential for billable image or stroke requests. Creation is free. The token is returned only here. With a stroke session, expiry cannot exceed 300 seconds. |
| `usage.get` | `mathpix.api.usage.get` | `read` | Download usage counts grouped by type, request hash or application as JSON. Use month for monthly totals. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mathpix

## License

Apache-2.0
