import { AuthMissingError } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
// Metadata, store settings and paywall components can contain arbitrary JSON.
type Fields = Record<string, unknown>;
const object = (x: unknown): x is Fields =>
	x !== null && typeof x === 'object' && !Array.isArray(x);

function clean(id: Id, item: unknown) {
	if (!object(item)) return;
	if (id.startsWith('webhooks.')) {
		Reflect.deleteProperty(item, 'authorization_header');
		Reflect.deleteProperty(item, 'signing_secret');
		if (typeof item.url === 'string') {
			try {
				const target = new URL(item.url);
				if (target.password) {
					target.password = '***';
					item.url = target.href;
				}
			} catch {
				Reflect.deleteProperty(item, 'url');
			}
		}
	}
	if (id === 'apps.listPublicKeys') Reflect.deleteProperty(item, 'key');
	if (
		(id.startsWith('projects.') && id.endsWith('SecretApiKeys')) ||
		id === 'projects.getSecretApiKey'
	)
		Reflect.deleteProperty(item, 'key');
	if (id.startsWith('iam.') && id.includes('AuthenticationMethod')) {
		Reflect.deleteProperty(item, 'api_key');
		Reflect.deleteProperty(item, 'client_secret');
		Reflect.deleteProperty(item, 'app_secret');
	}
}
function scrub(id: Id, value: unknown) {
	if (!object(value)) return value;
	clean(id, value);
	if (Array.isArray(value.items))
		for (const item of value.items) clean(id, item);
	return value;
}
function retryAfter(r: Response) {
	const h = r.headers.get('retry-after');
	if (!h) return;
	const ms = /^\d+$/.test(h) ? Number(h) * 1000 : Date.parse(h) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}
async function content(id: Id, body: unknown) {
	if (!object(body)) return body;
	if (
		(id === 'assets.createFont' || id === 'assets.createMediaAsset') &&
		'file' in body
	) {
		const file = await resolveFileInput(body.file as FileInput, {
			maxBytes: (id === 'assets.createFont' ? 5 : 2) * 1024 * 1024,
		});
		return {
			filename: body.filename ?? file.filename,
			content_type: body.content_type ?? file.contentType,
			file_data_base64: Buffer.from(file.bytes).toString('base64'),
		};
	}
	if (id.startsWith('webhooks.') && typeof body.url === 'string') {
		let target: URL;
		try {
			target = new URL(body.url);
		} catch {
			throw new Error('Invalid RevenueCat body.url');
		}
		if (target.password === '***')
			throw new Error('Enter the actual password for body.url');
	}
	return body;
}

export async function send(
	key: string,
	id: Id,
	args: Fields,
): Promise<unknown> {
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('revenuecat', 'access_token');
	const { path, query, method, riskLevel } = routes[id];
	const url = new URL(
		'https://api.revenuecat.com/v2' +
			path.replace(/\{(\w+)\}/g, (_, n: string) =>
				encodeURIComponent(String(args[n])),
			),
	);
	for (const n of query) {
		const value = args[n];
		if (value == null) continue;
		if (Array.isArray(value) && n !== 'aggregate') {
			for (const val of value)
				if (val !== undefined) url.searchParams.append(n, String(val));
		} else url.searchParams.set(n, String(value));
	}
	const headers = new Headers({
		Authorization: 'Bearer ' + key,
		Accept: id === 'invoices.download' ? 'application/pdf' : 'application/json',
	});
	if (['POST', 'PATCH', 'PUT'].includes(method))
		headers.set('Content-Type', 'application/json');
	if (typeof args['Idempotency-Key'] === 'string')
		headers.set('Idempotency-Key', args['Idempotency-Key']);
	const body = JSON.stringify(await content(id, args.body));
	const warning =
		riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error('RevenueCat ' + id + ' connection failed.' + warning);
	}
	if (id === 'invoices.download' && response.status === 302) {
		const location = response.headers.get('location');
		if (!location || !/^https:\/\//i.test(location))
			throw new Error('Missing RevenueCat invoice location');
		const file = await resolveFileInput(
			{ url: location, filename: 'invoice.pdf' },
			{ maxBytes: 32 * 1024 * 1024 },
		);
		return toFileOutput(file.bytes, 'application/pdf', {
			filename: 'invoice.pdf',
		});
	}
	let data: unknown;
	try {
		const text = await response.text();
		if (text.trim()) data = JSON.parse(text);
	} catch {
		if (response.ok)
			throw new Error('Invalid RevenueCat ' + id + ' response.' + warning);
	}
	if (
		!response.ok ||
		(object(data) && data.object === 'error' && typeof data.type === 'string')
	) {
		const status = response.status;
		const code =
			object(data) &&
			typeof data.type === 'string' &&
			/^[A-Za-z0-9_.:-]{1,96}$/.test(data.type) &&
			!data.type.includes(key)
				? data.type
				: undefined;
		throw new ApiError(
			{ method, url: id },
			{
				status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: code ? { type: code } : {},
			},
			'RevenueCat ' +
				id +
				' failed (' +
				status +
				')' +
				(code ? ' ' + code : '') +
				(status >= 500 ? warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	}
	if (
		data === undefined &&
		[
			'customers.assignOffering',
			'customers.block',
			'customers.unblock',
		].includes(id)
	)
		return null;
	return scrub(id, data);
}
