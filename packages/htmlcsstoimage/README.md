# @corsair-dev/htmlcsstoimage

Render images, PDFs and recordings from HTML or URLs, and manage templates, assets and webhooks.

## Install

```bash
pnpm add @corsair-dev/htmlcsstoimage
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `apiKeys.delete` | `htmlcsstoimage.api.apiKeys.delete` | `destructive` | Disables the API key; it is not permanently deleted. The caller must be able to grant all of the key's existing permissions. The key remains retrievable and appears in list results with include_disabled=true. It can be re-enabled through update, subject to permission checks. Deleting an already disabled key succeeds when authorized. Use id, not api_id. |
| `apiKeys.get` | `htmlcsstoimage.api.apiKeys.get` | `read` | Returns the key's metadata and permissions, including for disabled keys. Does not return the secret. Use id, not api_id. |
| `apiKeys.list` | `htmlcsstoimage.api.apiKeys.list` | `read` | Returns keys in descending creation order. Disabled keys are excluded unless include_disabled=true. with_permission filters use all-of matching. Follow pagination.next_page_start until null. Secrets are never returned. |
| `apiKeys.update` | `htmlcsstoimage.api.apiKeys.update` | `destructive` | Replaces the key's name, description, disabled state, and permissions. The caller must be able to grant both the existing and requested permissions. This also applies when disabling or re-enabling a key. Does not rotate or return the secret. Use id, not api_id. |
| `assets.delete` | `htmlcsstoimage.api.assets.delete` | `destructive` | Permanently remove an asset and its published link from the organization library. |
| `assets.get` | `htmlcsstoimage.api.assets.get` | `read` | Read an asset’s type, path, publication state and latest content version. |
| `assets.list` | `htmlcsstoimage.api.assets.list` | `read` | List uploaded assets using path, media type and publication filters. Pass the returned page start token to continue. |
| `assets.replace` | `htmlcsstoimage.api.assets.replace` | `destructive` | Replace an asset file using multipart form data at its existing path. A replacement may become publicly available when public access is requested. |
| `assets.update` | `htmlcsstoimage.api.assets.update` | `destructive` | Update the metadata for an uploaded asset. Use assets.replace to upload new bytes. |
| `assets.upload` | `htmlcsstoimage.api.assets.upload` | `destructive` | Supply file and asset_path. Optional fields are name and public_access_requested. Maximum file size is 50 MiB. |
| `assets.usage` | `htmlcsstoimage.api.assets.usage` | `read` | Read the organization’s asset storage usage in bytes and its current plan limit. |
| `feedback.submit` | `htmlcsstoimage.api.feedback.submit` | `destructive` | Send feedback to the HCTI team about HTML/CSS to Image, its API, or its MCP tools. Report bugs or unexpected rendering results, request features, describe confusing behavior or documentation, and suggest improvements. Include what you tried, what you expected, and what happened. Do not include API keys, credentials, or personal or confidential data. Authentication is optional; authenticated feedback is associated with your organization. Returns a confirmation message and feedback ID. |
| `images.create` | `htmlcsstoimage.api.images.create` | `destructive` | Create an image from HTML and CSS, a page URL or saved template values. The request consumes image credits, including extra credits for rendering delays and jumbo output. A worst-case jumbo render with delay uses up to 104 image credits. |
| `images.createBatch` | `htmlcsstoimage.api.images.createBatch` | `destructive` | Render up to 10 images with shared defaults and per-image options. With all delay and jumbo options enabled each image is bounded by 104 credits, for a maximum of 1,040 credits per request. |
| `images.createTemplateBatch` | `htmlcsstoimage.api.images.createTemplateBatch` | `destructive` | Render up to 10 saved-template images with shared defaults and per-image values. Including delay and jumbo options inherited from each template, the request is bounded by 1,040 credits. |
| `images.delete` | `htmlcsstoimage.api.images.delete` | `destructive` | Permanently delete an image and purge its CDN copies. |
| `images.deleteBatch` | `htmlcsstoimage.api.images.deleteBatch` | `destructive` | Permanently delete up to 25 images and purge their CDN copies. |
| `images.get` | `htmlcsstoimage.api.images.get` | `read` | Read the metadata of a previously created image. Use images.render or images.renderFormat with its image ID to retrieve bytes. |
| `images.list` | `htmlcsstoimage.api.images.list` | `read` | List account images by cursor and return their IDs and creation times. |
| `images.render` | `htmlcsstoimage.api.images.render` | `destructive` | Render and download an image as bytes. Rendering can publish a lazily generated asset and consumes credits when first rendered. A worst-case jumbo render with delay uses up to 104 image credits. |
| `images.renderFormat` | `htmlcsstoimage.api.images.renderFormat` | `destructive` | Render and download an image in the requested file format. Rendering can publish a lazily generated asset and consumes credits when first rendered. A worst-case jumbo render with delay uses up to 104 image credits. |
| `images.store` | `htmlcsstoimage.api.images.store` | `destructive` | Force a lazy image to render and store its bytes. This action can consume image credits. A worst-case jumbo render with delay uses up to 104 image credits. |
| `images.storeFormat` | `htmlcsstoimage.api.images.storeFormat` | `destructive` | Force a lazy image to render, transform to the requested format and store its bytes. This action can consume image credits. A worst-case jumbo render with delay uses up to 104 image credits. |
| `openGraph.create` | `htmlcsstoimage.api.openGraph.create` | `destructive` | Publish an Open Graph image configuration that can render images when its URL is requested. |
| `openGraph.delete` | `htmlcsstoimage.api.openGraph.delete` | `destructive` | Remove an Open Graph image configuration and its public rendering endpoint. |
| `openGraph.get` | `htmlcsstoimage.api.openGraph.get` | `read` | Read the settings and publication state of an Open Graph image configuration. |
| `openGraph.list` | `htmlcsstoimage.api.openGraph.list` | `read` | Returns configurations in descending creation order, including disabled configurations. Pass pagination.next_page_start as page_start to continue; null indicates the final page. |
| `openGraph.update` | `htmlcsstoimage.api.openGraph.update` | `destructive` | Replace an Open Graph image configuration, including its source, overrides and refresh timing. |
| `proxies.create` | `htmlcsstoimage.api.proxies.create` | `destructive` | Configure a public HTTP proxy for render requests. The connection configuration can carry credentials. |
| `proxies.delete` | `htmlcsstoimage.api.proxies.delete` | `destructive` | Remove a proxy from the organization. Renders that reference it may fail. |
| `proxies.get` | `htmlcsstoimage.api.proxies.get` | `read` | Read a proxy’s host, bypass rules and credential configuration status. |
| `proxies.list` | `htmlcsstoimage.api.proxies.list` | `read` | Returns a page of the organization's proxies in descending creation ID order, including disabled proxies and excluding deleted proxies. Pass pagination.next_page_start as page_start to continue; null indicates the final page. |
| `proxies.update` | `htmlcsstoimage.api.proxies.update` | `destructive` | Replaces the complete proxy configuration. Omitted optional settings are cleared or reset. Within authentication, an omitted password requires retain_password: true and an unchanged username. Omitted or null authentication removes credentials. |
| `recordings.create` | `htmlcsstoimage.api.recordings.create` | `destructive` | Start an asynchronous recording from HTML or a URL. A request can consume up to 38 image credits at the maximum target duration. |
| `recordings.createBatch` | `htmlcsstoimage.api.recordings.createBatch` | `destructive` | Start up to 10 asynchronous recordings with shared defaults and per-recording variations. Each can consume up to 38 image credits for a maximum of 380 credits per request. |
| `recordings.delete` | `htmlcsstoimage.api.recordings.delete` | `destructive` | Delete a recording. Existing copies at your storage destination remain. Deleting does not refund credits. |
| `recordings.deleteBatch` | `htmlcsstoimage.api.recordings.deleteBatch` | `destructive` | Permanently delete up to 25 recordings and purge their CDN copies. |
| `recordings.get` | `htmlcsstoimage.api.recordings.get` | `read` | Read one recording’s capture settings, status and usage metadata. Use recordings.renderFormat with the recording ID to retrieve bytes. |
| `recordings.list` | `htmlcsstoimage.api.recordings.list` | `read` | List recordings and their statuses using the page token returned by the preceding request. |
| `recordings.renderFormat` | `htmlcsstoimage.api.recordings.renderFormat` | `destructive` | Retrieve a recording using its original output.format (MP4, WebM or GIF). A deferred recording starts when the file is first requested and can spend credits. |
| `recordings.status` | `htmlcsstoimage.api.recordings.status` | `read` | Check the current state of a recording. A pending recording can return HTTP 202 with the same status object. |
| `recordings.store` | `htmlcsstoimage.api.recordings.store` | `destructive` | Store a recording at its configured destination. This starts a deferred recording and can spend recording credits. Poll recordings.status for completion. |
| `storage.create` | `htmlcsstoimage.api.storage.create` | `destructive` | Tests the connection before saving. Enabled destinations require a successful write test. Explicitly disabled destinations may be saved after a failed test; the response includes the test result. Secret access keys are never returned. |
| `storage.delete` | `htmlcsstoimage.api.storage.delete` | `destructive` | Remove a media storage destination. This can break renders that reference it. |
| `storage.get` | `htmlcsstoimage.api.storage.get` | `read` | Read a media storage destination and its provider settings. |
| `storage.getAwsExternalId` | `htmlcsstoimage.api.storage.getAwsExternalId` | `read` | Returns the current organization's external_id and HCTI writer_role_arn for configuring an AWS IAM role trust policy. Use external_id as sts:ExternalId and writer_role_arn as Principal.AWS. No storage destination ID is required. |
| `storage.list` | `htmlcsstoimage.api.storage.list` | `read` | Returns destinations in descending creation order, including disabled destinations. Pass pagination.next_page_start as page_start to continue; null indicates the final page. Secret access keys are never returned. |
| `storage.update` | `htmlcsstoimage.api.storage.update` | `destructive` | Replaces the configuration. Omitted optional settings are cleared or reset, except a secret explicitly retained using retain_secret_access_key: true with unchanged provider and access key ID. Changed connections and re-enabling trigger a write test; an enabled request is not saved if that test fails. Metadata-only changes do not require a test. After a plan downgrade, only disabling is accepted and other submitted changes are ignored. |
| `templates.create` | `htmlcsstoimage.api.templates.create` | `write` | Save reusable HTML and CSS with Handlebars variables for rendering images later. |
| `templates.createVersion` | `htmlcsstoimage.api.templates.createVersion` | `destructive` | Save a new version of an existing HTML and CSS template. |
| `templates.delete` | `htmlcsstoimage.api.templates.delete` | `destructive` | Permanently remove a template from the account. |
| `templates.list` | `htmlcsstoimage.api.templates.list` | `read` | List templates, optionally stopping at a version cutoff. |
| `templates.listVersions` | `htmlcsstoimage.api.templates.listVersions` | `read` | List versions for one template, with an optional version cutoff. |
| `usage.get` | `htmlcsstoimage.api.usage.get` | `read` | Returns usage information for the authenticated organization, including image totals by billing period. |
| `webhooks.create` | `htmlcsstoimage.api.webhooks.create` | `destructive` | Create a webhook and choose its events and destination. Reveal the per-webhook signing secret in the dashboard and save it as a tenant webhook signature. The plugin omits it from the response. |
| `webhooks.delete` | `htmlcsstoimage.api.webhooks.delete` | `destructive` | Deletes the webhook. Deliveries that have not been sent yet are not sent. Repeated deletion succeeds. |
| `webhooks.get` | `htmlcsstoimage.api.webhooks.get` | `read` | Get the event subscriptions, enabled state and delivery parameters of a webhook. |
| `webhooks.getEvent` | `htmlcsstoimage.api.webhooks.getEvent` | `read` | Returns one event's payload and each destination's delivery status and attempts. data is null, and payload_withheld is true, when the key can't read the event's resource, for example templates:read for template events. |
| `webhooks.list` | `htmlcsstoimage.api.webhooks.list` | `read` | Returns webhooks in descending creation order, including disabled webhooks. Pass pagination.next_page_start as page_start to continue; null indicates the final page. Secret parameter values and signing secrets are never returned. |
| `webhooks.sendTest` | `htmlcsstoimage.api.webhooks.sendTest` | `destructive` | Queues a webhook_test delivery to an enabled webhook, signed and with its parameters like any other delivery. Each webhook accepts one test every 30 seconds, including the test sent when it is created or its delivery settings change; sooner requests return 429. Disabled webhooks return 400. Returns the event ID; get the delivery's status from the webhook event endpoint. |
| `webhooks.update` | `htmlcsstoimage.api.webhooks.update` | `destructive` | Replaces the webhook's configuration. Omitted parameters are removed; resend secret values or keep them with retain_value: true. Changing the URL, parameters, or signing setting, or enabling the webhook, requires read access to every subscribed event. Disabling, renaming, or removing subscriptions only requires webhooks:create_update. Secrets cannot be kept when the URL changes. Changing the URL, parameters, or signing setting of an enabled webhook, or enabling it, queues a webhook_test delivery, identified by test_event_id in the response. Returns 409 when another request changed the webhook concurrently. |

## Auth

Auth: API key. Use the dashboard API ID and key as `apiId:apiKey` or the base64 encoding of that pair. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 24 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/htmlcsstoimage

## License

Apache-2.0
