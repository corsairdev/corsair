import { AuthMissingError } from 'corsair/core';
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
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	encoded: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	// Values from the wire are untrusted until the response or event schema validates them.
	args: Record<string, unknown>,
): Promise<unknown> {
	const { key, region }: { key: string; region?: string } = JSON.parse(encoded);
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
			throw new Error('Invalid Helicone path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const regionName = (region || 'us')
		.toLowerCase()
		.replace(/^(us|eu)\.helicone\.ai/, 'https://$&')
		.replace(
			/^https:\/\/(?:(us|eu)\.)?(?:www\.|api\.)?helicone\.ai(?:[\/?#].*)?$/,
			(_, r?: string) => r ?? 'us',
		);
	if (!['us', 'eu'].includes(regionName))
		throw new Error('Invalid Helicone region');
	const url = new URL(
		(regionName === 'eu'
			? 'https://eu.api.helicone.ai'
			: 'https://api.helicone.ai') + target,
	);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('helicone', 'api_key');
	if (id !== 'models.list' && id !== 'models.getMultimodalModels')
		headers.set('Authorization', 'Bearer ' + key);
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			if (item != null)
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
			signal: AbortSignal.timeout(180000),
		});
	} catch {
		throw new Error(
			'Helicone connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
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
			'Helicone ' +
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
		const text = await read(response);
		const value: unknown = JSON.parse(text);
		if (
			value &&
			typeof value === 'object' &&
			'error' in value &&
			value.error != null
		) {
			const reason = providerCode(value, key, headers);
			throw new ApiError(
				{ method, url: id },
				{
					status: reason === 'invalid_api_key' ? 401 : 400,
					statusText: 'Helicone rejected the request',
					ok: false,
					url: id,
					body: undefined,
				},
				'Helicone rejected ' + id + (reason ? ' (' + reason + ')' : ''),
			);
		}
		if (
			(id === 'webhooks.create' || id === 'webhooks.list') &&
			value &&
			typeof value === 'object' &&
			'data' in value
		) {
			const destinationOnly = (entry: unknown) => {
				if (!entry || typeof entry !== 'object') return entry;
				const { hmac_key, ...rest } = entry as Record<string, unknown>;
				if (typeof rest.destination === 'string') {
					const url = URL.parse(rest.destination);
					if (url?.password) {
						url.password = '***';
						rest.destination = url.href;
					}
				}
				return rest;
			};
			return {
				...value,
				data: Array.isArray(value.data)
					? value.data.map(destinationOnly)
					: destinationOnly(value.data),
			};
		}
		// Customer SQL aliases, request data and properties can have arbitrary names.
		return value;
	} catch (error) {
		if (
			error instanceof ApiError ||
			(error instanceof Error && error.message === 'Response too large')
		)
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
