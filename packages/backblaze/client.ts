import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { authorize } from './authorize';
import { routes } from './endpoints/routes';
import { transfer } from './transfer';

// Surface only the provider's short machine code. Error messages can echo credentials.
function errorCode(text: string, credential: string) {
	try {
		const data: {
			// The error code comes from unvalidated JSON and must be checked before display.
			code?: unknown;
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

// Only these response paths contain provider credentials. Array entries follow the
// same contract. Do not search customer-defined maps, headers or text for secrets.
const credentialPaths: Partial<Record<keyof typeof routes, readonly string[]>> =
	{
		'buckets.getNotificationRules': [
			'eventNotificationRules.targetConfiguration.customHeaders',
			'eventNotificationRules.targetConfiguration.hmacSha256SigningSecret',
		],
		'buckets.setNotificationRules': [
			'eventNotificationRules.targetConfiguration.customHeaders',
			'eventNotificationRules.targetConfiguration.hmacSha256SigningSecret',
		],
		'files.copy': [
			'serverSideEncryption.customerKey',
			'serverSideEncryption.customerKeyMd5',
		],
		'files.copyPart': [
			'serverSideEncryption.customerKey',
			'serverSideEncryption.customerKeyMd5',
		],
		'files.finishLargeFile': [
			'serverSideEncryption.customerKey',
			'serverSideEncryption.customerKeyMd5',
		],
		'files.get': [
			'serverSideEncryption.customerKey',
			'serverSideEncryption.customerKeyMd5',
		],
		'files.list': [
			'files.serverSideEncryption.customerKey',
			'files.serverSideEncryption.customerKeyMd5',
		],
		'files.listUnfinished': [
			'files.serverSideEncryption.customerKey',
			'files.serverSideEncryption.customerKeyMd5',
		],
		'files.listVersions': [
			'files.serverSideEncryption.customerKey',
			'files.serverSideEncryption.customerKeyMd5',
		],
		'files.startLargeFile': [
			'serverSideEncryption.customerKey',
			'serverSideEncryption.customerKeyMd5',
		],
		'files.upload': [
			'serverSideEncryption.customerKey',
			'serverSideEncryption.customerKeyMd5',
		],
		'files.uploadPart': [
			'serverSideEncryption.customerKey',
			'serverSideEncryption.customerKeyMd5',
		],
		'keys.list': ['keys.applicationKey'],
		'keys.remove': ['applicationKey'],
	};
// Remove credentials before parsing the different response shapes with the selected schema.
function omitCredentials(id: keyof typeof routes, value: unknown): unknown {
	function omit(
		// A response path can traverse an array, an object or a scalar.
		node: unknown,
		parts: string[],
		index: number,
		depth: number,
	): void {
		if (depth > 48) throw new Error('Response too deep');
		if (Array.isArray(node)) {
			for (const item of node) omit(item, parts, index, depth + 1);
			return;
		}
		const key = parts[index];
		if (!node || typeof node !== 'object' || !key || !Object.hasOwn(node, key))
			return;
		if (index === parts.length - 1) {
			Reflect.deleteProperty(node, key);
			return;
		}
		omit(Reflect.get(node, key), parts, index + 1, depth + 1);
	}
	for (const path of credentialPaths[id] ?? [])
		omit(value, path.split('.'), 0, 0);
	return value;
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
async function once(
	session: Awaited<ReturnType<typeof authorize>>,
	key: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
	// The caller selects the response schema using the operation ID.
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	if (
		id === 'buckets.list' &&
		session.buckets &&
		fields.body &&
		typeof fields.body === 'object' &&
		!('bucketId' in fields.body && fields.body.bucketId != null) &&
		!('bucketName' in fields.body && fields.body.bucketName != null)
	) {
		const buckets = [];
		for (const allowed of session.buckets) {
			const result = await once(session, key, id, {
				body: { bucketId: allowed.id },
			});
			if (
				!result ||
				typeof result !== 'object' ||
				!('buckets' in result) ||
				!Array.isArray(result.buckets)
			)
				throw new Error('Invalid restricted bucket list');
			buckets.push(...result.buckets);
		}
		return { buckets };
	}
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
		return omitCredentials(id, await transfer(session, id, args));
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
		// The provider JSON has not been checked against its schema yet.
		const decoded: unknown = JSON.parse(text);
		return omitCredentials(id, decoded);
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

// Keep a bounded, short-lived cache per credential. A stale 401 cannot evict a newer exchange.
const sessions = new Map<
	string,
	{ expires: number; pending: ReturnType<typeof authorize> }
>();
export async function send(
	key: string,
	id: keyof typeof routes,
	// Each route has its own fields, validated by the corresponding input schema.
	args: Record<string, unknown>,
	// The caller selects the response schema using the operation ID.
): Promise<unknown> {
	for (let attempt = 0; attempt < 2; attempt++) {
		const prior = sessions.get(key);
		const pending =
			prior && prior.expires > Date.now() ? prior.pending : authorize(key);
		if (pending !== prior?.pending) {
			if (sessions.size >= 32) sessions.delete(sessions.keys().next().value!);
			sessions.set(key, { expires: Date.now() + 300000, pending });
		}
		try {
			const session = await pending;
			return await once(session, key, id, args);
		} catch (error) {
			if (sessions.get(key)?.pending === pending) sessions.delete(key);
			if (!(error instanceof ApiError) || error.status !== 401 || attempt > 0)
				throw error;
		}
	}
	throw new Error('Authorization failed');
}
