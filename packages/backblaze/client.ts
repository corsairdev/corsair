import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { authorize } from './authorize';
import { routes } from './endpoints/routes';
import { transfer } from './transfer';

// Surface only the provider's short machine code. Error messages can echo credentials.
function errorCode(text: string, credential: string) {
	try {
		const data: {
			code?: unknown;
			id?: unknown;
			status?: unknown;
			type?: unknown;
			name?: unknown;
			error?: { code?: unknown };
		} = JSON.parse(text);
		const code = data.code;
		if (typeof code !== 'string' && typeof code !== 'number') return '';
		const value = String(code);
		return /^[A-Za-z0-9_.:-]{1,96}$/.test(value) && value !== credential
			? ' ' + value
			: '';
	} catch {
		return '';
	}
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
	if (!response.body) return '';
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > 25 * 1024 * 1024) {
				await reader.cancel();
				throw new RangeError('Response too large (25 MiB limit)');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}

// Provider responses can include configuration credentials. Strip them even
// in nested objects and undocumented fields before handing data to a caller.
const privateField =
	/^(?:api_key|private_key|root_password|password|authorization|__proto__|constructor|prototype|authorizationToken|applicationKey|hmacSha256SigningSecret|customHeaders|customerKey|customerKeyMd5|uploadUrl|downloadAuthorizationToken)$/i;
// Sanitization visits scalars, arrays and objects before the endpoint schema validates the response.
function scrub(value: unknown, depth = 0): unknown {
	if (depth > 48) throw new Error('Response too deep');
	if (Array.isArray(value)) return value.map((v) => scrub(v, depth + 1));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([k, v]) =>
					!privateField.test(k) ||
					v === null ||
					typeof v === 'number' ||
					typeof v === 'boolean',
			)
			.map(([k, x]) => [
				k,
				[
					'labels',
					'tags',
					'metadata',
					'properties',
					'attributes',
					'preferences',
					'fileInfo',
					'bucketInfo',
				].includes(k)
					? x
					: scrub(x, depth + 1),
			]),
	);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
async function once(
	session: Awaited<ReturnType<typeof authorize>>,
	key: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	if (id === 'files.downloadByName') {
		const value = String(fields.fileName);
		if (value.split('/').some((part) => part === '.' || part === '..'))
			throw new Error('Use the B2 file ID for names with dot segments');
		if (
			!value ||
			value === '.' ||
			value === '..' ||
			/[\\\u0000-\u001f\u007f]/.test(value)
		)
			throw new Error('Invalid B2 file path');
		fields.fileName = 'file';
	}
	const target = path.replace(/\{([\w-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid Backblaze path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	key = session.token;
	if (
		[
			'buckets.list',
			'buckets.create',
			'buckets.createPublic',
			'buckets.update',
			'buckets.remove',
			'keys.create',
		].includes(id)
	)
		fields.body = { ...(fields.body as object), accountId: session.accountId };
	if (id === 'keys.list') fields.accountId = session.accountId;
	if (
		id === 'files.upload' ||
		id === 'files.uploadPart' ||
		id === 'files.download' ||
		id === 'files.downloadByName'
	)
		return scrub(await transfer(session, id, args));
	const url = new URL(session.apiUrl + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('backblaze', 'api_key');
	headers.set('Authorization', '' + key);
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(
				k,
				typeof item === 'object' ? JSON.stringify(item) : String(item),
			);
	}
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: body === undefined ? undefined : JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Backblaze connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		const code = errorCode(await read(response).catch(() => ''), key);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Backblaze ' +
				id +
				' failed (' +
				response.status +
				')' +
				code +
				(response.status < 500 || route.riskLevel === 'read'
					? ''
					: '. Check the outcome before retrying.'),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		const text = await read(response);
		const decoded: unknown = JSON.parse(text);
		const safe = scrub(decoded);
		if (
			id === 'keys.create' &&
			decoded &&
			typeof decoded === 'object' &&
			'applicationKey' in decoded &&
			typeof decoded.applicationKey === 'string'
		)
			return { ...(safe as object), applicationKey: decoded.applicationKey };
		return safe;
	} catch (error) {
		if (error instanceof RangeError) {
			if (route.riskLevel === 'read') throw error;
			throw new RangeError(
				id + ': ' + error.message + '. Check the outcome before retrying.',
			);
		}
		return undefined;
	}
}

const sessions = new Map<
	string,
	Promise<Awaited<ReturnType<typeof authorize>>>
>();
export async function send(
	key: string,
	id: keyof typeof routes,
	args: Record<string, unknown>,
): Promise<unknown> {
	for (let attempt = 0; attempt < 2; attempt++) {
		const pending = sessions.get(key) ?? authorize(key);
		sessions.set(key, pending);
		try {
			const session = await pending;
			return await once(session, key, id, args);
		} catch (error) {
			if (sessions.get(key) === pending) sessions.delete(key);
			if (!(error instanceof ApiError) || error.status !== 401 || attempt > 0)
				throw error;
		} finally {
			if (sessions.get(key) === pending) sessions.delete(key);
		}
	}
	throw new Error('Authorization failed');
}
