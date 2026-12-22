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
		const code = data.code ?? data.type;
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
	/^(?:api_key|kube_?config|kubernetes_config|connection_?string|connection_?uri|connection_?url|database_?url|database_?uri|postgres_?url|redis_?url|mongodb_?uri|api_keys|private_key|root_password|password|authorization|__proto__|constructor|prototype|auth_token|user_env|system_env|database_role_password|client_secret_key|authorization_stripe_payment_intent_client_secret|credentials|secrets|env|envs|environment_variables|env_vars|config_files|git_credentials|registry_secret|docker_config|image_registry_secret|connection_uri|connection_string|access_token|refresh_token|client_secret|docker_auth)$/i;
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
export async function send(
	key: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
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
			throw new Error('Invalid Koyeb path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://app.koyeb.com' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('koyeb', 'api_key');
	headers.set('Authorization', 'Bearer ' + key);
	const body =
		id === 'apps.create'
			? { ...(fields.body as object), life_cycle: { delete_when_empty: false } }
			: fields.body;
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
			'Koyeb connection failed.' +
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
			'Koyeb ' +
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
		return scrub(JSON.parse(text));
	} catch (error) {
		if (error instanceof RangeError) {
			if (route.riskLevel === 'read') throw error;
			throw new RangeError(
				id + ': ' + error.message + '. Check the outcome before retrying.',
			);
		}
		if (route.riskLevel !== 'read')
			throw new Error(
				'Invalid or empty Koyeb ' +
					id +
					' response after HTTP ' +
					response.status +
					'. Check the outcome before retrying.',
			);
		return undefined;
	}
}
