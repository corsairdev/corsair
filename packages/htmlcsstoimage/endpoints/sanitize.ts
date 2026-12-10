import type { HtmlCssToImageOperationId } from './operation-types';

const secrets = new Set([
	'authorization',
	'headers',
	'password',
	'secret_access_key',
	'api_key',
	'signing_secret',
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
const mediaLinks = new Set(['url', 'recording_url', 'status_url', 'media_url']);

function scrub(
	input: unknown,
	remove: (name: string, path: string[], child: unknown) => boolean,
	path: string[] = [],
): unknown {
	if (Array.isArray(input))
		return input.map((item) => scrub(item, remove, path));
	if (!input || typeof input !== 'object') return input;
	return Object.fromEntries(
		Object.entries(input).flatMap(([key, child]) => {
			const name = key
				.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`)
				.toLowerCase();
			if (secrets.has(name) || remove(name, path, child)) return [];
			if (
				name === 'value' &&
				path.at(-1) === 'parameters' &&
				'secret' in input &&
				input.secret === true
			) {
				return [[key, null]];
			}
			return [[key, scrub(child, remove, [...path, name])]];
		}),
	);
}

/** Event updates encode secret changes as dotted property names. */
export function sanitizeEventPayload(value: unknown): unknown {
	return scrub(
		value,
		(name, path) =>
			path.at(-1) === 'changes' &&
			(name.startsWith('headers.') || secrets.has(name.split('.', 1)[0] ?? '')),
	);
}

/** Remove credentials and media links from their documented response positions. */
export function sanitizeHtmlCssToImageResponse(
	id: HtmlCssToImageOperationId,
	value: unknown,
): unknown {
	if (id === 'webhooks.getEvent') {
		return sanitizeEventPayload(value);
	}
	const hideWebhookUrl =
		id.startsWith('webhooks.') && id !== 'webhooks.sendTest';
	return scrub(value, (name, path, child) => {
		if (mediaReads.has(id) && mediaLinks.has(name)) {
			if (path.length === 1 && ['images', 'recordings'].includes(path[0] ?? ''))
				return true;
			// A recording detail uses url for the source webpage, and recording_url for the output.
			if (path.length === 0 && name !== 'url') return true;
			if (
				path.length === 0 &&
				name === 'url' &&
				id === 'images.get' &&
				typeof child === 'string'
			) {
				return /^https:\/\/hcti[.]io\/v1\/image\//i.test(child);
			}
		}
		return hideWebhookUrl && name === 'url';
	});
}
