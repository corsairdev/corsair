# @corsair-dev/nutrient

Process documents with Nutrient DWS, extract structured data, and manage processing jobs, batches and presets.

## Install

```bash
pnpm add @corsair-dev/nutrient
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessibility.autotag` | `nutrient.api.accessibility.autotag` | `destructive` | Automatically tag a PDF document to produce a PDF/UA-compliant, accessible output. The API analyzes the document layout, detects structural elements such as headings, lists, and tables, and applies semantic tags that meet PDF/UA-1 standards. Auto-tagging costs $0.395 per page. |
| `accessibility.validate` | `nutrient.api.accessibility.validate` | `destructive` | Validates whether a PDF conforms to PDF/UA-1 and returns a machine-readable report. A non-conforming PDF is a successful validation operation whose response has `isValid` set to `false` and `conformance` set to `none`. Validation costs $0.079 per operation. |
| `account.getRequestUsage` | `nutrient.api.account.getRequestUsage` | `read` | Read the settled amount charged for a completed request. |
| `account.getUsage` | `nutrient.api.account.getUsage` | `read` | Read the account’s usage for a DWS product. |
| `batches.cancel` | `nutrient.api.batches.cancel` | `destructive` | Cancel a running batch. Documents that have not finished are canceled; documents that already finished keep their results. Canceling a batch that is already `canceled` answers `200` with the batch again, so retrying a cancel is safe. A batch that stopped with an `error` stays `error` and has its documents still running canceled. Only a `done` batch cannot be canceled. |
| `batches.get` | `nutrient.api.batches.get` | `read` | Retrieve a batch with its counts and one entry per document. Poll this route after submitting until `status` is `done`, `error` or `canceled`, waiting at least two seconds between reads. Read each document's result from `GET /extraction/runs/{runId}`, using the document's `runId`. After `error`, check each document's `status`: some can still be `running`. |
| `batches.list` | `nutrient.api.batches.list` | `read` | List your workspace's batches, newest first, including batches submitted from the Studio. When `pagination.next_cursor` is not `null`, pass it as `cursor` to read the next page. |
| `batches.query` | `nutrient.api.batches.query` | `read` | Filter the documents of a finished Extract batch by their extracted values and add up the values of the documents that match. The query reads the results the batch stored: it runs no extraction and costs no credits. Query a batch once its `status` is `done`, `error` or `canceled`; while a document still runs, the answer is `409` (`batch_in_flight`). |
| `batches.start` | `nutrient.api.batches.start` | `destructive` | Process up to ten uploaded documents under one set of extraction settings. At the highest extract rate, the maximum is $0.024 per page across all ten documents, subject to the account’s per-file page limit. |
| `builds.analyze` | `nutrient.api.builds.analyze` | `read` | Performs analysis of the Build API request without actually executing it. |
| `builds.download` | `nutrient.api.builds.download` | `read` | Download the result asset produced by a completed async job. |
| `builds.get` | `nutrient.api.builds.get` | `read` | Get the status of a previously scheduled async job. |
| `builds.start` | `nutrient.api.builds.start` | `destructive` | Submit a metered document build using remote files and get the job ID and job token. Poll the job before downloading its result. Build has no published per-call price; the actions in the build are charged at their respective rates. |
| `extraction.classify` | `nutrient.api.extraction.classify` | `destructive` | Zero-shot document classification against inline `labels` (at least two) or a `processor` reference to a published classify processor. Nutrient's document decision model reads the first pages of the document, text and images together, and scores it against every label, returning a single ranked list of predictions. Classification costs $0.001 per page. |
| `extraction.extract` | `nutrient.api.extraction.extract` | `destructive` | Extract domain-specific JSON data from documents and map it to a customer-provided JSON Schema. Extraction costs $0.006 per page plus the parse rate of $0.001 to $0.018 per page. |
| `extraction.parse` | `nutrient.api.extraction.parse` | `destructive` | Parse complex documents into structured context consumable by agents. Returns either typed document elements with spatial data or a whole-document markdown representation. Parsing costs $0.001 to $0.018 per page, depending on the selected mode. |
| `extraction.split` | `nutrient.api.extraction.split` | `destructive` | Detect sub-document boundaries in a merged document (page-stream segmentation) and return the page ranges of each detected sub-document. Boundary detection uses dedicated models and does not call a generative LLM/VLM. Splitting costs $0.003 per page. |
| `extraction.startClassify` | `nutrient.api.extraction.startClassify` | `destructive` | Same input as `POST /extraction/classify`, but the request is stored as a processing run and executed in the background. The response is `202` with the run in the `queued` state; poll `GET /extraction/runs/{runId}` until `status` is `done`, `error`, or `canceled`, then read the result from the run's assets. An async run is always stored, so `storeRun: false` is rejected with `400`. The price is the same as synchronous classification, $0.001 per page. |
| `extraction.startExtract` | `nutrient.api.extraction.startExtract` | `destructive` | Same input as `POST /extraction/extract`, but the request is stored as a processing run and executed in the background. The response is `202` with the run in the `queued` state; poll `GET /extraction/runs/{runId}` until `status` is `done`, `error`, or `canceled`, then read the result from the run's assets. An async run is always stored, so `storeRun: false` is rejected with `400`. The price is the same as synchronous extraction, $0.006 per page plus the parse rate. |
| `extraction.startParse` | `nutrient.api.extraction.startParse` | `destructive` | Same input as `POST /extraction/parse`, but the request is stored as a processing run and executed in the background. The response is `202` with the run in the `queued` state; poll `GET /extraction/runs/{runId}` until `status` is `done`, `error`, or `canceled`, then read the result from the run's assets. An async run is always stored, so `storeRun: false` is rejected with `400`. The price is the same as synchronous parsing, $0.001 to $0.018 per page by mode. |
| `extraction.startSplit` | `nutrient.api.extraction.startSplit` | `destructive` | Same input as `POST /extraction/split`, but the request is stored as a processing run and executed in the background. The response is `202` with the run in the `queued` state; poll `GET /extraction/runs/{runId}` until `status` is `done`, `error`, or `canceled`, then read the result from the run's assets. The `result` asset holds the body the synchronous endpoint would have returned: the page ranges for `json` and `both` output, and the download URL alone for `zip`. For `zip`/`both` output the `zip` asset carries the archive. An async run is always stored, whatever `options.output` is, so `storeRun: false` is rejected with `400`. The price is the same as synchronous splitting, $0.003 per page. |
| `processor.convertToPdf` | `nutrient.api.processor.convertToPdf` | `destructive` | Convert documents of any supported format to PDF. Office conversion costs $0.15 per operation and image conversion costs $0.0375 per operation; rates depend on the source type. |
| `processor.htmlToPdf` | `nutrient.api.processor.htmlToPdf` | `destructive` | Generate PDF from HTML with assets (CSS, images, fonts, etc.). HTML conversion costs $0.0375 per operation. |
| `processor.markdownToPdf` | `nutrient.api.processor.markdownToPdf` | `destructive` | Convert up to 5 MB of Markdown to a styled PDF. Provide html for an inline template and assetFiles for referenced images. Markdown conversion costs $0.075 per operation. |
| `processor.ocr` | `nutrient.api.processor.ocr` | `destructive` | Perform optical character recognition (OCR) on a PDF document to extract text and make it searchable. OCR costs $0.0015 per page. |
| `processor.populateTemplate` | `nutrient.api.processor.populateTemplate` | `destructive` | Populates a DOCX, XLSX, or PPTX template with JSON model data and returns the processed document in the same format as the input template. Template processing costs $0.15 per operation. |
| `processor.redact` | `nutrient.api.processor.redact` | `destructive` | Create and optionally apply redactions to a PDF document. Redaction costs $0.075 per operation. |
| `processor.redactSensitive` | `nutrient.api.processor.redactSensitive` | `destructive` | Redacts sensitive information from a document based on the provided criteria. AI redaction costs $0.00375 per page plus $0.075 per redaction. The service does not cap the number of redactions. |
| `processor.sign` | `nutrient.api.processor.sign` | `destructive` | Use this endpoint to digitally sign a PDF file. DWS creates a CAdES B-LT signature with a certificate it manages. Signing costs $0.75 per document. |
| `processor.watermark` | `nutrient.api.processor.watermark` | `destructive` | Add text or image watermarks to all pages of a PDF document. Watermarking costs $0.075 per operation. |
| `processors.create` | `nutrient.api.processors.create` | `destructive` | Create a processor with an initial version 1. Supply the frozen configuration as a `config` map; a non-empty config is validated and size-bounded at write time (invalid → `422`). Set `publish: true` to publish version 1 immediately — publishing validates the config even when empty, so a published version is always runnable — after which it can be referenced by the endpoint that matches its `kind`. |
| `processors.createVersion` | `nutrient.api.processors.createVersion` | `destructive` | Save a processor version. While the processor's head (highest) version is an unpublished draft, saving rewrites that draft in place and returns the same version number (as a `200`); once the head is published, saving mints the current highest number plus one (a `201`). Supply the `config` map exactly as for processor creation, and set `publish: true` to publish the saved version immediately. |
| `processors.delete` | `nutrient.api.processors.delete` | `destructive` | Soft-delete a processor. The processor is excluded from subsequent lists and lookups. |
| `processors.get` | `nutrient.api.processors.get` | `read` | Fetch a processor with the full list of its versions. |
| `processors.getVersion` | `nutrient.api.processors.getVersion` | `read` | Fetch a single processor version, including its frozen `config`. |
| `processors.list` | `nutrient.api.processors.list` | `read` | List the calling tenant's data extraction processors. Soft-deleted processors are excluded. Each item reports the highest published version, or `null` when the processor has no published version yet. |
| `processors.publishVersion` | `nutrient.api.processors.publishVersion` | `destructive` | Publish a version. Publishing is a one-way, idempotent transition: a published version's configuration is frozen and can be referenced by the endpoint that matches its `kind`. Publishing an already-published version returns it unchanged. |
| `processors.rename` | `nutrient.api.processors.rename` | `write` | Rename a processor. The new name must be unique per kind; a collision returns `409`. |
| `runs.cancel` | `nutrient.api.runs.cancel` | `destructive` | Cancel a run submitted through one of the `/async` routes. A `queued` run is canceled before it executes. A `running` run is marked `canceled` and whatever the engine returns for it is discarded; nothing is charged for a canceled run. Canceling a run that is already `canceled` answers `200` with the run again, so retrying a cancel is safe. A run that already reached `done` or `error` cannot be canceled. |
| `runs.delete` | `nutrient.api.runs.delete` | `destructive` | Hide a stored processing run from future reads. For runs with delete-retention storage, the backing stored files are also purged. A `queued` or `running` run cannot be deleted: cancel it first. |
| `runs.downloadAsset` | `nutrient.api.runs.downloadAsset` | `read` | Download a stored processing asset by run and asset ID as a file. |
| `runs.get` | `nutrient.api.runs.get` | `read` | Retrieve the customer-facing detail representation for a stored processing run. Internal-only assets, such as raw backend diagnostics, are never returned. |
| `runs.list` | `nutrient.api.runs.list` | `read` | List stored Data Extraction processing runs for the authenticated tenant, newest first. Runs are stored by every `/async` request and batch document, by synchronous parse or extract with `storeRun: true`, by synchronous classify or split that references a `processor` with `storeRun: true`, by split with `zip` or `both` output, and by the Studio (filter with `surface`). In-flight runs (`queued`, `running`) and `canceled` runs are included unless a `status` or `ui_status` filter excludes them. |
| `runs.query` | `nutrient.api.runs.query` | `read` | Filter up to 25 stored Extract runs by their extracted values and add up the values of the runs that match. Every run in `runIds` must be a finished (`done`) Extract run of your workspace that keeps its result. The query reads the stored results only: it runs no extraction and costs no credits. |
| `shares.create` | `nutrient.api.shares.create` | `destructive` | Create an unauthenticated public link for a stored run. The provider permits one active link per run. |
| `shares.list` | `nutrient.api.shares.list` | `read` | List share metadata for a stored run. The output omits public URLs. |
| `shares.revoke` | `nutrient.api.shares.revoke` | `destructive` | Revoke a public share link for a stored processing run. |
| `translations.download` | `nutrient.api.translations.download` | `read` | Download the translated PDF from a completed translation run. |
| `translations.get` | `nutrient.api.translations.get` | `read` | Get the state of an asynchronous PDF translation run. |
| `translations.start` | `nutrient.api.translations.start` | `destructive` | Start an asynchronous PDF translation at $0.10 per page. Poll the returned run identifier and download the result when done. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/nutrient

## License

Apache-2.0
