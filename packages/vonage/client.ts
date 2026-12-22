// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.
import { FileInputSchema, resolveFileInput, toFileOutput } from 'corsair/http';

const serviceOrigins = {
	applications: 'https://api.nexmo.com',
	messages: 'https://api.nexmo.com/v1',
	voice: 'https://api.nexmo.com',
	verify: 'https://api.nexmo.com/v2/verify',
	insight: 'https://api.nexmo.com/ni',
	reports: 'https://api.nexmo.com',
	subaccounts: 'https://api.nexmo.com/accounts',
	video: 'https://video.api.vonage.com',
} as const;

import { createPrivateKey, randomUUID, sign } from 'node:crypto';

function bearer(id: string, pem: string) {
	try {
		const privateKey = createPrivateKey(pem);
		if (privateKey.asymmetricKeyType !== 'rsa') throw new Error();
		const now = Math.floor(Date.now() / 1000);
		const unsigned = [
			{ alg: 'RS256', typ: 'JWT' },
			{ application_id: id, iat: now, exp: now + 180, jti: randomUUID() },
		]
			.map((x) => Buffer.from(JSON.stringify(x)).toString('base64url'))
			.join('.');
		return (
			'Bearer ' +
			unsigned +
			'.' +
			sign('RSA-SHA256', Buffer.from(unsigned), privateKey).toString(
				'base64url',
			)
		);
	} catch {
		throw new Error('Invalid Vonage application key');
	}
}

import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

