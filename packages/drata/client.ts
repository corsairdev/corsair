import { createHash } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import {
	ApiError,
	FileInputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import { routes } from './endpoints/routes';

const cache = new Map<string, { token: string; expires: number }>();
async function issue(region: string, body: Record<string, string>) {
	const id = createHash('sha256').update(JSON.stringify(body)).digest('hex');
	const entry = cache.get(id);
	if (entry && entry.expires > Date.now()) return entry.token;
	const response = await fetch(
		'https://drata-prod.' +
			(region === 'apac' ? 'au' : region) +
			'.auth0.com/oauth/token',
		{
			method: 'POST',
			body: JSON.stringify(body),
			headers: { 'Content-Type': 'application/json' },
			redirect: 'manual',
			signal: AbortSignal.timeout(20000),
		},
	).catch(() => {
		throw new Error('Drata authorization failed');
	});
	if (!response.ok)
		throw new ApiError(
			{ method: 'POST', url: 'oauth' },
			{
				status: response.status,
				ok: false,
				statusText: 'Authorization failed',
				url: 'oauth',
				body: undefined,
			},
			'Drata authorization failed',
			{ retryAfter: retryAfter(response) },
		);
	const data = z
		.object({
			access_token: z.string(),
			expires_in: z.number().optional().default(0),
		})
		.safeParse(await response.json().catch(() => null)).data;
	if (
		typeof data?.access_token !== 'string' ||
		!/^[!-~]+$/.test(data.access_token)
	)
		throw new Error('Invalid Drata token response');
	const token: string = data.access_token;
	if (cache.size >= 100) cache.clear();
	if (data.expires_in > 60)
		cache.set(id, {
			token,
			expires: Date.now() + (data.expires_in - 60) * 1000,
		});
	return token;
}
const jsonCapable = new Set<string>([
	'controls.create',
	'deviceDocuments.uploadDocumentForDevice',
	'evidenceLibrary.create',
	'evidenceLibrary.update',
	'policies.create',
	'policies.createVersion',
	'policies.replacePolicyVersionFile',
	'userDocuments.upload',
]);

// Values from the wire are untrusted until the response or event schema validates them.
async function filePart(input: unknown) {
	const file =
		input && typeof input === 'object' && 'contentBase64' in input
			? {
					base64: input.contentBase64,
					filename: 'fileName' in input ? input.fileName : undefined,
					contentType: 'contentType' in input ? input.contentType : undefined,
				}
			: input;
	return resolveFileInput(FileInputSchema.parse(file), {
		maxBytes: 80_000_000,
	});
}

const multipart = new Set<string>([
	'agentReviews.uploadDocuments',
	'controls.create',
	'deviceDocuments.uploadDocumentForDevice',
	'evidenceLibrary.create',
	'evidenceLibrary.update',
	'evidence.uploadArtifactFile',
	'policies.create',
	'policies.createVersion',
	'policies.replacePolicyVersionFile',
	'riskDocuments.upload',
	'userDocuments.upload',
	'vendorDocuments.upload',
	'vendorSecurityReviews.sendSecurityQuestionnaire',
	'vendorSecurityReviews.sendSecurityQuestionnaireForSecurityReview',
]);
const binaryDownloads = new Set<string>([]);
const binaryUploads = new Set<string>([]);
async function encodePayload(id: string, body: unknown, headers: Headers) {
	if (body === undefined) return;
	if (binaryUploads.has(id)) {
		const file = await filePart(body);
		headers.set('Content-Type', file.contentType);

		return Buffer.from(file.bytes);
	}
	if (!multipart.has(id)) return JSON.stringify(body);

	const inputFields = body as Record<string, unknown>;
	if (
		jsonCapable.has(id) &&
		!inputFields.file &&
		!inputFields.externalEvidence &&
		!inputFields.files
	)
		return JSON.stringify(body);
	headers.delete('Content-Type');
	const form = new FormData();
	for (const [key, input] of Object.entries(body as Record<string, unknown>)) {
		if (input == null) continue;
		if (key === 'customFields') {
			form.append(key, JSON.stringify(input));
			continue;
		}
		for (const value of Array.isArray(input) ? input : [input]) {
			if (value == null) continue;
			if (['file', 'files', 'externalEvidence', 'favicon'].includes(key)) {
				const file = await filePart(value);
				form.append(key, file.file, file.filename);
			} else
				form.append(
					key,
					typeof value === 'object' ? JSON.stringify(value) : String(value),
				);
		}
	}
	return form;
}

const pending = new Map<string, Promise<string>>();
async function acquire(region: string, body: Record<string, string>) {
	const cacheKey = createHash('sha256')
		.update(JSON.stringify(body))
		.digest('hex');
	let grant = pending.get(cacheKey);
	if (!grant) {
		grant = issue(region, body).finally(() => pending.delete(cacheKey));
		pending.set(cacheKey, grant);
	}
	return { token: await grant, cacheKey };
}
function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function read(response: Response) {
	if (!response.body) return Buffer.alloc(0);
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > 128 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}

// Preserve user-defined map keys even when they overlap an account field.
const credentialFields = new Set([
	'apikey',
	'accesstoken',
	'refreshtoken',
	'secretaccesskey',
	'clientsecret',
	'signingsecret',
	'password',
	'privatekey',
	'secretkey',
	'connectioncredentials',
]);
const ownedMaps = new Set([
	'metadata',
	'labels',
	'tags',
	'properties',
	'preferences',
	'custom_fields',
	'custom_attributes',
	'answerPartsValues',
	'customFields',
	'attributes',
]);
function scrub(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(scrub);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key, field]) => {
				if (['__proto__', 'prototype', 'constructor'].includes(key))
					return false;
				if (
					field == null ||
					typeof field === 'boolean' ||
					typeof field === 'number'
				)
					return true;
				return !credentialFields.has(key.toLowerCase().replace(/[_-]/g, ''));
			})
			.map(([key, field]) => [key, ownedMaps.has(key) ? field : scrub(field)]),
	);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	encoded: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
	retried = false,
): Promise<unknown> {
	const {
		key,
		region,
		clientId,
		scope,
	}: { key: string; region?: string; clientId?: string; scope?: string } =
		JSON.parse(encoded);
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	const target = path.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid Drata path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});

	const name = (region || 'us')
		.toLowerCase()
		.replace(
			/^https:\/\/(?:public-api|app)\.(?:(eu|apac)\.)?drata\.com(?:\/.*)?$/,
			(_, r?: string) => r ?? 'us',
		);
	if (name !== 'us' && name !== 'eu' && name !== 'apac')
		throw new Error('Invalid Drata region');
	const origin =
		'https://public-api.' + (name === 'us' ? '' : name + '.') + 'drata.com';

	const url = new URL(origin + '/public/v2' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('drata', 'api_key');
	const { token, cacheKey } = clientId
		? await acquire(name, {
				client_id: clientId,
				client_secret: key,
				audience: origin,
				grant_type: 'client_credentials',
				...(scope ? { scope } : {}),
			})
		: { token: key, cacheKey: undefined };
	headers.set('Authorization', 'Bearer ' + token);
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		if (
			(k === 'customFields' || k === 'customRangeFields') &&
			Array.isArray(value)
		) {
			value.forEach((field, index) => {
				for (const [key, val] of Object.entries(field))
					if (val != null)
						url.searchParams.append(
							k + '[' + index + '][' + key + ']',
							String(val),
						);
			});
			continue;
		}
		for (const item of Array.isArray(value) ? value : [value])
			if (item != null)
				url.searchParams.append(
					k,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
	}

	if (binaryDownloads.has(id)) headers.set('Accept', '*/*');
	const payload = await encodePayload(id, body, headers);
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: payload,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(180000),
		});
	} catch {
		throw new Error(
			'Drata connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (response.status === 401 && cacheKey) {
		if (cache.get(cacheKey)?.token === token) cache.delete(cacheKey);
		if (!retried) {
			await response.body?.cancel().catch(() => undefined);
			return send(encoded, id, args, true);
		}
	}
	if (!response.ok) {
		const code = await failureCode(response, key, headers);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Drata ' +
				id +
				(code ? ' failed with ' + code + ' (' : ' failed (') +
				response.status +
				')' +
				(route.riskLevel === 'read' || response.status < 500
					? ''
					: '. Check the outcome before retrying.'),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		if (route.empty) {
			const data = await read(response);
			return data.length === 0 ? null : undefined;
		}
		const bytes = await read(response);
		if (
			response.status === 204 &&
			bytes.length === 0 &&
			new Set<string>([
				'accessReview.updateApplication',
				'accessReview.updatePeriodApplication',
				'assets.update',
				'controls.performAction',
				'frameworks.updateRequirement',
				'observations.update',
				'policies.modify',
				'securityReviewNotes.updateNote',
				'tasks.update',
				'monitors.update',
				'vendorCriteria.update',
				'gitlabConnections.update',
			]).has(id)
		)
			return null;
		if (
			id === 'controls.performAction' &&
			response.status === 204 &&
			!bytes.length
		)
			return null;
		const emptyStatus: Partial<Record<keyof typeof routes, number>> = {
			'controlNotes.deleteNote': 200,
			'deviceDocuments.delete': 200,
			'userDocuments.delete': 200,
		};
		if (emptyStatus[id] !== undefined)
			return bytes.length === 0 ? null : undefined;
		if (binaryDownloads.has(id))
			return bytes.length === 0
				? undefined
				: toFileOutput(bytes, response.headers.get('content-type'), {
						text: false,
						maxBytes: 96 * 1024 * 1024,
						filename: id.split('.').pop(),
					});
		const text = bytes.toString('utf8');
		return scrub(JSON.parse(text));
	} catch (error) {
		if (error instanceof Error && error.message === 'Response too large')
			throw error;
		return undefined;
	}
}

