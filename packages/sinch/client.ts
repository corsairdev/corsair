// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.

import { createHash } from 'node:crypto';
import { FileInputSchema, resolveFileInput, toFileOutput } from 'corsair/http';

type Grant = { value: string; expires: number };
const tokens = new Map<string, Grant>();
const pending = new Map<string, Promise<Grant>>();
async function exchange(basic: string): Promise<Grant> {
	const response = await fetch('https://auth.sinch.com/oauth2/token', {
		method: 'POST',
		headers: {
			Authorization: basic,
			'Content-Type': 'application/x-www-form-urlencoded',
		},
		redirect: 'manual',
		credentials: 'omit',
		body: 'grant_type=client_credentials',
		signal: AbortSignal.timeout(15000),
	});
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		throw new ApiError(
			{ method: 'POST', url: 'oauth' },
			{
				status: response.status,
				ok: false,
				statusText: 'Grant failed',
				url: 'oauth',
				body: undefined,
			},
			'Sinch authorization failed',
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		const result = JSON.parse(await read(response));
		if (
			typeof result.access_token !== 'string' ||
			!result.access_token ||
			/[^\x21-\x7e]/.test(result.access_token)
		)
			throw new Error();
		return {
			value: result.access_token,
			expires: Date.now() + Math.max(0, Number(result.expires_in) - 60) * 1000,
		};
	} catch {
		throw new Error('Invalid Sinch authorization response');
	}
}
async function acquire(account: string, basic: string) {
	const saved = tokens.get(account);
	if (saved && saved.expires > Date.now()) return saved;
	const active = pending.get(account);
	if (active) return active;
	const job = exchange(basic)
		.then((token) => {
			if (tokens.size >= 128) tokens.delete(tokens.keys().next().value!);
			tokens.set(account, token);
			return token;
		})
		.finally(() => pending.delete(account));
	pending.set(account, job);
	return job;
}
async function authorized(url: string, init: RequestInit, basic?: string) {
	if (!basic) return fetch(url, init);
	const account = createHash('sha256').update(basic).digest('hex');
	for (let attempt = 0; attempt < 2; attempt++) {
		const token = await acquire(account, basic);
		const headers = new Headers(init.headers);
		headers.set('Authorization', 'Bearer ' + token.value);
		const response = await fetch(url, { ...init, headers });
		if (response.status !== 401) return response;
		if (tokens.get(account) === token) tokens.delete(account);
		if (attempt === 1) return response;
		await response.body?.cancel().catch(() => undefined);
	}
	throw new Error('Sinch authorization failed');
}

