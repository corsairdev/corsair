import { toFileOutput } from 'corsair/http';

function server(value: string) {
	const invalid = new Error('Enter an HTTPS SigNoz URL without credentials.');
	if (/[\\\u0000-\u001f]/.test(value)) throw invalid;
	let u: URL;
	try {
		u = new URL(value);
	} catch {
		throw invalid;
	}
	if (
		u.username ||
		u.password ||
		!(
			u.protocol === 'https:' ||
			(u.protocol === 'http:' &&
				['localhost', '127.0.0.1', '[::1]'].includes(u.hostname))
		)
	)
		throw invalid;
	if (u.hostname.endsWith('.signoz.cloud')) return u.origin;
	return (
		u.origin +
		u.pathname
			.replace(
				/\/(?:home|dashboard|dashboards|infrastructure-monitoring|logs-explorer|traces|metrics|exceptions|messaging-queues|settings|traces-explorer|logs|metrics-explorer|services|alerts|api\/v\d+)(?:\/.*)?$/,
				'',
			)
			.replace(/\/+$/, '')
	);
}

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
			code?: ErrorField;
			error?: { code?: ErrorField };
		} = JSON.parse(text);
		const code = data.error?.code ?? data.code;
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
	return (await bytes(response)).toString('utf8');
}
async function bytes(response: Response) {
	if (!response.body) return Buffer.alloc(0);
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
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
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
	const { key, baseUrl } = JSON.parse(credential) as {
		key: string;
		baseUrl: string;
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
			throw new Error('Invalid Signoz path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL(server(baseUrl) + target);
	const headers = new Headers({
		Accept: id === 'logs.exportRaw' ? '*/*' : 'application/json',
	});
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('signoz', 'api_key');
	headers.set('SIGNOZ-API-KEY', '' + key);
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
			'Signoz connection failed.' +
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
			'Signoz ' +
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
		if (id === 'logs.exportRaw') {
			const jsonl = args.format === 'jsonl';
			return toFileOutput(
				await bytes(response),
				jsonl ? 'application/x-ndjson' : 'text/csv',
				{
					filename: jsonl ? 'export.jsonl' : 'export.csv',
					maxBytes: 25 * 1024 * 1024,
					text: false,
				},
			);
		}
		const text = await read(response);
		if (!text && route.empty) return null;
		// The server can send any JSON shape, including an invalid response.
		const decoded: unknown = JSON.parse(text);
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
