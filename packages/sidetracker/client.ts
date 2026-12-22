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
				throw new Error('Response too large');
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
	key: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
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
			throw new Error('Invalid Sidetracker path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});

	const url = new URL('https://app.sidetracker.io' + target);
	const headers = new Headers({ Accept: 'application/json' });
	key = key.replace(/^(?:Token|Bearer) +/i, '');
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('sidetracker', 'api_key');
	headers.set('Authorization', key);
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

	// https://sidetracker.io/api-quick-start/ uses the raw key.
	// https://app.sidetracker.io/api/schema specifies Token. Only an explicit
	// login refusal permits a second attempt, including for a write.
	const payload = body === undefined ? undefined : JSON.stringify(body);
	const issue = async (auth: Headers) => {
		try {
			return await fetch(url.toString(), {
				method,
				headers: auth,
				body: payload,
				redirect: 'manual',
				credentials: 'omit',
				signal: AbortSignal.timeout(180000),
			});
		} catch {
			throw new Error(
				'Sidetracker connection failed.' +
					(route.riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
		}
	};
	let response = await issue(headers);
	let failure = response.ok ? undefined : await readFailure(response);
	if (
		response.status === 403 &&
		failure &&
		typeof failure === 'object' &&
		Object.keys(failure).length === 1 &&
		'detail' in failure &&
		failure.detail === 'No such organization'
	) {
		const alternate = new Headers(headers);
		alternate.set('Authorization', 'Token ' + key);
		response = await issue(alternate);
		failure = response.ok ? undefined : await readFailure(response);
	}
	if (!response.ok) {
		const code = providerCode(failure, key, headers);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Sidetracker ' +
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
		const bytes = await read(response);
		const text = bytes.toString('utf8');
		if (response.status === 204 && !text) return null;
		if (!text && route.riskLevel !== 'read') return null;
		const data: unknown = JSON.parse(text);
		if (
			data &&
			typeof data === 'object' &&
			'status' in data &&
			data.status === 'error'
		)
			throw new ApiError(
				{ method, url: id },
				{
					status: 400,
					ok: false,
					statusText: 'Rejected',
					url: id,
					body: undefined,
				},
				'Sidetracker rejected ' + id,
			);
		return data;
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
	if (!/^[A-Za-z0-9_.:-]{1,96}$/.test(token) || token.includes(key)) return;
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
async function readFailure(response: Response): Promise<unknown> {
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
		return JSON.parse(Buffer.concat(parts).toString('utf8'));
	} catch {
		return;
	} finally {
		reader.releaseLock();
	}
}
