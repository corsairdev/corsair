import { createHmac, randomBytes } from 'node:crypto';
import { FileInputSchema, resolveFileInput } from 'corsair/http';

// The provider issues a different credential for the lifetime of each update.
// Neither the credential nor account secrets are included in the map key.
const salt = randomBytes(32);
type Lease = {
	token: string;
	expires: number;
	lastActivity: number;
	timer?: NodeJS.Timeout;
};
const leases = new Map<string, Lease>();
function drop(id: string) {
	clearTimeout(leases.get(id)?.timer);
	leases.delete(id);
}
function schedule(id: string, lease: Lease, endpoint: string) {
	const wait = Math.max(1000, lease.expires - Date.now() - 15000);
	lease.timer = setTimeout(async () => {
		if (leases.get(id) !== lease) return;
		if (
			lease.expires <= Date.now() ||
			Date.now() - lease.lastActivity >= 900000
		) {
			drop(id);
			return;
		}
		try {
			const res = await fetch(endpoint, {
				method: 'POST',
				redirect: 'manual',
				credentials: 'omit',
				signal: AbortSignal.timeout(10000),
				headers: {
					Authorization: 'update-token ' + lease.token,
					'Content-Type': 'application/json',
					Accept: 'application/json',
				},
				body: JSON.stringify({ duration: 300 }),
			});
			if (!res.ok) {
				await res.body?.cancel();
				throw new Error('Lease renewal declined');
			}
			const data = JSON.parse(await read(res));
			if (leases.get(id) !== lease) return;
			if (
				typeof data.token !== 'string' ||
				!/^[!-~]+$/.test(data.token) ||
				!Number.isFinite(data.tokenExpiration) ||
				data.tokenExpiration * 1000 <= Date.now() + 15000
			)
				throw new Error('Invalid lease');
			lease.token = data.token;
			lease.expires = data.tokenExpiration * 1000;
			schedule(id, lease, endpoint);
		} catch {
			if (leases.get(id) === lease) drop(id);
		}
	}, wait);
	lease.timer.unref?.();
}