const serviceOrigins = {
	configuration: 'https://callingapi.sinch.com',
	sms: 'https://us.sms.api.sinch.com',
	numbers: 'https://numbers.api.sinch.com',
	fax: 'https://fax.api.sinch.com',
	voice: 'https://calling.api.sinch.com',
	verification: 'https://verification.api.sinch.com',
} as const;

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
			throw new Error('Invalid Sinch path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const {
		projectAuth,
		key,
		clientId,
		projectId,
		region,
		planId,
		smsToken,
		applicationId,
		applicationSecret,
		smsRegion,
	} = JSON.parse(resolved) as {
		projectAuth?: string;
		key: string;
		clientId: string;
		projectId: string;
		region: string;
		planId: string;
		smsToken: string;
		applicationId: string;
		applicationSecret: string;
		smsRegion: string;
	};
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new Error('Invalid credential characters');
	const headers = new Headers({ Accept: 'application/json' });
	const regionName = region
		.toLowerCase()
		.replace(/^https?:\/\//, '')
		.split('/')[0]
		?.replace(/\.conversation\.api\.sinch\.com$/, '');
	const dashboard = projectId.includes('://') ? new URL(projectId) : undefined;
	const project = dashboard
		? (dashboard.pathname.match(/\/projects?\/([a-z0-9_-]+)/i)?.[1] ??
			dashboard.searchParams.get('projectId'))
		: projectId;
	if (
		!regionName ||
		!['us', 'eu', 'br'].includes(regionName) ||
		!project ||
		!/^[a-zA-Z0-9_-]+$/.test(project)
	)
		throw new Error('Invalid Sinch project or region');
	if (route.scheme === 'application' && (!applicationId || !applicationSecret))
		throw new Error('Set the application credentials');
	if (
		route.scheme === 'sms' &&
		(/[^\x21-\x7e]/.test(smsToken) ||
			!planId ||
			!smsToken ||
			!/^[-A-Za-z0-9_]+$/.test(planId))
	)
		throw new Error('Set the SMS service plan and bearer token');
	const smsZone = (smsRegion || regionName).toLowerCase();
	if (
		route.service === 'sms' &&
		!['us', 'eu', 'au', 'br', 'ca'].includes(smsZone)
	)
		throw new Error('Invalid Sinch SMS region');
	const url = new URL(
		(route.service === 'sms'
			? 'https://' + smsZone + '.sms.api.sinch.com'
			: route.service === 'primary'
				? 'https://' +
					regionName +
					'.conversation.api.sinch.com/v1/projects/' +
					project
				: serviceOrigins[route.service]) +
			target.replace('~project~', project).replace('~plan~', planId),
	);
	if (route.scheme === 'sms')
		headers.set('Authorization', 'Bearer ' + smsToken);
	else if (route.scheme === 'application')
		headers.set(
			'Authorization',
			'Basic ' +
				Buffer.from(applicationId + ':' + applicationSecret).toString('base64'),
		);
	else
		headers.set(
			'Authorization',
			'Basic ' + Buffer.from(clientId + ':' + key).toString('base64'),
		);
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		if (
			(k === 'update_mask' ||
				(route.service === 'sms' &&
					['from', 'to', 'status', 'code'].includes(k))) &&
			Array.isArray(value)
		) {
			url.searchParams.set(k, value.join(','));
			continue;
		}
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(
				k,
				typeof item === 'object' ? JSON.stringify(item) : String(item),
			);
	}
	if (id === 'fax.list' && args.format === 'csv')
		headers.set('Accept', 'text/csv');
	const isDownload = new Set<string>(['fax.download']).has(id);
	if (isDownload) headers.set('Accept', '*/*');
	let response: Response;
	try {
		response = await authorized(
			url.toString(),
			{
				method,
				headers,
				body: body === undefined ? undefined : JSON.stringify(body),
				redirect: 'manual',
				credentials: 'omit',
				signal: AbortSignal.timeout(60000),
			},
			projectAuth !== 'basic' && route.scheme === 'basic'
				? (headers.get('Authorization') ?? undefined)
				: undefined,
		);
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Sinch connection failed.' +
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
			'Sinch ' +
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
			if (
				data.trim() === 'Successful response' &&
				[
					'voice.manageCallWithCallLeg',
					'voice.manageConferenceParticipant',
					'voice.kickConferenceParticipant',
				].includes(id)
			)
				return data.trim();
			return projectResponse(id, JSON.parse(data));
		}
		const text = await read(response);
		const mime = response.headers.get('content-type');
		if (
			id === 'fax.list' &&
			args.format === 'csv' &&
			mime?.startsWith('text/csv')
		)
			return toFileOutput(Buffer.from(text), mime, {
				filename: 'faxes.csv',
				maxBytes: 128 * 1024 * 1024,
			});
		return projectResponse(id, JSON.parse(text));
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
			obj.type,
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
	'apps.get': [
		'callback_settings.secret_for_overridden_callback_urls',
		'channel_credentials',
	],
	'apps.list': [
		'apps.*.callback_settings.secret_for_overridden_callback_urls',
		'apps.*.channel_credentials',
	],
	'numbers.getCallbackConfiguration': ['hmacSecret'],
	'numbers.updateCallbackConfiguration': ['hmacSecret'],
	'verification.startVerification': ['flashCall', 'flashcall'],
	'webhooks.create': ['client_credentials', 'secret'],
	'webhooks.get': ['client_credentials', 'secret'],
	'webhooks.list': ['webhooks.*.client_credentials', 'webhooks.*.secret'],
	'webhooks.update': ['client_credentials', 'secret'],
};
const callbackFields: Readonly<Record<string, readonly string[]>> = {
	'fax.createService': ['incomingWebhookUrl', 'outgoingWebhookUrl'],
	'fax.get': ['callbackUrl'],
	'fax.getService': ['incomingWebhookUrl', 'outgoingWebhookUrl'],
	'fax.list': ['faxes.*.callbackUrl'],
	'fax.listServices': ['services.*.incomingWebhookUrl'],
	'fax.send': ['callbackUrl'],
	'fax.updateService': ['incomingWebhookUrl', 'outgoingWebhookUrl'],
	'numbers.getActiveNumber': ['callbackUrl'],
	'numbers.listActiveNumbers': ['activeNumbers.*.callbackUrl'],
	'numbers.releaseNumber': ['callbackUrl'],
	'numbers.updateActiveNumber': ['callbackUrl'],
	'sms.cancelBatchMessage': ['callback_url'],
	'sms.getBatchMessage': ['callback_url'],
	'sms.listBatches': ['batches.*.callback_url'],
	'sms.replaceBatch': ['callback_url'],
	'sms.send': ['callback_url'],
	'sms.updateBatchMessage': ['callback_url'],
	'webhooks.create': ['target'],
	'webhooks.get': ['target'],
	'webhooks.list': ['webhooks.*.target'],
	'webhooks.update': ['target'],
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
function projectResponse(id: string, value: unknown) {
	for (const path of protectedFields[id] ?? [])
		visit(value, path.split('.'), 'hide');
	for (const path of callbackFields[id] ?? [])
		visit(value, path.split('.'), 'mask');
	return value;
}
