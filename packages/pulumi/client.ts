import { createHmac, randomBytes } from 'node:crypto';

// The provider issues a different credential for the lifetime of each update.
// Neither the credential nor account secrets are included in the map key.
const salt = randomBytes(32);
const leases = new Map<string, { token: string; expires: number }>();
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
	const { method, path } = route;
	const fields: Record<string, unknown> = { ...args, ...route.fixed };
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
			leases.delete(cacheId);
			throw new Error('Pulumi update lease missing or expired');
		}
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
		if (v !== undefined)
			for (const item of Array.isArray(v) ? v : [v])
				url.searchParams.append(k, String(item));
	if (String(route.encoding) === 'yaml')
		headers.set('Content-Type', 'application/x-yaml');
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
										.filter(([, v]) => v !== undefined)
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
		await response.body?.cancel().catch(() => undefined);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Pulumi ' +
				id +
				' failed (' +
				response.status +
				')' +
				(route.riskLevel === 'read'
					? ''
					: '. Check the outcome before retrying.'),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		if (protectedUpdate && path.endsWith('/complete')) leases.delete(cacheId);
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
			return raw.trim() ? sanitize(JSON.parse(raw)) : null;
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

		const data = JSON.parse(await read(response));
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
				if (leases.size >= 256) leases.delete(leases.keys().next().value ?? '');
				leases.set(leaseKey(resolved, args, update), {
					token: data.token,
					expires,
				});
			}
			data.deployment = undefined;
		}
		return sanitize(data);
	} catch (error) {
		if (error instanceof OversizeError) throw error;
		return undefined;
	}
}

// Drop credential-bearing fields even in nested vendor extensions.
function sanitize(value: unknown, depth = 0): unknown {
	if (depth > 40) throw new Error('Response nesting limit exceeded');
	if (Array.isArray(value)) return value.map((v) => sanitize(v, depth + 1));

	if (typeof value === 'string') {
		if (/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/.test(value))
			return '[redacted]';
		return value.replace(/https?:\/\/[^\s"'<>]+/gi, (link) => {
			if (
				/[?&](?:X-Amz-Signature|X-Goog-Signature|sig|signature|token|secret|access_token|invitation|activationCode|oneTimeCode|code|key)=/i.test(
					link,
				) ||
				/\/(?:invite|activate|reset-password)\/[A-Za-z0-9_-]{10,}/i.test(link)
			)
				return '[redacted link]';
			return link;
		});
	}
	if (value === null || typeof value !== 'object') return value;
	const fields = Object.entries(value);

	return Object.fromEntries(
		fields
			.filter(([k, v]) => {
				if (['constructor', '__proto__', 'prototype'].includes(k)) return false;
				if (v === null || typeof v === 'boolean' || typeof v === 'number')
					return true;
				if (k === 'value' && Reflect.get(value, 'secret') === true)
					return false;
				return !/^(?:password|token|accessToken|privateKey|secret|sharedSecret|clientSecret|secretValue|ciphertext|signingSecret|environmentVariables|secretAccessKey|personalAccessToken|sessionToken|webhookUrl)$/i.test(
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
					: sanitize(v, depth + 1),
			]),
	);
}
