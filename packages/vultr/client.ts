import { AuthMissingError } from 'corsair/core';
import {
	ApiError,
	FileInputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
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
		const code = data.code ?? data.status;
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
	/^(?:api_key|kube_?config|kubernetes_config|connection_?string|connection_?uri|connection_?url|database_?url|database_?uri|postgres_?url|redis_?url|mongodb_?uri|private_key|root_password|password|authorization|__proto__|constructor|prototype|access_key|s3_credentials|s3_access_key|api_keys|connection_string|kube_config|ssl_cert_key|signed_url|upload_url|connection_password|credentials|token|password|pasword|default_password|user_data|userData|console_url|kvm|vnc_url|startup_script|s3_secret_key|access_key_id|kubeconfig|connection_uri|database_password|auth_key)$/i;
// Sanitization visits scalars, arrays and objects before the endpoint schema validates the response.
// These two Kafka endpoints can be ordinary service addresses or include database credentials.
function exposesPassword(key: string, value: unknown) {
	if (
		typeof value !== 'string' ||
		(key !== 'kafka_rest_uri' && key !== 'schema_registry_uri')
	)
		return false;
	try {
		return new URL(value).password.length > 0;
	} catch {
		return false;
	}
}
function scrub(value: unknown, depth = 0): unknown {
	if (depth > 48) throw new Error('Response too deep');
	if (Array.isArray(value)) return value.map((v) => scrub(v, depth + 1));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([k, v]) =>
					(!privateField.test(k) && !exposesPassword(k, v)) ||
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
			throw new Error('Invalid Vultr path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://api.vultr.com/v2' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('vultr', 'api_key');
	if (
		![
			'os.list',
			'applications.list',
			'applications.listVariables',
			'iso.listPublic',
			'objectStorage.listClusters',
			'objectStorage.listTiers',
			'objectStorage.listClusterTiers',
			'regions.list',
			'regions.listAvailablePlans',
			'plans.list',
			'plans.listBareMetal',
			'kubernetes.listVersions',
		].includes(id)
	)
		headers.set('Authorization', 'Bearer ' + key);
	const body = fields.body;
	if (
		id === 'tickets.create' &&
		body &&
		typeof body === 'object' &&
		'attachments' in body &&
		Array.isArray(body.attachments)
	) {
		const files = [];
		let remaining = 15 * 1024 * 1024;
		for (const attachment of body.attachments) {
			const file = await resolveFileInput(
				FileInputSchema.parse(attachment.file),
				{ maxBytes: remaining },
			);
			remaining -= file.bytes.length;
			files.push({
				filename: attachment.filename ?? file.filename,
				file: Buffer.from(file.bytes).toString('base64'),
			});
		}
		body.attachments = files;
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
			'Vultr connection failed.' +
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
			'Vultr ' +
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
		// The outer API key envelope contains resource IDs. Only its inner api_key is secret.
		if (decoded && typeof decoded === 'object') {
			if (
				id === 'users.listApiKeys' &&
				'api_keys' in decoded &&
				Array.isArray(decoded.api_keys)
			)
				return { api_keys: scrub(decoded.api_keys) };
			if (
				id === 'users.getApiKey' &&
				'api_key' in decoded &&
				decoded.api_key &&
				typeof decoded.api_key === 'object'
			)
				return { api_key: scrub(decoded.api_key) };
		}
		const safe = scrub(decoded);
		if (
			id === 'tickets.getReplyAttachment' &&
			safe &&
			typeof safe === 'object' &&
			'attachment' in safe &&
			safe.attachment
		) {
			const values = Array.isArray(safe.attachment)
				? safe.attachment
				: [safe.attachment];
			return {
				...safe,
				attachment: values.map((a) => ({
					...a,
					file: toFileOutput(
						Buffer.from(a.file, 'base64'),
						a.content_type ?? a.context_type,
						{
							filename: a.filename,
							includeContent: true,
							maxBytes: 25 * 1024 * 1024,
						},
					),
				})),
			};
		}

		if (id === 'instances.create' || id === 'bareMetals.create') {
			const restore = (original: unknown, clean: unknown) => {
				if (
					original &&
					clean &&
					typeof original === 'object' &&
					typeof clean === 'object' &&
					'default_password' in original &&
					typeof original.default_password === 'string'
				)
					Object.assign(clean, { default_password: original.default_password });
			};
			restore(decoded, safe);
			if (
				decoded &&
				safe &&
				typeof decoded === 'object' &&
				typeof safe === 'object'
			)
				for (const name of ['instance', 'bare_metal', 'baremetal'])
					restore(Reflect.get(decoded, name), Reflect.get(safe, name));
		}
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
