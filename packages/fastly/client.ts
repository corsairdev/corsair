import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

// Surface only the provider's short machine code. Error messages can echo credentials.
function errorCode(text: string, credential: string) {
	try {
		const data: {
			// The error code comes from unvalidated JSON and must be checked before display.
			code?: unknown;
			// Some errors have only a status. Validate it before using it as a code.
			status?: unknown;
		} = JSON.parse(text);
		const code = data.code ?? data.status;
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
		'pool.get': ['tls_client_key'],
		'pool.list': ['tls_client_key'],
		'pool.create': ['tls_client_key'],
		'pool.update': ['tls_client_key'],
		'backend.create': ['ssl_client_key'],
		'backend.get': ['ssl_client_key'],
		'backend.list': ['ssl_client_key'],
		'backend.update': ['ssl_client_key'],
		'server.create': ['ssl_client_key'],
		'server.get': ['ssl_client_key'],
		'server.list': ['ssl_client_key'],
		'server.update': ['ssl_client_key'],
		'service.create': ['publish_key'],
		'service.get': ['publish_key'],
		'service.list': ['publish_key'],
		'service.search': ['publish_key'],
		'service.update': ['publish_key'],
		'service.updateOwnership': ['publish_key'],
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
export async function send(
	key: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
	// The caller selects the response schema using the operation ID.
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	const target = path.replace(/\{([\w-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			(!name.endsWith('name') &&
				![
					'config_store_item_key',
					'dictionary_item_key',
					'surrogate_key',
					'cached_url',
				].includes(name) &&
				String(value).includes('/')) ||
			/^(?:\.|\.\.)$|[\\\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid Fastly path');
		delete fields[name];
		if (name === 'cached_url') {
			const address = String(value);
			const cached = new URL(
				/^https?:\/\//i.test(address) ? address : 'https://' + address,
			);
			if (
				!['http:', 'https:'].includes(cached.protocol) ||
				cached.username ||
				cached.password ||
				cached.hash
			)
				throw new Error('Invalid cached URL');
			return cached.host + cached.pathname + cached.search;
		}
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://api.fastly.com' + target);
	const textResponse = id === 'vcl.download' || id === 'vcl.getBoilerplate';
	const headers = new Headers({
		Accept: textResponse ? 'text/plain' : 'application/json',
	});
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('fastly', 'api_key');
	headers.set('Fastly-Key', '' + key);
	if (fields.fastly_soft_purge) headers.set('Fastly-Soft-Purge', '1');
	fields.fastly_soft_purge = undefined;
	const jsonBody = [
		'aclEntry.create',
		'aclEntry.update',
		'responseObject.create',
		'responseObject.update',
		'purge.clearTags',
	].includes(id);
	let body = fields.body;
	// Fastly returns string flags and a null subnet on single addresses.
	// Its ACL request schema uses numeric flags and an optional mask.
	if (
		(id === 'aclEntry.create' || id === 'aclEntry.update') &&
		body &&
		typeof body === 'object'
	) {
		const entry = { ...body };
		if ('negated' in entry && typeof entry.negated === 'string')
			entry.negated = Number(entry.negated);
		if ('subnet' in entry && entry.subnet === null) entry.subnet = undefined;
		body = entry;
	}
	fields.body = undefined;
	if (body !== undefined)
		headers.set(
			'Content-Type',
			jsonBody ? 'application/json' : 'application/x-www-form-urlencoded',
		);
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
			body:
				body === undefined
					? undefined
					: jsonBody
						? JSON.stringify(body)
						: new URLSearchParams(
								// Form fields vary by operation and are serialized after input validation.
								Object.entries(body as Record<string, unknown>)
									.filter(([, v]) => v != null)
									.map(([k, v]): [string, string] => [
										k,
										Array.isArray(v)
											? v
													.map((item) =>
														typeof item === 'string' ? item : item.name,
													)
													.join(',')
											: String(v),
									]),
							).toString(),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Fastly connection failed.' +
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
			'Fastly ' +
				id +
				' failed (' +
				response.status +
				')' +
				code +
				(path.includes('{version_id}') &&
				id !== 'version.clone' &&
				id !== 'version.activate' &&
				route.riskLevel !== 'read' &&
				[400, 409, 422].includes(response.status)
					? '. The version may be active or locked. Use version.clone first.'
					: '') +
				(response.status < 500 || route.riskLevel === 'read'
					? ''
					: '. Check the outcome before retrying.'),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		const text = await read(response);
		if (textResponse) return text;
		return omitCredentials(id, JSON.parse(text));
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
