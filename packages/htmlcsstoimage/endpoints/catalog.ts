// Generated with endpoints/operation-types.ts from HtmlCssToImage's OpenAPI spec:
// one entry per operation in htmlcsstoimage-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { htmlcsstoimageSchemaEntry } from './openapi-schema';
import { createHtmlCssToImageOperation as op } from './operations';

export const htmlcsstoimageEndpointsNested = {
	apiKeys: {
		delete: op('apiKeys.delete'),
		get: op('apiKeys.get'),
		list: op('apiKeys.list'),
		update: op('apiKeys.update'),
	},
	assets: {
		delete: op('assets.delete'),
		get: op('assets.get'),
		list: op('assets.list'),
		replace: op('assets.replace'),
		update: op('assets.update'),
		upload: op('assets.upload'),
		usage: op('assets.usage'),
	},
	feedback: {
		submit: op('feedback.submit'),
	},
	images: {
		create: op('images.create'),
		createBatch: op('images.createBatch'),
		createTemplateBatch: op('images.createTemplateBatch'),
		delete: op('images.delete'),
		deleteBatch: op('images.deleteBatch'),
		get: op('images.get'),
		list: op('images.list'),
		render: op('images.render'),
		renderFormat: op('images.renderFormat'),
		store: op('images.store'),
		storeFormat: op('images.storeFormat'),
	},
	openGraph: {
		create: op('openGraph.create'),
		delete: op('openGraph.delete'),
		get: op('openGraph.get'),
		list: op('openGraph.list'),
		update: op('openGraph.update'),
	},
	proxies: {
		create: op('proxies.create'),
		delete: op('proxies.delete'),
		get: op('proxies.get'),
		list: op('proxies.list'),
		update: op('proxies.update'),
	},
	recordings: {
		create: op('recordings.create'),
		createBatch: op('recordings.createBatch'),
		delete: op('recordings.delete'),
		deleteBatch: op('recordings.deleteBatch'),
		get: op('recordings.get'),
		list: op('recordings.list'),
		renderFormat: op('recordings.renderFormat'),
		status: op('recordings.status'),
		store: op('recordings.store'),
	},
	storage: {
		create: op('storage.create'),
		delete: op('storage.delete'),
		get: op('storage.get'),
		getAwsExternalId: op('storage.getAwsExternalId'),
		list: op('storage.list'),
		update: op('storage.update'),
	},
	templates: {
		create: op('templates.create'),
		createVersion: op('templates.createVersion'),
		delete: op('templates.delete'),
		list: op('templates.list'),
		listVersions: op('templates.listVersions'),
	},
	usage: {
		get: op('usage.get'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		getEvent: op('webhooks.getEvent'),
		list: op('webhooks.list'),
		sendTest: op('webhooks.sendTest'),
		update: op('webhooks.update'),
	},
} as const;

export const htmlcsstoimageEndpointSchemas = {
	'apiKeys.delete': htmlcsstoimageSchemaEntry('apiKeys.delete'),
	'apiKeys.get': htmlcsstoimageSchemaEntry('apiKeys.get'),
	'apiKeys.list': htmlcsstoimageSchemaEntry('apiKeys.list'),
	'apiKeys.update': htmlcsstoimageSchemaEntry('apiKeys.update'),
	'assets.delete': htmlcsstoimageSchemaEntry('assets.delete'),
	'assets.get': htmlcsstoimageSchemaEntry('assets.get'),
	'assets.list': htmlcsstoimageSchemaEntry('assets.list'),
	'assets.replace': htmlcsstoimageSchemaEntry('assets.replace'),
	'assets.update': htmlcsstoimageSchemaEntry('assets.update'),
	'assets.upload': htmlcsstoimageSchemaEntry('assets.upload'),
	'assets.usage': htmlcsstoimageSchemaEntry('assets.usage'),
	'feedback.submit': htmlcsstoimageSchemaEntry('feedback.submit'),
	'images.create': htmlcsstoimageSchemaEntry('images.create'),
	'images.createBatch': htmlcsstoimageSchemaEntry('images.createBatch'),
	'images.createTemplateBatch': htmlcsstoimageSchemaEntry(
		'images.createTemplateBatch',
	),
	'images.delete': htmlcsstoimageSchemaEntry('images.delete'),
	'images.deleteBatch': htmlcsstoimageSchemaEntry('images.deleteBatch'),
	'images.get': htmlcsstoimageSchemaEntry('images.get'),
	'images.list': htmlcsstoimageSchemaEntry('images.list'),
	'images.render': htmlcsstoimageSchemaEntry('images.render'),
	'images.renderFormat': htmlcsstoimageSchemaEntry('images.renderFormat'),
	'images.store': htmlcsstoimageSchemaEntry('images.store'),
	'images.storeFormat': htmlcsstoimageSchemaEntry('images.storeFormat'),
	'openGraph.create': htmlcsstoimageSchemaEntry('openGraph.create'),
	'openGraph.delete': htmlcsstoimageSchemaEntry('openGraph.delete'),
	'openGraph.get': htmlcsstoimageSchemaEntry('openGraph.get'),
	'openGraph.list': htmlcsstoimageSchemaEntry('openGraph.list'),
	'openGraph.update': htmlcsstoimageSchemaEntry('openGraph.update'),
	'proxies.create': htmlcsstoimageSchemaEntry('proxies.create'),
	'proxies.delete': htmlcsstoimageSchemaEntry('proxies.delete'),
	'proxies.get': htmlcsstoimageSchemaEntry('proxies.get'),
	'proxies.list': htmlcsstoimageSchemaEntry('proxies.list'),
	'proxies.update': htmlcsstoimageSchemaEntry('proxies.update'),
	'recordings.create': htmlcsstoimageSchemaEntry('recordings.create'),
	'recordings.createBatch': htmlcsstoimageSchemaEntry('recordings.createBatch'),
	'recordings.delete': htmlcsstoimageSchemaEntry('recordings.delete'),
	'recordings.deleteBatch': htmlcsstoimageSchemaEntry('recordings.deleteBatch'),
	'recordings.get': htmlcsstoimageSchemaEntry('recordings.get'),
	'recordings.list': htmlcsstoimageSchemaEntry('recordings.list'),
	'recordings.renderFormat': htmlcsstoimageSchemaEntry(
		'recordings.renderFormat',
	),
	'recordings.status': htmlcsstoimageSchemaEntry('recordings.status'),
	'recordings.store': htmlcsstoimageSchemaEntry('recordings.store'),
	'storage.create': htmlcsstoimageSchemaEntry('storage.create'),
	'storage.delete': htmlcsstoimageSchemaEntry('storage.delete'),
	'storage.get': htmlcsstoimageSchemaEntry('storage.get'),
	'storage.getAwsExternalId': htmlcsstoimageSchemaEntry(
		'storage.getAwsExternalId',
	),
	'storage.list': htmlcsstoimageSchemaEntry('storage.list'),
	'storage.update': htmlcsstoimageSchemaEntry('storage.update'),
	'templates.create': htmlcsstoimageSchemaEntry('templates.create'),
	'templates.createVersion': htmlcsstoimageSchemaEntry(
		'templates.createVersion',
	),
	'templates.delete': htmlcsstoimageSchemaEntry('templates.delete'),
	'templates.list': htmlcsstoimageSchemaEntry('templates.list'),
	'templates.listVersions': htmlcsstoimageSchemaEntry('templates.listVersions'),
	'usage.get': htmlcsstoimageSchemaEntry('usage.get'),
	'webhooks.create': htmlcsstoimageSchemaEntry('webhooks.create'),
	'webhooks.delete': htmlcsstoimageSchemaEntry('webhooks.delete'),
	'webhooks.get': htmlcsstoimageSchemaEntry('webhooks.get'),
	'webhooks.getEvent': htmlcsstoimageSchemaEntry('webhooks.getEvent'),
	'webhooks.list': htmlcsstoimageSchemaEntry('webhooks.list'),
	'webhooks.sendTest': htmlcsstoimageSchemaEntry('webhooks.sendTest'),
	'webhooks.update': htmlcsstoimageSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof htmlcsstoimageEndpointsNested>;

export const htmlcsstoimageEndpointMeta = {
	'apiKeys.delete': {
		riskLevel: 'destructive',
		description:
			"Disables the API key; it is not permanently deleted. The caller must be able to grant all of the key's existing permissions. The key remains retrievable and appears in list results with include_disabled=true. It can be re-enabled through update, subject to permission checks. Deleting an already disabled key succeeds when authorized. Use id, not api_id.",
	},
	'apiKeys.get': {
		riskLevel: 'read',
		description:
			"Returns the key's metadata and permissions, including for disabled keys. Does not return the secret. Use id, not api_id.",
	},
	'apiKeys.list': {
		riskLevel: 'read',
		description:
			'Returns keys in descending creation order. Disabled keys are excluded unless include_disabled=true. with_permission filters use all-of matching. Follow pagination.next_page_start until null. Secrets are never returned.',
	},
	'apiKeys.update': {
		riskLevel: 'destructive',
		description:
			"Replaces the key's name, description, disabled state, and permissions. The caller must be able to grant both the existing and requested permissions. This also applies when disabling or re-enabling a key. Does not rotate or return the secret. Use id, not api_id.",
	},
	'assets.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently remove an asset and its published link from the organization library.',
	},
	'assets.get': {
		riskLevel: 'read',
		description:
			'Read an asset’s type, path, publication state and latest content version.',
	},
	'assets.list': {
		riskLevel: 'read',
		description:
			'List uploaded assets using path, media type and publication filters. Pass the returned page start token to continue.',
	},
	'assets.replace': {
		riskLevel: 'destructive',
		description:
			'Replace an asset file using multipart form data at its existing path. A replacement may become publicly available when public access is requested.',
	},
	'assets.update': {
		riskLevel: 'destructive',
		description:
			'Update the metadata for an uploaded asset. Use assets.replace to upload new bytes.',
	},
	'assets.upload': {
		riskLevel: 'destructive',
		description:
			'Supply file and asset_path. Optional fields are name and public_access_requested. Maximum file size is 50 MiB.',
	},
	'assets.usage': {
		riskLevel: 'read',
		description:
			'Read the organization’s asset storage usage in bytes and its current plan limit.',
	},
	'feedback.submit': {
		riskLevel: 'destructive',
		description:
			'Send feedback to the HCTI team about HTML/CSS to Image, its API, or its MCP tools. Report bugs or unexpected rendering results, request features, describe confusing behavior or documentation, and suggest improvements. Include what you tried, what you expected, and what happened. Do not include API keys, credentials, or personal or confidential data. Authentication is optional; authenticated feedback is associated with your organization. Returns a confirmation message and feedback ID.',
	},
	'images.create': {
		riskLevel: 'destructive',
		description:
			'Create an image from HTML and CSS, a page URL or saved template values. The request consumes image credits, including extra credits for rendering delays and jumbo output. A worst-case jumbo render with delay uses up to 104 image credits.',
	},
	'images.createBatch': {
		riskLevel: 'destructive',
		description:
			'Render up to 10 images with shared defaults and per-image options. With all delay and jumbo options enabled each image is bounded by 104 credits, for a maximum of 1,040 credits per request.',
	},
	'images.createTemplateBatch': {
		riskLevel: 'destructive',
		description:
			'Render up to 10 saved-template images with shared defaults and per-image values. Including delay and jumbo options inherited from each template, the request is bounded by 1,040 credits.',
	},
	'images.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete an image and purge its CDN copies.',
	},
	'images.deleteBatch': {
		riskLevel: 'destructive',
		description:
			'Permanently delete up to 25 images and purge their CDN copies.',
	},
	'images.get': {
		riskLevel: 'read',
		description:
			'Read the metadata of a previously created image. Use images.render or images.renderFormat with its image ID to retrieve bytes.',
	},
	'images.list': {
		riskLevel: 'read',
		description:
			'List account images by cursor and return their IDs and creation times.',
	},
	'images.render': {
		riskLevel: 'destructive',
		description:
			'Render and download an image as bytes. Rendering can publish a lazily generated asset and consumes credits when first rendered. A worst-case jumbo render with delay uses up to 104 image credits.',
	},
	'images.renderFormat': {
		riskLevel: 'destructive',
		description:
			'Render and download an image in the requested file format. Rendering can publish a lazily generated asset and consumes credits when first rendered. A worst-case jumbo render with delay uses up to 104 image credits.',
	},
	'images.store': {
		riskLevel: 'destructive',
		description:
			'Force a lazy image to render and store its bytes. This action can consume image credits. A worst-case jumbo render with delay uses up to 104 image credits.',
	},
	'images.storeFormat': {
		riskLevel: 'destructive',
		description:
			'Force a lazy image to render, transform to the requested format and store its bytes. This action can consume image credits. A worst-case jumbo render with delay uses up to 104 image credits.',
	},
	'openGraph.create': {
		riskLevel: 'destructive',
		description:
			'Publish an Open Graph image configuration that can render images when its URL is requested.',
	},
	'openGraph.delete': {
		riskLevel: 'destructive',
		description:
			'Remove an Open Graph image configuration and its public rendering endpoint.',
	},
	'openGraph.get': {
		riskLevel: 'read',
		description:
			'Read the settings and publication state of an Open Graph image configuration.',
	},
	'openGraph.list': {
		riskLevel: 'read',
		description:
			'Returns configurations in descending creation order, including disabled configurations. Pass pagination.next_page_start as page_start to continue; null indicates the final page.',
	},
	'openGraph.update': {
		riskLevel: 'destructive',
		description:
			'Replace an Open Graph image configuration, including its source, overrides and refresh timing.',
	},
	'proxies.create': {
		riskLevel: 'destructive',
		description:
			'Configure a public HTTP proxy for render requests. The connection configuration can carry credentials.',
	},
	'proxies.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a proxy from the organization. Renders that reference it may fail.',
	},
	'proxies.get': {
		riskLevel: 'read',
		description:
			'Read a proxy’s host, bypass rules and credential configuration status.',
	},
	'proxies.list': {
		riskLevel: 'read',
		description:
			"Returns a page of the organization's proxies in descending creation ID order, including disabled proxies and excluding deleted proxies. Pass pagination.next_page_start as page_start to continue; null indicates the final page.",
	},
	'proxies.update': {
		riskLevel: 'destructive',
		description:
			'Replaces the complete proxy configuration. Omitted optional settings are cleared or reset. Within authentication, an omitted password requires retain_password: true and an unchanged username. Omitted or null authentication removes credentials.',
	},
	'recordings.create': {
		riskLevel: 'destructive',
		description:
			'Start an asynchronous recording from HTML or a URL. A request can consume up to 38 image credits at the maximum target duration.',
	},
	'recordings.createBatch': {
		riskLevel: 'destructive',
		description:
			'Start up to 10 asynchronous recordings with shared defaults and per-recording variations. Each can consume up to 38 image credits for a maximum of 380 credits per request.',
	},
	'recordings.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a recording. Existing copies at your storage destination remain. Deleting does not refund credits.',
	},
	'recordings.deleteBatch': {
		riskLevel: 'destructive',
		description:
			'Permanently delete up to 25 recordings and purge their CDN copies.',
	},
	'recordings.get': {
		riskLevel: 'read',
		description:
			'Read one recording’s capture settings, status and usage metadata. Use recordings.renderFormat with the recording ID to retrieve bytes.',
	},
	'recordings.list': {
		riskLevel: 'read',
		description:
			'List recordings and their statuses using the page token returned by the preceding request.',
	},
	'recordings.renderFormat': {
		riskLevel: 'destructive',
		description:
			'Retrieve a recording using its original output.format (MP4, WebM or GIF). A deferred recording starts when the file is first requested and can spend credits.',
	},
	'recordings.store': {
		riskLevel: 'destructive',
		description:
			'Store a recording at its configured destination. This starts a deferred recording and can spend recording credits. Poll recordings.status for completion.',
	},
	'recordings.status': {
		riskLevel: 'read',
		description:
			'Check the current state of a recording. A pending recording can return HTTP 202 with the same status object.',
	},
	'storage.create': {
		riskLevel: 'destructive',
		description:
			'Tests the connection before saving. Enabled destinations require a successful write test. Explicitly disabled destinations may be saved after a failed test; the response includes the test result. Secret access keys are never returned.',
	},
	'storage.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a media storage destination. This can break renders that reference it.',
	},
	'storage.get': {
		riskLevel: 'read',
		description: 'Read a media storage destination and its provider settings.',
	},
	'storage.getAwsExternalId': {
		riskLevel: 'read',
		description:
			"Returns the current organization's external_id and HCTI writer_role_arn for configuring an AWS IAM role trust policy. Use external_id as sts:ExternalId and writer_role_arn as Principal.AWS. No storage destination ID is required.",
	},
	'storage.list': {
		riskLevel: 'read',
		description:
			'Returns destinations in descending creation order, including disabled destinations. Pass pagination.next_page_start as page_start to continue; null indicates the final page. Secret access keys are never returned.',
	},
	'storage.update': {
		riskLevel: 'destructive',
		description:
			'Replaces the configuration. Omitted optional settings are cleared or reset, except a secret explicitly retained using retain_secret_access_key: true with unchanged provider and access key ID. Changed connections and re-enabling trigger a write test; an enabled request is not saved if that test fails. Metadata-only changes do not require a test. After a plan downgrade, only disabling is accepted and other submitted changes are ignored.',
	},
	'templates.create': {
		riskLevel: 'write',
		description:
			'Save reusable HTML and CSS with Handlebars variables for rendering images later.',
	},
	'templates.createVersion': {
		riskLevel: 'destructive',
		description: 'Save a new version of an existing HTML and CSS template.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		description: 'Permanently remove a template from the account.',
	},
	'templates.list': {
		riskLevel: 'read',
		description: 'List templates, optionally stopping at a version cutoff.',
	},
	'templates.listVersions': {
		riskLevel: 'read',
		description:
			'List versions for one template, with an optional version cutoff.',
	},
	'usage.get': {
		riskLevel: 'read',
		description:
			'Returns usage information for the authenticated organization, including image totals by billing period.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a webhook and choose its events and destination. Reveal the per-webhook signing secret in the dashboard and save it as a tenant webhook signature. The plugin omits it from the response.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the webhook. Deliveries that have not been sent yet are not sent. Repeated deletion succeeds.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Get the event subscriptions, enabled state and delivery parameters of a webhook.',
	},
	'webhooks.getEvent': {
		riskLevel: 'read',
		description:
			"Returns one event's payload and each destination's delivery status and attempts. data is null, and payload_withheld is true, when the key can't read the event's resource, for example templates:read for template events.",
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Returns webhooks in descending creation order, including disabled webhooks. Pass pagination.next_page_start as page_start to continue; null indicates the final page. Secret parameter values and signing secrets are never returned.',
	},
	'webhooks.sendTest': {
		riskLevel: 'destructive',
		description:
			"Queues a webhook_test delivery to an enabled webhook, signed and with its parameters like any other delivery. Each webhook accepts one test every 30 seconds, including the test sent when it is created or its delivery settings change; sooner requests return 429. Disabled webhooks return 400. Returns the event ID; get the delivery's status from the webhook event endpoint.",
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			"Replaces the webhook's configuration. Omitted parameters are removed; resend secret values or keep them with retain_value: true. Changing the URL, parameters, or signing setting, or enabling the webhook, requires read access to every subscribed event. Disabling, renaming, or removing subscriptions only requires webhooks:create_update. Secrets cannot be kept when the URL changes. Changing the URL, parameters, or signing setting of an enabled webhook, or enabling it, queues a webhook_test delivery, identified by test_event_id in the response. Returns 409 when another request changed the webhook concurrently.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof htmlcsstoimageEndpointsNested
>;