class ResponseTooLarge extends Error {
	constructor() {
		super(
			'Response too large. The maximum is 128 MiB. Check the outcome before retrying a write.',
		);
	}
}
async function readBytes(response: Response) {
	const max = 128 * 1024 * 1024;
	if (Number(response.headers.get('content-length')) > max) {
		await response.body?.cancel().catch(() => undefined);
		throw new ResponseTooLarge();
	}
	const reader = response.body?.getReader();
	if (!reader) return Buffer.alloc(0);
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.byteLength;
			if (size > max) {
				await reader.cancel();
				throw new ResponseTooLarge();
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}
async function read(response: Response) {
	return (await readBytes(response)).toString('utf8');
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	validateCallbacks(id, args);
	const fields = { ...args };
	const target = path.replace(/\{([\w-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid Vonage path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const { key, apiId, applicationId, privateKey } = JSON.parse(resolved) as {
		key: string;
		apiId: string;
		applicationId: string;
		privateKey: string;
	};
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new Error('Invalid credential characters');
	const headers = new Headers({ Accept: 'application/json' });
	if (!/^[a-zA-Z0-9_-]+$/.test(apiId)) throw new Error('Invalid Vonage API ID');
	if (
		route.scheme === 'jwt' &&
		(!applicationId || !privateKey || !/^[a-zA-Z0-9_-]+$/.test(applicationId))
	)
		throw new Error('Set the Vonage application ID and private key');
	const url = new URL(
		(route.service === 'primary'
			? 'https://rest.nexmo.com'
			: serviceOrigins[route.service]) +
			target.replace('~account~', apiId).replace('~app~', applicationId),
	);
	if (route.scheme === 'jwt')
		headers.set('Authorization', bearer(applicationId, privateKey));
	else
		headers.set(
			'Authorization',
			'Basic ' + Buffer.from(apiId + ':' + key).toString('base64'),
		);
	const data = fields.body;
	fields.body = undefined;
	const body =
		route.service === 'primary' || id === 'video.createSession'
			? method === 'POST'
				? new URLSearchParams(
						Object.entries(fields)
							.filter(([, v]) => v !== undefined)
							.map(([k, v]) => [k, String(v)] as [string, string]),
					).toString()
				: undefined
			: JSON.stringify(data);
	if (body !== undefined)
		headers.set(
			'Content-Type',
			route.service === 'primary' || id === 'video.createSession'
				? 'application/x-www-form-urlencoded'
				: 'application/json',
		);
	if (
		id !== 'video.createSession' &&
		(route.service !== 'primary' || method === 'GET')
	)
		for (const [k, v] of Object.entries(fields))
			if (v !== undefined)
				for (const item of Array.isArray(v) ? v : [v])
					url.searchParams.append(
						k,
						typeof item === 'object' ? JSON.stringify(item) : String(item),
					);
	const isDownload = new Set<string>([
		'voice.downloadRecording',
		'media.download',
		'reports.downloadReport',
	]).has(id);
	if (isDownload) headers.set('Accept', '*/*');
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: body,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Vonage connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		const code = await errorCode(response);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Vonage ' +
				id +
				' failed (' +
				response.status +
				')' +
				(code ? ' ' + code : '') +
				(route.riskLevel !== 'read' && response.status >= 500
					? '. Check the outcome before retrying.'
					: ''),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		if (isDownload) {
			const bytes = await readBytes(response);
			if (!bytes.length) return undefined;
			return toFileOutput(bytes, response.headers.get('content-type'), {
				filename: downloadName(id, args),
				text: false,
				maxBytes: 128 * 1024 * 1024,
			});
		}
		if (route.empty && (!response.body || response.status === 204)) return null;
		if (route.empty) {
			const data = await read(response);
			if (!data.trim()) return null;
			return project(id, JSON.parse(data));
		}
		const text = await read(response);
		if (id === 'video.downloadArchive') return mediaFile(JSON.parse(text)?.url);
		const value = JSON.parse(text);
		if (id === 'applications.create') return value;
		const code = fixedCode(
			value?.['error-code'] ??
				(route.service === 'insight' ? value?.status : undefined),
		);
		if (
			code &&
			code !== '0' &&
			code !== '200' &&
			!(route.service === 'insight' && ['43', '44', '45'].includes(code))
		)
			throw new VonageFailure('Vonage ' + id + ' failed (200) ' + code);
		const clean = project(id, value);
		if (
			id === 'subaccounts.createSubAccount' &&
			typeof value?.secret === 'string' &&
			clean &&
			typeof clean === 'object'
		)
			return { ...clean, secret: value.secret };
		return clean;
	} catch (error) {
		if (!(error instanceof SyntaxError)) throw error;
		return undefined;
	}
}
function fixedCode(value: unknown): string | undefined {
	return (typeof value === 'string' || typeof value === 'number') &&
		/^[a-zA-Z0-9_.:-]{1,96}$/.test(String(value))
		? String(value)
		: undefined;
}
function details(payload: unknown) {
	const obj =
		payload && typeof payload === 'object'
			? (payload as Record<string, unknown>)
			: {};
	const item = Array.isArray(obj.errors) ? obj.errors[0] : undefined;
	const error =
		obj.error && typeof obj.error === 'object'
			? (obj.error as Record<string, unknown>)
			: undefined;
	const code = fixedCode(
		obj.errorcode ??
			obj.code ??
			obj.errorCode ??
			obj['error-code'] ??
			item?.code ??
			error?.code ??
			(typeof obj.type === 'string' ? obj.type.split('#').at(-1) : undefined),
	);
	const type = fixedCode(item?.type);
	return [...new Set([code, type].filter(Boolean))].join(' ');
}
async function errorCode(response: Response) {
	try {
		return details(JSON.parse(await read(response)));
	} catch {
		return '';
	}
}

function downloadName(id: string, args: Record<string, unknown>) {
	switch (id) {
		case 'reports.downloadReport':
			return 'report.zip';
		case 'voice.downloadRecording':
			return 'recording.mp3';
		case 'recordings.download':
			return 'recording.' + String(args.format);
		case 'fax.download':
			return 'fax.pdf';
		default:
			return 'download';
	}
}
async function mediaFile(address: unknown) {
	if (typeof address !== 'string' || !address.startsWith('https://'))
		throw new Error('No recording is ready at a downloadable HTTPS address.');
	const media = await resolveFileInput(
		{ url: address },
		{ maxBytes: 128 * 1024 * 1024 },
	);
	return toFileOutput(media.bytes, media.contentType, {
		filename: 'archive.mp4',
		maxBytes: 128 * 1024 * 1024,
	});
}

class VonageFailure extends Error {}
function callback(value: unknown, writing: boolean) {
	if (typeof value !== 'string' || !/^https?:\/\//i.test(value)) return value;
	let u: URL;
	try {
		u = new URL(value);
	} catch {
		return value;
	}
	if (!u.password) return value;
	if (writing) {
		if (/^(?:\*|%2a){3}$/i.test(u.password))
			throw new Error('Enter the real password for the callback URL.');
		return value;
	}
	return value.replace(/^(https?:\/\/[^\/@]*?:)[^\/@]*@/i, '$1***@');
}

// Only provider-owned paths carry credentials. A star selects each item of a documented array.
const protectedFields: Readonly<Record<string, readonly string[]>> = {
	'applications.createUser': ['channels.sip.*.password'],
	'applications.getUser': ['channels.sip.*.password'],
	'applications.update': ['keys.private_key'],
	'applications.updateUser': ['channels.sip.*.password'],
	'conversations.createMember': [
		'channel.from.authorization',
		'channel.to.authorization',
	],
	'conversations.getCurrentUser': [
		'channel.from.authorization',
		'channel.to.authorization',
	],
	'conversations.getMember': [
		'channel.from.authorization',
		'channel.to.authorization',
	],
	'conversations.updateMember': [
		'channel.from.authorization',
		'channel.to.authorization',
	],
	'subaccounts.list': ['_embedded.subaccounts.*.secret'],
	'subaccounts.modifySubaccount': ['secret'],
	'subaccounts.retrieveSubaccount': ['secret'],
	'voice.listProviders': ['*.credentials'],
};
const callbackFields: Readonly<Record<string, readonly string[]>> = {
	'account.update': ['drCallBackUrl', 'moCallBackUrl'],
	'applications.create': [
		'capabilities.messages.webhooks.inbound_url.address',
		'capabilities.messages.webhooks.status_url.address',
		'capabilities.rtc.webhooks.event_url.address',
		'capabilities.verify.webhooks.status_url.address',
		'capabilities.voice.webhooks.answer_url.address',
		'capabilities.voice.webhooks.event_url.address',
		'capabilities.voice.webhooks.fallback_answer_url.address',
	],
	'applications.get': [
		'capabilities.messages.webhooks.inbound_url.address',
		'capabilities.messages.webhooks.status_url.address',
		'capabilities.rtc.webhooks.event_url.address',
		'capabilities.verify.webhooks.status_url.address',
		'capabilities.voice.webhooks.answer_url.address',
		'capabilities.voice.webhooks.event_url.address',
		'capabilities.voice.webhooks.fallback_answer_url.address',
	],
	'applications.list': [
		'_embedded.applications.*.capabilities.messages.webhooks.inbound_url.address',
		'_embedded.applications.*.capabilities.messages.webhooks.status_url.address',
		'_embedded.applications.*.capabilities.rtc.webhooks.event_url.address',
		'_embedded.applications.*.capabilities.verify.webhooks.status_url.address',
		'_embedded.applications.*.capabilities.voice.webhooks.answer_url.address',
		'_embedded.applications.*.capabilities.voice.webhooks.event_url.address',
		'_embedded.applications.*.capabilities.voice.webhooks.fallback_answer_url.address',
	],
	'applications.update': [
		'capabilities.messages.webhooks.inbound_url.address',
		'capabilities.messages.webhooks.status_url.address',
		'capabilities.rtc.webhooks.event_url.address',
		'capabilities.verify.webhooks.status_url.address',
		'capabilities.voice.webhooks.answer_url.address',
		'capabilities.voice.webhooks.event_url.address',
		'capabilities.voice.webhooks.fallback_answer_url.address',
	],
	'numbers.list': ['numbers.*.moHttpUrl'],
	'numbers.search': ['numbers.*.moHttpUrl'],
	'numbers.update': ['moHttpUrl'],
	'reports.abortJob': ['callback_url'],
	'reports.createJob': ['callback_url'],
	'reports.getJob': ['callback_url'],
	'video.getRender': ['callbackUrl'],
	'video.listRenders': ['items.*.callbackUrl'],
	'video.startRender': ['callbackUrl'],
};
function validateCallbacks(id: string, args: Record<string, unknown>) {
	const body = args.body ?? args;
	for (const field of callbackFields[id] ?? [])
		visit(body, field.split('.'), 'check');
}

// Payloads vary by endpoint. Traverse only the fields named by that endpoint's schema.
function visit(
	value: unknown,
	path: string[],
	action: 'hide' | 'mask' | 'check',
): void {
	if (!value || typeof value !== 'object') return;
	const [field, ...rest] = path;
	if (!field) return;
	if (field === '*') {
		if (Array.isArray(value))
			for (const item of value) visit(item, rest, action);
		return;
	}
	if (!Object.hasOwn(value, field)) return;
	const obj = value as Record<string, unknown>;
	if (rest.length) {
		visit(obj[field], rest, action);
		return;
	}
	if (action === 'hide') Reflect.deleteProperty(obj, field);
	else if (action === 'mask') obj[field] = callback(obj[field], false);
	else callback(obj[field], true);
}
function project(id: string, value: unknown) {
	for (const path of protectedFields[id] ?? [])
		visit(value, path.split('.'), 'hide');
	for (const path of callbackFields[id] ?? [])
		visit(value, path.split('.'), 'mask');
	return value;
}
