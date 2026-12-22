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
const responseLimit = 256 * 1024 * 1024;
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

function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : 'https://' + raw);
	} catch {
		throw new Error('Invalid server URL');
	}
	if (
		url.username ||
		url.password ||
		/[@\\]/.test(raw.split(/[?#]/)[0] ?? '') ||
		!url.hostname ||
		(url.protocol !== 'https:' &&
			!(
				url.protocol === 'http:' &&
				['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
			))
	)
		throw new Error('Invalid server URL');
	const prefix = url.pathname.replace(/\/+$/, '');
	const path =
		url.hash.startsWith('#/') || url.hostname.endsWith('.octopus.app')
			? prefix.replace(/\/app$/, '')
			: prefix;
	return url.origin + path;
}

// Each route has its own input and response schema. The shared transport
// handles their values as unknown until the selected schema validates them.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Record<string, unknown>,
): Promise<unknown> {
	const { key, baseUrl }: { key: string; baseUrl: string } =
		JSON.parse(resolved);

	const route = routes[id];
	if (
		/^(connections|webhooks|repositories|writeRepositories|subscriptions)\./.test(
			id,
		)
	)
		checkDestinations(args, id);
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
		return parts
			.map((part) => {
				if (!part.trim() || /^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(part))
					throw new Error('Invalid path');
				return encodeURIComponent(part);
			})
			.join('/');
	});
	const url = new URL(server(baseUrl) + target);
	if (/[^\x21-\x7e]/.test(key)) throw new Error('Invalid credential format');
	const headers = new Headers({ Accept: 'application/json' });
	headers.set('X-Octopus-ApiKey', key);
	const defaults: Record<string, Record<string, unknown>> = {
		'projects.create': { AutoCreateRelease: false },
	};
	const body = defaults[id]
		? { ...(fields.body as object), ...defaults[id] }
		: fields.body;
	fields.body = undefined;
	if (String(route.encoding) === 'raw')
		headers.set('Content-Type', 'application/octet-stream');
	let upload: FormData | undefined;
	if (String(route.encoding) === 'multipart') {
		const file = await resolveFileInput(FileInputSchema.parse(body), {
			maxBytes: 256 * 1024 * 1024,
		});
		upload = new FormData();
		upload.append('file', file.file, file.filename);
	}

	for (const [k, v] of Object.entries(fields))
		if (v != null)
			for (const item of Array.isArray(v) ? v : [v]) {
				if (item == null) continue;
				url.searchParams.append(k, String(item));
			}
	const rawUpload =
		String(route.encoding) === 'raw'
			? await resolveFileInput(FileInputSchema.parse(body), {
					maxBytes: 256 * 1024 * 1024,
				})
			: undefined;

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
			effective === 404 && id === 'users.current'
				? '. Paste only the server address.'
				: effective >= 500 && route.riskLevel !== 'read'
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
				String(route.encoding) === 'raw'
					? rawUpload?.file
					: (upload ??
						(body === undefined
							? undefined
							: ['text', 'xml'].includes(route.encoding)
								? String(body)
								: String(route.encoding) === 'form'
									? new URLSearchParams(
											Object.entries(body as Record<string, unknown>)
												.filter(([, v]) => v != null)
												.map(([k, v]): [string, string] => [k, String(v)]),
										).toString()
									: JSON.stringify(body))),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'OctopusDeploy connection failed.' +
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
		const acceptsEmpty: readonly string[] = [];
		if (acceptsEmpty.includes(id)) {
			if (response.status === 204 || !response.body) return null;
			const raw = await read(response);
			return raw.trim() ? sanitize(decode(raw), 0, id, key) : null;
		}
		if (method === 'DELETE' && String(route.reply) === 'empty') {
			await response.body?.cancel();
			return null;
		}
		const format = String(route.reply);
		if (
			format === 'binary' ||
			format === 'textFile' ||
			format === 'logs' ||
			(format === 'csv' && args.asCsv === true)
		) {
			const mime = response.headers.get('Content-Type')?.split(';')[0];
			const bytes = await readBytes(response);
			if (
				format === 'binary' &&
				(/^text\/html$/i.test(mime ?? '') ||
					/^\s*<(?:!doctype|html)/i.test(
						bytes.subarray(0, 128).toString('utf8'),
					))
			)
				return;
			if (format === 'binary')
				return toFileOutput(bytes, mime ?? 'application/octet-stream', {
					maxBytes: 680000,
					text: false,
				});
			const raw = bytes.toString('utf8');
			if (/^\s*<(?:!doctype|html)/i.test(raw)) return;
			if (format === 'logs' && !raw.trim()) return;
			return toFileOutput(
				bytes,
				format === 'csv' ? 'text/csv' : (mime ?? 'text/plain'),
				{ maxBytes: 680000 },
			);
		}
		if (format === 'optional' && response.status === 204) return null;
		if (format === 'empty') {
			return (await read(response)).trim() === '' ? null : undefined;
		}
		if (format === 'text') {
			const value = await read(response);
			if (!value || /^\s*<(?:!doctype|html)/i.test(value)) return;
			return value;
		}

		return sanitize(decode(await read(response)), 0, id, key);
	} catch (error) {
		if (error instanceof OversizeError || error instanceof ApiError)
			throw error;
		return undefined;
	}
}

