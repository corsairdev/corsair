# @corsair-dev/lulu

Print and ship books with Lulu: price jobs, check interior and cover files, order prints, track shipments and receive signed status updates.

## Install

```bash
pnpm add @corsair-dev/lulu
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `files.calculateCoverDimensions` | `lulu.api.files.calculateCoverDimensions` | `read` | Calculate the full cover size (back, spine and front) for a book format and page count. |
| `files.getCoverValidation` | `lulu.api.files.getCoverValidation` | `read` | Get the result of a cover check and any errors. NORMALIZED and ERROR are final. |
| `files.getInteriorValidation` | `lulu.api.files.getInteriorValidation` | `read` | Get the result of an interior check: page count, errors and the book formats the file fits. VALIDATED, NORMALIZED and ERROR are final. |
| `files.validateCover` | `lulu.api.files.validateCover` | `read` | Start checking a cover PDF against a book format and page count without ordering anything. The check runs in the background: read the result with files.getCoverValidation. Lulu allows 6 of these a minute. |
| `files.validateInterior` | `lulu.api.files.validateInterior` | `read` | Start checking an interior PDF without ordering anything. The check runs in the background: read the result with files.getInteriorValidation. Lulu allows 3 of these a minute. |
| `printJobs.calculateCost` | `lulu.api.printJobs.calculateCost` | `read` | Price books, shipping, fees and tax for an address without creating a print job. |
| `printJobs.cancel` | `lulu.api.printJobs.cancel` | `destructive` | Cancel a print job for good. It works while the job is unpaid or still in its production delay, not once production has started. |
| `printJobs.create` | `lulu.api.printJobs.create` | `destructive` | Order printed books and ship them to an address. If the Lulu account has a card on file, Lulu charges it and starts printing after production_delay (60 minutes unless set). Without a card, the job waits as UNPAID until someone pays in the Lulu developer portal. To reorder a book, pass the printable_id of an earlier line item instead of files. |
| `printJobs.get` | `lulu.api.printJobs.get` | `read` | Get a print job with its books, costs, estimated dates, shipping address, status and tracking links. |
| `printJobs.getCosts` | `lulu.api.printJobs.getCosts` | `read` | Get the costs of a print job: books, discounts, shipping, fees and tax. |
| `printJobs.getStatistics` | `lulu.api.printJobs.getStatistics` | `read` | Count print jobs in each status. |
| `printJobs.getStatus` | `lulu.api.printJobs.getStatus` | `read` | Get the current status of a print job, including tracking links once it ships. |
| `printJobs.list` | `lulu.api.printJobs.list` | `read` | List print jobs. Filter by status, date or order, or search IDs, titles, tracking IDs and shipping addresses. |
| `shipping.listOptions` | `lulu.api.shipping.listOptions` | `read` | List the shipping levels available for a basket and an address, with cost and estimated delivery dates. |
| `webhooks.create` | `lulu.api.webhooks.create` | `destructive` | Send print job updates to a URL. Each update carries the whole print job, including the shipping address. |
| `webhooks.delete` | `lulu.api.webhooks.delete` | `destructive` | Delete a webhook for good. |
| `webhooks.get` | `lulu.api.webhooks.get` | `read` | Get a webhook, including whether Lulu has switched it off after failed deliveries. |
| `webhooks.list` | `lulu.api.webhooks.list` | `read` | List the webhooks of the Lulu account. |
| `webhooks.listSubmissions` | `lulu.api.webhooks.listSubmissions` | `read` | List webhook deliveries of the last 30 days with their payload, response code and number of attempts. |
| `webhooks.sendTest` | `lulu.api.webhooks.sendTest` | `destructive` | Send a made-up print job update to the URL of a webhook. |
| `webhooks.update` | `lulu.api.webhooks.update` | `destructive` | Change the URL or topics of a webhook, or switch it on or off. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/lulu

## License

Apache-2.0
