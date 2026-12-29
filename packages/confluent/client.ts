import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

// Surface only the provider's short machine code. Error messages can echo credentials.
// Error bodies are untrusted. Only a checked string or numeric code can reach the caller.
// The route selects the JSON shape. Its schema validates this value before use.
type ErrorField = unknown;
function errorCode(text: string, credential: string) {
	try {
		const data: {
			errors?: { code?: ErrorField }[];
			code?: ErrorField;
			error?: { code?: ErrorField };
		} = JSON.parse(text);
		const code = data.errors?.[0]?.code ?? data.error?.code ?? data.code;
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
		'apiKeys.get': ['spec.secret'],
		'apiKeys.update': ['spec.secret'],
		'apiKeys.list': ['data.spec.secret'],
	};
// Credential removal runs on unvalidated replies before the operation schema is known.
function omitCredentials(id: keyof typeof routes, value: unknown): unknown {
	function omit(
		// A credential path may traverse arrays, objects or a scalar leaf.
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
	credential: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	// The serializer handles the distinct input object of each operation.
	args: Record<string, unknown>,
	// The caller selects the response schema after the transport returns.
): Promise<unknown> {
	const { key, apiSecret } = JSON.parse(credential) as {
		key: string;
		apiSecret: string;
	};
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	const target = path.replace(/\{([\w-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid Confluent path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://api.confluent.cloud' + target);
	const headers = new Headers({
		Accept: id.startsWith('scimUsers.')
			? 'application/scim+json'
			: 'application/json',
	});
	if (id === 'connectors.listExpanded')
		url.searchParams.set('expand', 'info,status,id');
	if (id === 'connectors.translate')
		url.searchParams.set('mask_sensitive', 'true');

	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('confluent', 'api_key');
	if (!apiSecret || /[^\x21-\x7e]/.test(apiSecret) || key.includes(':'))
		throw new AuthMissingError('confluent', 'api_key');
	headers.set(
		'Authorization',
		'Basic ' + Buffer.from(key + ':' + apiSecret).toString('base64'),
	);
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
			'Confluent connection failed.' +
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
			'Confluent ' +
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
		if (!text && route.empty) return null;
		// The server can send any JSON shape, including an invalid response.
		const decoded: unknown = JSON.parse(text);
		if (id.startsWith('connectors.')) cleanConnectReply(id, decoded);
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

// Connector configurations are flat maps. Scrub only configuration records, not customer metadata or offsets.
// The connector API returns different shapes for config, tasks and expanded lists.
function cleanConnectReply(id: string, raw: unknown) {
	// Narrow an unvalidated connector response to an object before inspecting keys.
	const isRecord = (v: unknown): v is Record<string, unknown> =>
		!!v && typeof v === 'object' && !Array.isArray(v);
	// Plugin-specific configurations must be checked before treating them as maps.
	function scrub(config: unknown) {
		if (!isRecord(config)) return;
		for (const [name, value] of Object.entries(config)) {
			if (
				/(^|[._-])(password|passwd|secret|token|private[._-]?key|access[._-]?key|connection[._-]?(?:url|uri|string)|credentials)([._-]|$)/i.test(
					name,
				) ||
				(typeof value === 'string' && /^\*{4,}$/.test(value))
			)
				Reflect.deleteProperty(config, name);
		}
	}
	if (id === 'connectors.getConfig') return scrub(raw);
	if (id === 'connectors.listExpanded' && isRecord(raw)) {
		for (const item of Object.values(raw))
			if (isRecord(item) && isRecord(item.info)) scrub(item.info.config);
		return;
	}
	if (id === 'connectors.tasks' && Array.isArray(raw)) {
		for (const task of raw) if (isRecord(task)) scrub(task.config);
		return;
	}
	if (!isRecord(raw)) return;
	scrub(raw.config);
	if (id === 'connectors.validate' && Array.isArray(raw.configs)) {
		for (const item of raw.configs) {
			if (isRecord(item) && isRecord(item.value))
				Reflect.deleteProperty(item.value, 'value');
		}
	}
}