function sanitize(
	value: unknown,
	depth = 0,
	op = '',
	credential?: string,
	parent = '',
): unknown {
	if (depth > 48) throw new Error('Response nesting limit exceeded');
	if (Array.isArray(value))
		return value.map((v) => sanitize(v, depth + 1, op, credential, parent));
	if (!value || typeof value !== 'object') return value;
	const placeholder =
		Object.hasOwn(value, 'HasValue') && Object.hasOwn(value, 'NewValue');
	if (placeholder)
		return { HasValue: Reflect.get(value, 'HasValue'), NewValue: null };
	return Object.fromEntries(
		Object.entries(value)
			.filter(([k, v]) => {
				if (k === 'AccessKey')
					return (
						op.startsWith('accounts.') &&
						Reflect.get(value, 'AccountType') === 'AmazonWebServicesAccount'
					);
				if (k === 'SecretAccessKey' || k === 'SecretKey') return false;
				if (k === 'InvitationCode' && op !== 'users.createInvitation')
					return false;
				if (
					k === 'Value' &&
					(v === credential || Reflect.get(value, 'IsSensitive') === true) &&
					!(v && typeof v === 'object' && Object.hasOwn(v, 'HasValue'))
				)
					return false;
				if (v && typeof v === 'object' && Object.hasOwn(v, 'HasValue'))
					return true;
				if (
					![
						'',
						'Items',
						'Endpoint',
						'Account',
						'Authentication',
						'Proxy',
						'Credentials',
						'GitCredential',
						'Connection',
						'ConnectionDetails',
						'Variables',
						'SensitiveValue',
						'SensitiveValues',
						'Feed',
						'Server',
					].includes(parent)
				)
					return true;
				return !/^(Password|ApiKey|Secret|AccessToken|PrivateKey|Passphrase|CertificateData|SecretKey|SharedSecret|AccessKey|ClientSecret|AuthenticationKey|SubscriptionPassword|SigningKey|SensitiveValue|kube_?config|connection_?string|connection_?uri|database_?url|client_?key_?data|private_?key_?data)$/i.test(
					k,
				);
			})
			.map(([k, v]) => [
				k,
				['Properties', 'FormValues', 'CustomFields', 'Metadata'].includes(k)
					? v
					: sanitize(
							/^(subscriptions|webhooks|projects|feeds|repositories|gitCredentials|accounts)\./.test(
								op,
							)
								? protectDestination(k, v, op)
								: v,
							depth + 1,
							op,
							credential,
							k,
						),
			]),
	);
}

const destinationFields = new Set([
	'WebhookUrl',
	'WebhookURI',
	'SuccessCallbackUri',
	'FailureCallbackUri',
	'RepositoryUrl',
	'RepositoryUri',
	'GitUrl',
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
