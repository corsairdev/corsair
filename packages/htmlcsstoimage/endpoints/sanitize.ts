import type { HtmlCssToImageOperationId } from './operation-types';

const secrets = new Set([
	'authorization',
	'headers',
	'password',
	'secret_access_key',
	'access_key_id',
	'api_key',
	'signing_secret',
	'private_url',
	'signed_url',
	'download_url',
]);
const mediaReads = new Set<HtmlCssToImageOperationId>([
	'images.get',
	'images.list',
	'recordings.get',
	'recordings.list',
	'recordings.status',
]);

/** Strip credentials and delivery addresses before a response reaches hooks or callers. */
export function sanitizeHtmlCssToImageResponse(
	id: HtmlCssToImageOperationId,
	value: unknown,
): unknown {
	const hideMedia = mediaReads.has(id);
	const hideWebhookDestination =
		id === 'webhooks.get' ||
		id === 'webhooks.list' ||
		id === 'webhooks.getEvent';
	const hideProxyDestination = id === 'proxies.get' || id === 'proxies.list';
	return scrub(value);

	function scrub(input: unknown): unknown {
		if (Array.isArray(input)) return input.map(scrub);
		if (!input || typeof input !== 'object') return input;
		return Object.fromEntries(
			Object.entries(input).flatMap(([key, child]) => {
				const name = key
					.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`)
					.toLowerCase();
				if (secrets.has(name)) return [];
				if (
					(hideMedia || hideProxyDestination || hideWebhookDestination) &&
					name === 'url'
				)
					return [];
				if (
					hideMedia &&
					(name === 'recording_url' ||
						name === 'status_url' ||
						name === 'media_url')
				)
					return [];
				// Webhook history retains custom request parameters and destination URLs.
				if (
					hideWebhookDestination &&
					(name === 'parameters' || name.endsWith('_url'))
				)
					return [];
				return [[key, scrub(child)]];
			}),
		);
	}
}
