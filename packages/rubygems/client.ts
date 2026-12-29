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
function decode(
	id: keyof typeof routes,
	body: string,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): unknown {
	if (routes[id].method === 'GET') return JSON.parse(body);
	// Test deliveries can echo the receiver's headers and body. Only keep
	// the documented receipt and discard the URL and relay diagnostics.
	const action =
		id === 'subscriptions.create'
			? 'created'
			: id === 'subscriptions.remove'
				? 'removed'
				: 'deployed';
	const target =
		args.gem_name === '*'
			? action === 'deployed'
				? 'gemcutter'
				: 'all gems'
			: args.gem_name;
	const expected =
		'Successfully ' + action + ' webhook for ' + target + ' to ' + args.url;
	if (body.split(/\r?\n/, 1)[0] !== expected) return undefined;
	return { action };
}

export async function send(
	key: string,
	id: keyof typeof routes,
	args: Record<string, unknown>,
): Promise<unknown> {
	const { method, auth, path } = routes[id];
	const fields = { ...args };
	const route = path.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (typeof value !== 'string' || !value || value === '.' || value === '..')
			throw new Error('Invalid RubyGems path');
		delete fields[name];
		return encodeURIComponent(value);
	});
	const url = new URL('https://rubygems.org' + route);
	const headers = new Headers({
		Accept: method === 'GET' ? 'application/json' : 'text/plain',
	});
	if (auth) {
		if (!key || /[^\x21-\x7e]/.test(key))
			throw new AuthMissingError('rubygems', 'api_key');
		headers.set('Authorization', key);
	}
	const params = new URLSearchParams();
	for (const [name, value] of Object.entries(fields))
		if (value !== undefined) params.set(name, String(value));
	if (method === 'GET') url.search = params.toString();
	else headers.set('Content-Type', 'application/x-www-form-urlencoded');
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: method === 'GET' ? undefined : params.toString(),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'RubyGems connection failed.' +
				(method === 'GET' ? '' : ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		const warning =
			id === 'subscriptions.fire' && response.status >= 500
				? 'The test may have reached the receiver. Check receipt before retrying.'
				: undefined;
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: warning ? { message: warning } : undefined,
			},
			'RubyGems ' +
				id +
				' failed (' +
				response.status +
				')' +
				(warning ? ' ' + warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		return decode(id, await read(response), args);
	} catch {
		return undefined;
	}
}
