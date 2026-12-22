import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

// Surface only the provider's short machine code. Error messages can echo credentials.
function errorCode(text: string, credential: string) {
	try {
		const data: {
			// The provider error type is used only after scalar validation.
			type?: unknown;
		} = JSON.parse(text);
		const code = data.type;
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

async function read(response: Response, strictText = false) {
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
		const bytes = Buffer.concat(parts);
		if (!strictText) return bytes.toString('utf8');
		try {
			return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(
				bytes,
			);
		} catch {
			throw new RangeError(
				'Scaleway user data is not valid UTF-8. Compressed and binary user data cannot be read as text.',
			);
		}
	} finally {
		reader.releaseLock();
	}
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
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid Scaleway path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://api.scaleway.com' + target);
	const headers = new Headers({
		Accept: id === 'userData.get' ? 'text/plain' : 'application/json',
	});
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('scaleway', 'api_key');
	headers.set('X-Auth-Token', '' + key);
	const body =
		id === 'images.create'
			? { ...(fields.body as object), public: false }
			: fields.body;
	// dest_ip_range is a response-only field in the Instance API.
	if (
		id === 'securityGroups.setRules' &&
		body &&
		typeof body === 'object' &&
		'rules' in body &&
		Array.isArray(body.rules)
	) {
		for (const rule of body.rules)
			Reflect.deleteProperty(rule, 'dest_ip_range');
	}
	fields.body = undefined;
	if (body !== undefined)
		headers.set(
			'Content-Type',
			id === 'userData.set' ? 'text/plain' : 'application/json',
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
				typeof body === 'string'
					? body
					: body === undefined
						? undefined
						: JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Scaleway connection failed.' +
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
			'Scaleway ' +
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
		if (route.empty) {
			await response.body?.cancel();
			return null;
		}
		const text = await read(response, id === 'userData.get');
		if (id === 'userData.get') return text;
		// The provider JSON has not been checked against its schema yet.
		const decoded: unknown = JSON.parse(text);
		const total = response.headers.get('X-Total-Count');
		if (
			total &&
			/^\d+$/.test(total) &&
			decoded &&
			typeof decoded === 'object' &&
			!Array.isArray(decoded)
		)
			return { totalCount: Number(total), ...decoded };
		return decoded;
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
