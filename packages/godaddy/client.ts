import { AuthMissingError } from 'corsair/core';
import { ApiError, toFileOutput } from 'corsair/http';
import { routes } from './endpoints/routes';

// Surface only the provider's short machine code. Error messages can echo credentials.
function errorCode(text: string, credential: string) {
	try {
		const data: {
			// The error code comes from unvalidated JSON and must be checked before display.
			code?: unknown;
			// Older error envelopes may put the code in name. Only scalar codes are safe to show.
			name?: unknown;
		} = JSON.parse(text);
		const code = data.code ?? data.name;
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
		'certificates.download': ['pems.privateKey'],
		'domains.get': ['authCode', 'authInfo', 'transferAuthCode'],
		'domainsV1.get': ['authCode', 'authInfo', 'transferAuthCode'],
		'domainsV1.list': ['authCode'],
		'domainsV2.get': ['authCode', 'authInfo', 'transferAuthCode'],
		'payments.create': ['callbackConfig.authentication.value'],
		'payments.get': ['callbackConfig.authentication.value'],
		'payments.list': ['items.callbackConfig.authentication.value'],
		'registrations.create': ['quoteToken'],
		'registrations.get': ['quoteToken'],
		'renewals.create': ['quoteToken'],
		'renewals.get': ['quoteToken'],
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
			throw new Error('Invalid GoDaddy path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://api.godaddy.com' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('godaddy', 'api_key');
	const classic = key.includes(':');
	if (id.startsWith('certificates.') && !classic)
		throw new Error(
			'Use a classic GoDaddy developer key and secret pair for ' + id,
		);
	if (classic && target.startsWith('/v3/'))
		throw new Error('GoDaddy Domains v3 requires a personal access token');
	headers.set('Authorization', (classic ? 'sso-key ' : 'Bearer ') + key);
	if (typeof fields.idempotencyKey === 'string') {
		headers.set('Idempotency-Key', fields.idempotencyKey);
		fields.idempotencyKey = undefined;
	}
	if (id === 'orders.execute') {
		headers.set('x-store-id', String(fields.storeIdHeader));
		fields.storeIdHeader = undefined;
	}
	const body = fields.body;
	if (
		id === 'zones.replaceRecord' &&
		body &&
		typeof body === 'object' &&
		'recordId' in body
	) {
		if (
			body.recordId !== undefined &&
			String(body.recordId) !== String(args.recordId)
		)
			throw new Error('Record ID in body does not match recordId');
		Reflect.deleteProperty(body, 'recordId');
	}
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		if (
			[
				'domains.list',
				'domains.suggest',
				'domainsV1.list',
				'domainsV1.getAgreement',
				'domainsV1.suggest',
				'domainsV2.get',
				'domainsV2.getUsage',
				'domainsV2.setNotificationPreferences',
			].includes(id) &&
			[
				'statuses',
				'lifecycleGroups',
				'includes',
				'statusGroups',
				'tlds',
				'sources',
				'types',
			].includes(k) &&
			Array.isArray(value)
		) {
			url.searchParams.set(k, value.join(','));
			continue;
		}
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
			'GoDaddy connection failed.' +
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
			'GoDaddy ' +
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
		const value = omitCredentials(id, JSON.parse(text));
		if (
			id === 'orders.execute' &&
			value &&
			typeof value === 'object' &&
			'errors' in value &&
			Array.isArray(value.errors) &&
			value.errors.length &&
			(!('data' in value) || value.data == null)
		) {
			const code = errorCode(
				JSON.stringify({ code: value.errors[0]?.extensions?.code }),
				key,
			);
			throw new ApiError(
				{ method, url: id },
				{
					status: code === ' UNAUTHENTICATED' ? 401 : 400,
					ok: false,
					statusText: 'Rejected',
					url: id,
					body: undefined,
				},
				'GoDaddy rejected ' + id + ' (HTTP 200)' + code,
			);
		}
		if (
			id === 'certificates.download' &&
			value &&
			typeof value === 'object' &&
			'pems' in value &&
			value.pems &&
			typeof value.pems === 'object'
		) {
			const pems = Object.fromEntries(
				Object.entries(value.pems)
					.filter(
						([name, body]) =>
							['certificate', 'root', 'intermediate', 'cross'].includes(name) &&
							typeof body === 'string',
					)
					.map(([name, body]) => [
						name,
						toFileOutput(Buffer.from(String(body)), 'application/x-pem-file', {
							filename: name + '.pem',
							includeContent: true,
							maxBytes: 25 * 1024 * 1024,
						}),
					]),
			);
			return { ...value, pems };
		}
		if (
			(id === 'domains.checkBulkAvailability' ||
				id === 'domainsV1.checkBulkAvailability') &&
			value &&
			typeof value === 'object'
		) {
			const items = Array.isArray(value)
				? value
				: 'items' in value
					? value.items
					: undefined;
			if (
				Array.isArray(items) &&
				items.length &&
				items.every((x) => x && typeof x === 'object' && x.error)
			)
				throw new Error('No domain results');
		}
		return value;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		if (error instanceof RangeError) {
			if (route.riskLevel === 'read') throw error;
			throw new RangeError(
				id + ': ' + error.message + '. Check the outcome before retrying.',
			);
		}
		return undefined;
	}
}
