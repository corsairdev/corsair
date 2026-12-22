import {
	ApiError,
	FileInputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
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

// Each route has its own input and response schema. The shared transport
// handles their values as unknown until the selected schema validates them.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Record<string, unknown>,
): Promise<unknown> {
	const { key }: { key: string } = JSON.parse(resolved);

	const route = routes[id];
	if (
		/webhook/i.test(id) ||
		/^(connections|webhooks|repositories|writeRepositories|subscriptions)\./.test(
			id,
		)
	)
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
	headers.set('Authorization', 'token ' + key);
	if (typeof fields.ifMatch === 'string') {
		if (/[^\x20-\x7e]/.test(fields.ifMatch)) throw new Error('Invalid ifMatch');
		headers.set('If-Match', fields.ifMatch);
		fields.ifMatch = undefined;
	}
	const body = fields.body;
	fields.body = undefined;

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
		const effective = response.ok && bad ? 401 : status;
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
		// Successful records may have their own status, error and code fields.
		if (
			data?.ok === false &&
			typeof data.error?.code === 'string' &&
			Object.keys(data).every((k) => k === 'ok' || k === 'error')
		) {
			const code = codeOf(data);
			if (code) throw failure(400, code);
		}
		return data;
	}
	headers.set('Accept', route.accept);
	if (route.contentType) headers.set('Content-Type', route.contentType);
	else headers.delete('Content-Type');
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
			if (id === 'esc.readEnvironment')
				return { yaml: value, etag: response.headers.get('etag') ?? undefined };
			return value;
		}
		if (format === 'binary') {
			const data = await readBytes(response);
			if (!data.byteLength) return;
			return toFileOutput(
				data,
				response.headers.get('Content-Type') ?? 'application/x-tar',
				{ text: false, maxBytes: 680000 },
			);
		}

		const data = decode(await read(response));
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

function publicOutputs(value: unknown, depth = 0): unknown {
	if (depth > 48)
		throw new Error('Stack outputs exceed the supported nesting depth');
	if (Array.isArray(value))
		return value.map((v) => publicOutputs(v, depth + 1));
	if (!value || typeof value !== 'object') return value;
	if (
		Reflect.get(value, '4dabf18193072939515e22adb298388d') ===
			'1b47061264138c4ac30d75fd1eb44270' ||
		Object.hasOwn(value, 'ciphertext') ||
		Reflect.get(value, 'secret') === true
	)
		return { secret: true };
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([k]) =>
					!/^(kube_?config|connection_?string|connection_?uri|database_?url|private_?key|client_?key_?data)$/i.test(
						k,
					),
			)
			.map(([k, v]) => [k, publicOutputs(v, depth + 1)]),
	);
}
function sanitize(value: unknown, depth = 0, op = '', parent = ''): unknown {
	if (
		op === 'stacks.getDeploymentLogs' ||
		op === 'esc.listAllEnvironmentTagsEsc' ||
		op === 'roles.listAvailableScopes'
	)
		return value;
	if (depth > 48) throw new Error('Response nesting limit exceeded');
	if (Array.isArray(value))
		return value.map((v) => sanitize(v, depth + 1, op, parent));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([k]) => {
				if (
					op.startsWith('stacks.') &&
					[
						'secretsProviders',
						'requestedByToken',
						'environmentVariables',
						'ciphertext',
						'privateKey',
						'accessToken',
					].includes(k)
				)
					return false;
				if (
					['', 'webhooks', 'items'].includes(parent) &&
					/webhook/i.test(op) &&
					['secret', 'signingSecret', 'sharedSecret'].includes(k)
				)
					return false;
				if (/invit/i.test(op) && k === 'acceptInviteUrl') return false;
				if (
					[
						'organizations.getOrgTemplates',
						'registry.listTemplates',
						'template.getProjectTemplate',
					].includes(op) &&
					['config', 'downloadURL'].includes(k)
				)
					return false;
				return true;
			})
			.map(([k, v]) => {
				if (
					op.startsWith('stacks.') &&
					['outputs', 'inputs', 'config'].includes(k)
				)
					return [k, publicOutputs(v)];
				if (
					['tags', 'metadata', 'properties', 'labels', 'attributes'].includes(k)
				)
					return [k, v];
				return [
					k,
					sanitize(
						/webhook|template|repositories/i.test(op)
							? protectDestination(k, v, op)
							: v,
						depth + 1,
						op,
						k,
					),
				];
			}),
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
			throw new Error('Enter the real address and password for ' + field);
		if (
			![
				'labels',
				'tags',
				'properties',
				'metadata',
				'attributes',
				'preferences',
				'manifest',
				'params',
				'configuration',
				'spec',
				'status',
				'Properties',
				'conf',
			].includes(field)
		)
			checkDestinations(item, op, depth + 1);
	}
}
function protectDestination(name: string, value: unknown, op: string): unknown {
	if (typeof value !== 'string' || !destination(name, op)) return value;
	return value.replace(/^(https?:\/\/[^/:@]*:)[^/@]*@/i, '$1***@');
}
