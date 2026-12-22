import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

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
		const code = data.id;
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
		'addOn.create': ['credential_url'],
		'addOn.get': ['credential_url'],
		'addOn.getByApp': ['credential_url'],
		'addOn.list': ['credential_url'],
		'addOn.listByApp': ['credential_url'],
		'addOn.listByTeam': ['credential_url'],
		'addOn.listByUser': ['credential_url'],
		'addOn.remove': ['credential_url'],
		'addOn.update': ['credential_url'],
		'addOnAttachment.get': ['log_input_url'],
		'addOnAttachment.getByApp': ['log_input_url'],
		'addOnAttachment.list': ['log_input_url'],
		'addOnAttachment.listByAddOn': ['log_input_url'],
		'addOnAttachment.listByApp': ['log_input_url'],
		'appWebhook.create': ['authorization', 'secret'],
		'appWebhook.update': ['authorization', 'secret'],
		'build.create': ['output_stream_url'],
		'reviewApp.create': ['environment'],
		'appWebhook.get': ['authorization', 'secret'],
		'appWebhook.list': ['authorization', 'secret'],
		'appWebhook.remove': ['authorization', 'secret'],
		'build.cancel': ['output_stream_url'],
		'build.get': ['output_stream_url'],
		'build.list': ['output_stream_url'],
		'dyno.get': ['attach_url'],
		'dyno.list': ['attach_url'],
		'release.create': ['output_stream_url'],
		'release.get': ['output_stream_url'],
		'release.list': ['output_stream_url'],
	};
function omitCredentials(id: keyof typeof routes, value: unknown): unknown {
	function omit(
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
			throw new Error('Invalid Heroku path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://api.heroku.com' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('heroku', 'api_key');
	headers.set('Authorization', 'Bearer ' + key);
	headers.set(
		'Accept',
		id.startsWith('appWebhook.')
			? 'application/vnd.heroku+json; version=3.webhooks'
			: 'application/vnd.heroku+json; version=3',
	);
	if (typeof fields.range === 'string') {
		headers.set('Range', fields.range);
		fields.range = undefined;
	}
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
			'Heroku connection failed.' +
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
			'Heroku ' +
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
		const text = await read(response);
		const decoded: unknown = JSON.parse(text);
		if (
			id === 'build.getLog' ||
			id === 'release.getOutput' ||
			id === 'app.getLogs'
		)
			return readLog(id, decoded);
		if (id === 'configVar.listNames' || id === 'configVar.update') {
			if (!decoded || typeof decoded !== 'object' || Array.isArray(decoded))
				return undefined;
			return {
				names: Object.keys(
					id === 'configVar.update' ? (args.body as object) : decoded,
				),
			};
		}
		const safe = omitCredentials(id, decoded);
		if (id.startsWith('build.'))
			for (const item of Array.isArray(safe) ? safe : [safe]) {
				if (item?.source_blob && typeof item.source_blob.url === 'string')
					item.source_blob.url = item.source_blob.url.split(/[?#]/, 1)[0];
			}
		if (Array.isArray(safe))
			return {
				items: safe,
				nextRange: response.headers.get('Next-Range') ?? undefined,
			};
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

// Signed addresses are specific to the requested stream. Never send the Platform API token to them.
async function readLog(
	id: 'build.getLog' | 'release.getOutput' | 'app.getLogs',
	data: unknown,
) {
	const runtime = id === 'app.getLogs';
	const host = runtime
		? 'logplex.heroku.com'
		: id === 'build.getLog'
			? 'build-output.heroku.com'
			: 'release-output.heroku.com';
	const link: unknown =
		data && typeof data === 'object'
			? Reflect.get(data, runtime ? 'logplex_url' : 'output_stream_url')
			: undefined;
	if (typeof link !== 'string')
		throw new Error('Heroku log output is unavailable');
	try {
		const url = new URL(link);
		if (
			url.origin !== 'https://' + host ||
			url.username ||
			url.password ||
			!url.pathname.startsWith(runtime ? '/sessions/' : '/streams/')
		)
			throw new Error();
		const response = await fetch(url.href, {
			method: 'GET',
			headers: { Accept: 'text/plain' },
			credentials: 'omit',
			redirect: 'error',
			signal: AbortSignal.timeout(60000),
		});
		if (!response.ok) throw new Error();
		return await read(response);
	} catch (error) {
		if (error instanceof RangeError) throw error;
		throw new Error('Unable to retrieve Heroku log output');
	}
}