function leaseKey(
	account: string,
	args: Record<string, unknown>,
	update: unknown,
) {
	return createHmac('sha256', salt)
		.update(
			JSON.stringify([
				account,
				args.orgName,
				args.projectName,
				args.stackName,
				update,
			]),
		)
		.digest('hex');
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

async function read(response: Response) {
	return (await readBytes(response)).toString('utf8');
}
const responseLimit = 32 * 1024 * 1024;
class OversizeError extends Error {
	constructor() {
		super(
			'Response too large. Limit: ' +
				responseLimit / 1024 / 1024 +
				' MiB. Use the vendor download or request a smaller page.',
		);
	}
}
async function readBytes(response: Response) {
	if (Number(response.headers.get('content-length')) > responseLimit) {
		await response.body?.cancel().catch(() => undefined);
		throw new OversizeError();
	}

	if (!response.body) return Buffer.alloc(0);
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > responseLimit) {
				await reader.cancel();
				throw new OversizeError();
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Record<string, unknown>,
): Promise<unknown> {
	const { key }: { key: string } = JSON.parse(resolved);

	const route = routes[id];
	checkDestinations(args, id);
	const { method, path } = route;
	const fields: Record<string, unknown> = { ...args, ...route.fixed };
	const files = new Map<string, File>();
	if (fields.artifacts && typeof fields.artifacts === 'object') {
		for (const [name, source] of Object.entries(fields.artifacts)) {
			const file = await resolveFileInput(FileInputSchema.parse(source), {
				maxBytes: 256 * 1024 * 1024,
			});
			files.set(name, file.file);
		}
		fields.artifacts = undefined;
	}
	const target = path.replace(/\{([\w.-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		delete fields[name];
		if (typeof value !== 'string' && typeof value !== 'number')
			throw new Error('Invalid path');
		const parts =
			name === 'path' ||
			name === 'fileName' ||
			name === 'filePath' ||
			name === 'file_path' ||
			name === 'subresource'
				? String(value).split('/')
				: [String(value)];
		if (name === 'urn' && String(value).startsWith('urn:pulumi:'))
			return encodeURIComponent(String(value));
		return parts
			.map((part) => {
				if (!part.trim() || /^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(part))
					throw new Error('Invalid path');
				return encodeURIComponent(part);
			})
			.join('/');
	});
	const url = new URL('https://api.pulumi.com' + target);
	if (/[^\x21-\x7e]/.test(key)) throw new Error('Invalid credential format');
	const headers = new Headers({ Accept: 'application/json' });
	const protectedUpdate = /\/{updateID}\/(?:log|journalentries|complete)$/.test(
		path,
	);
	const cacheId = leaseKey(resolved, args, args.updateID);
	if (protectedUpdate) {
		const lease = leases.get(cacheId);
		if (!lease || Date.now() >= lease.expires) {
			drop(cacheId);
			throw new Error('Pulumi update lease missing or expired');
		}
		lease.lastActivity = Date.now();
		headers.set('Authorization', 'update-token ' + lease.token);
	} else headers.set('Authorization', 'token ' + key);
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined)
		headers.set(
			'Content-Type',
			String(route.encoding) === 'form'
				? 'application/x-www-form-urlencoded'
				: String(route.encoding) === 'xml'
					? 'application/xml'
					: String(route.encoding) === 'text'
						? 'text/plain'
						: 'application/json',
		);
	for (const [k, v] of Object.entries(fields))
		if (v != null)
			for (const item of Array.isArray(v) ? v : [v]) {
				if (item == null) continue;
				url.searchParams.append(k, String(item));
			}
	if (String(route.encoding) === 'yaml')
		headers.set('Content-Type', 'application/x-yaml');
	function codeOf(data: unknown): string | undefined {
		if (!data || typeof data !== 'object') return;
		const info =
			Reflect.get(data, 'error') ?? Reflect.get(data, 'errors')?.[0] ?? data;
		const code =
			typeof info === 'string'
				? info
				: (info?.code ??
					info?.errorcode ??
					info?.errorCode ??
					info?.type ??
					info?.extensions?.code);
		if (
			(typeof code === 'string' || typeof code === 'number') &&
			/^[A-Za-z0-9_.:-]{1,96}$/.test(String(code)) &&
			String(code) !== key
		)
			return String(code);
		return;
	}
	function failure(status: number, code?: string) {
		const bad =
			code &&
			/^(?:invalid_?(?:token|api_?key|grant)|bad_?token|unauthenticated|unauthorized|token_expired|invalidcredentials)$/i.test(
				code,
			);
		const effective = bad ? 401 : status;
		const hint =
			effective >= 500 && route.riskLevel !== 'read'
				? '. Check the outcome before retrying.'
				: '';
		const error = new ApiError(
			{ method, url: id },
			{
				status: effective,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			id + ' failed (' + effective + ')' + (code ? ' ' + code : '') + hint,
			{ retryAfter: retryAfter(response) },
		);
		if (code) Object.assign(error, { code });
		return error;
	}
	function decode(text: string) {
		const data = JSON.parse(text);
		if (data && typeof data === 'object') {
			const code = codeOf(data);
			if (
				(data.success === false ||
					data.ok === false ||
					data.errorcode ||
					data.errorCode ||
					data.status === 'error' ||
					(data.error &&
						Object.keys(data).every((k) =>
							[
								'error',
								'code',
								'message',
								'status',
								'type',
								'details',
							].includes(k),
						))) &&
				code
			)
				throw failure(400, code);
		}
		return data;
	}
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body:
				body === undefined
					? undefined
					: ['text', 'xml', 'yaml'].includes(route.encoding)
						? String(body)
						: String(route.encoding) === 'form'
							? new URLSearchParams(
									Object.entries(body as Record<string, unknown>)
										.filter(([, v]) => v != null)
										.map(([k, v]): [string, string] => [k, String(v)]),
								).toString()
							: JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Pulumi connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		const body = await read(response).then(
			(text) => {
				try {
					return JSON.parse(text);
				} catch {
					return undefined;
				}
			},
			() => undefined,
		);
		throw failure(response.status, codeOf(body));
	}
	try {
		if (
			(protectedUpdate && path.endsWith('/complete')) ||
			path.endsWith('/cancel')
		)
			drop(cacheId);
		if (
			String(route.reply) === 'json' &&
			method === 'POST' &&
			response.status === 202 &&
			!response.body &&
			route.riskLevel === 'destructive'
		)
			return { status: 'accepted' };
		const acceptsEmpty: readonly string[] = [
			'organizations.getUsageSummaryDeployCompute',
			'organizations.getUsageSummaryDiscoveredResourceHours',
			'organizations.getUsageSummaryResourceHours',
			'insightsScans.getUsageSummaryInsightsScans',
			'neo.getUsageCap',
			'user.getLatestPendingEmailChange',
		];
		if (acceptsEmpty.includes(id)) {
			if (response.status === 204 || !response.body) return null;
			const raw = await read(response);
			return raw.trim() ? sanitize(decode(raw), 0, id) : null;
		}
		const format = String(route.reply);
		if (format === 'optional' && response.status === 204) return null;
		if (format === 'empty') {
			return (await read(response)).trim() === '' ? null : undefined;
		}
		if (format === 'text') {
			const value = await read(response);
			if (!value || /^\s*<(?:!doctype|html)/i.test(value)) return;
			return value;
		}
		if (format === 'binary') {
			const data = await readBytes(response);
			if (data.byteLength === 0 || data.byteLength > 25 * 1024 * 1024) return;
			return { base64: Buffer.from(data).toString('base64') };
		}

		const data = decode(await read(response));
		if (id === 'stacks.beginUpdate' || id.startsWith('stacks.startUpdateFor')) {
			const update = args.updateID ?? data.updateID;
			if (
				typeof update === 'string' &&
				typeof data.token === 'string' &&
				/^[!-~]+$/.test(data.token)
			) {
				const expires =
					typeof data.tokenExpiration === 'number'
						? data.tokenExpiration * 1000
						: Date.now() + 60000;
				if (leases.size >= 256) drop(leases.keys().next().value ?? '');
				const ref = leaseKey(resolved, args, update);
				drop(ref);
				const current = {
					token: data.token,
					expires,
					lastActivity: Date.now(),
				};
				leases.set(ref, current);
				const kind =
					typeof args.body === 'object' && args.body
						? Reflect.get(args.body, 'kind')
						: undefined;
				const action =
					typeof kind === 'string' &&
					['preview', 'refresh', 'destroy', 'update'].includes(kind)
						? kind
						: 'update';
				const base = path.endsWith('/begin-update')
					? url.href.slice(0, -'/begin-update'.length) +
						'/' +
						action +
						'/' +
						encodeURIComponent(update)
					: url.href.split('?')[0];
				schedule(ref, current, base + '/renew_lease');
			}
			data.deployment = undefined;
		}
		if (files.size) {
			for (const [name, file] of files) {
				const address = data.uploadURLs?.[name] ?? data.uploadURI;
				if (typeof address !== 'string') throw new Error('Missing upload URL');
				const dest = new URL(address);
				if (
					dest.protocol !== 'https:' ||
					dest.username ||
					dest.password ||
					dest.port ||
					!/(?:^|\.)(?:amazonaws\.com|storage\.googleapis\.com|blob\.core\.windows\.net|pulumi\.com)$/.test(
						dest.hostname,
					)
				)
					throw new Error('Unexpected storage origin');
				const uploadHeaders = new Headers();
				for (const [k, v] of Object.entries(data.requiredHeaders ?? {})) {
					if (
						typeof v === 'string' &&
						/^(?:content-type|content-md5|x-amz-.+|x-goog-.+|x-ms-.+)$/i.test(k)
					)
						uploadHeaders.set(k, v);
				}
				const uploaded = await fetch(dest, {
					method: 'PUT',
					body: file,
					headers: uploadHeaders,
					credentials: 'omit',
					redirect: 'manual',
					signal: AbortSignal.timeout(120000),
				});
				await uploaded.body?.cancel();
				if (!uploaded.ok) throw new Error('Artifact upload failed');
			}
			data.uploadURLs = undefined;
			data.uploadURI = undefined;
			data.requiredHeaders = undefined;
		}
		return sanitize(data, 0, id);
	} catch (error) {
		if (error instanceof OversizeError || error instanceof ApiError)
			throw error;
		return undefined;
	}
}

// Drop credential-bearing fields even in nested vendor extensions.
function sanitize(value: unknown, depth = 0, op = ''): unknown {
	if (depth > 40) throw new Error('Response nesting limit exceeded');
	if (Array.isArray(value)) return value.map((v) => sanitize(v, depth + 1, op));
	if (value === null || typeof value !== 'object') return value;
	const fields = Object.entries(value);

	return Object.fromEntries(
		fields
			.filter(([k, v]) => {
				if (['constructor', '__proto__', 'prototype'].includes(k)) return false;
				if (
					/^(?:kube_?config|connection_?string|connection_?uri|database_?url|client_?key_?data|private_?key_?data)$/i.test(
						k,
					)
				)
					return false;
				if (v === null || typeof v === 'boolean' || typeof v === 'number')
					return true;
				if (
					[
						'organizations.getOrgTemplates',
						'registry.listTemplates',
						'template.getProjectTemplate',
					].includes(op) &&
					(k === 'config' || k === 'downloadURL')
				)
					return false;
				if (
					['value', 'plaintext', 'default'].includes(k) &&
					Reflect.get(value, 'secret') === true
				)
					return false;
				return !/^(?:acceptInviteUrl|password|token|accessToken|privateKey|secret|sharedSecret|clientSecret|secretValue|ciphertext|signingSecret|environmentVariables|secretAccessKey|personalAccessToken|sessionToken)$/i.test(
					k,
				);
			})
			.map(([k, v]) => [
				k,
				[
					'labels',
					'tags',
					'metadata',
					'preferences',
					'attributes',
					'properties',
				].includes(k) &&
				v &&
				typeof v === 'object' &&
				!Array.isArray(v)
					? v
					: sanitize(protectDestination(k, v, op), depth + 1, op),
			]),
	);
}

const destinationFields = new Set([
	'callbackUrl',
	'payloadUrl',
	'repositoryUrl',
	'webhookUrl',
]);
function destination(name: string, op: string) {
	return (
		destinationFields.has(name) ||
		(name === 'url' &&
			/^(?:webhooks|connections|repositories|subscriptions|hooks)\./.test(op))
	);
}
function checkDestinations(value: unknown, op: string, depth = 0) {
	if (depth > 40) throw new Error('Request nesting limit exceeded');
	if (!value || typeof value !== 'object') return;
	for (const [field, item] of Object.entries(value)) {
		if (
			destination(field, op) &&
			typeof item === 'string' &&
			/^https?:\/\/[^/@]*:(?:\*|%2a){3}@/i.test(item)
		)
			throw new Error('Enter the real password for ' + field);
		if (
			![
				'labels',
				'tags',
				'properties',
				'metadata',
				'attributes',
				'preferences',
			].includes(field)
		)
			checkDestinations(item, op, depth + 1);
	}
}
function protectDestination(name: string, value: unknown, op: string): unknown {
	if (typeof value !== 'string' || !destination(name, op)) return value;
	return value.replace(/^(https?:\/\/[^/:@]*:)[^/@]*@/i, '$1***@');
}