// Only short machine codes are safe to expose. The server may echo credentials in free text.
function providerCode(
	value: unknown,
	key: string,
	headers: Headers,
): string | undefined {
	if (!value || typeof value !== 'object') return;
	const record = value as Record<string, unknown>;
	const detail =
		record.error ??
		(Array.isArray(record.errors) ? record.errors[0] : undefined);
	const error =
		detail && typeof detail === 'object'
			? (detail as Record<string, unknown>)
			: record;
	const code =
		error.code ??
		error.errorcode ??
		error.errorCode ??
		error.type ??
		record.code;
	if (typeof code !== 'string' && typeof code !== 'number') return;
	const token = String(code);
	if (!/^[A-Za-z0-9_.:-]{1,96}$/.test(token) || key === token) return;
	if (
		Object.values(Object.fromEntries(headers.entries())).some(
			(v) => v === token || v === 'Bearer ' + token,
		)
	)
		return;
	if (key.startsWith('{')) {
		try {
			if (Object.values(JSON.parse(key)).includes(token)) return;
		} catch {
			return;
		}
	}
	return token;
}
async function failureCode(response: Response, key: string, headers: Headers) {
	if (!response.body) return;
	const reader = response.body.getReader();
	try {
		let size = 0;
		const parts: Uint8Array[] = [];
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.byteLength;
			if (size > 16384) {
				await reader.cancel();
				return;
			}
			parts.push(chunk.value);
		}
		return providerCode(
			JSON.parse(Buffer.concat(parts).toString('utf8')),
			key,
			headers,
		);
	} catch {
		return;
	} finally {
		reader.releaseLock();
	}
}
