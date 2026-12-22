import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { maskDefinitions, mergeDefinition } from './definitions';
import { routes } from './endpoints/routes';

// Surface only the provider's short machine code. Error messages can echo credentials.
function errorCode(text: string, credential: string) {
	try {
		const data: {
			// The error code comes from unvalidated JSON and must be checked before display.
			code?: unknown;
			// The provider error type is used only after scalar validation.
			type?: unknown;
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

const credentialPaths: Partial<Record<keyof typeof routes, string[]>> = {
	'deployments.get': [
		'deployment.connection_string',
		'deployment.connection_uri',
	],
	'services.create': ['service.connection_string', 'service.connection_uri'],
	'services.get': ['service.connection_string', 'service.connection_uri'],
	'services.redeploy': [
		'deployment.connection_string',
		'deployment.connection_uri',
	],
	'services.update': ['service.connection_string', 'service.connection_uri'],
	'subscriptions.get': [
		'subscription.payment_failure.stripe_sdk.client_secret_key',
	],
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
	let body =
		id === 'apps.create'
			? { ...(fields.body as object), life_cycle: { delete_when_empty: false } }
			: fields.body;
	if (
		[
			'services.create',
			'servicePools.create',
			'services.update',
			'servicePools.update',
			'services.setImage',
			'services.setEnv',
		].includes(id)
	) {
		body = await mergeDefinition(id, String(args.id), body, async (path) => {
			const current = await fetch('https://app.koyeb.com' + path, {
				method: 'GET',
				headers,
				credentials: 'omit',
				redirect: 'manual',
				signal: AbortSignal.timeout(60000),
			}).catch(() => {
				throw new Error('Koyeb definition lookup failed. No changes sent.');
			});
			if (!current.ok)
				throw new ApiError(
					{ method: 'GET', url: id },
					{
						status: current.status,
						ok: false,
						statusText: 'Lookup failed',
						url: id,
						body: undefined,
					},
					'Koyeb definition lookup failed (' +
						current.status +
						'). No changes sent.',
					{ retryAfter: retryAfter(current) },
				);
			try {
				// Check the provider response shape before using the deployment definition.
				return JSON.parse(await read(current)) as unknown;
			} catch {
				throw new Error('Invalid live Koyeb definition. No changes sent.');
			}
		});
	}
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
		const result = omitCredentials(id, JSON.parse(text));
		maskDefinitions(result);
		return result;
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
