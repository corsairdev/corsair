import { downloadPublicFile, toFileOutput } from 'corsair/http';

async function getFile(
	id: string,
	data: {
		expiring_raw_log_url?: string;
		data?: { expiring_download_url?: string; title?: string };
	},
) {
	const log = id === 'builds.downloadLog';
	const link = log
		? data.expiring_raw_log_url
		: data.data?.expiring_download_url;
	if (!link)
		throw new Error('Bitrise did not return a temporary download URL.');
	const maxBytes = 128 * 1024 * 1024;
	const file = await downloadPublicFile(link, {
		maxBytes,
		httpsOnly: true,
		timeoutMs: 120000,
	}).catch((error: Error) => {
		if (
			error instanceof RangeError ||
			/exceed|too large|larger than/i.test(error.message)
		)
			throw new RangeError('Response too large (128 MiB limit)');
		throw new Error('Bitrise download failed. Request a fresh file.');
	});
	return toFileOutput(file.bytes, log ? 'text/plain' : file.contentType, {
		maxBytes,
		filename: log
			? 'build.log'
			: (file.filename ?? data.data?.title ?? 'artifact'),
		text: log,
	});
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
			error_code?: ErrorField;
			code?: ErrorField;
			error?: { code?: ErrorField };
		} = JSON.parse(text);
		const code = data.error_code ?? data.error?.code ?? data.code;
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
		'builds.listArchivedBuilds': [
			'data.build_artifacts.public_page_token',
			'data.original_build_params.environments.value',
			'data.original_build_params.secrets.value',
		],
		'certificates.list': ['data.certificate_password'],
		'certificates.delete': ['data.certificate_password'],
		'certificates.update': ['data.certificate_password'],
		'builds.list': [
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
			'data.original_build_params.environments.value',
			'data.original_build_params.secrets.value',
		],
		'builds.trigger': [
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'builds.get': [
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
			'data.original_build_params.environments.value',
			'data.original_build_params.secrets.value',
		],
		'builds.abort': [
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'artifacts.list': [
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'artifacts.get': [
			'data.expiring_download_url',
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'artifacts.delete': [
			'data.expiring_download_url',
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'artifacts.update': [
			'data.expiring_download_url',
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'builds.getLog': [
			'expiring_raw_log_url',
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'builds.getLogSummary': [
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'builds.rebuild': [
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'builds.getTestCases': [
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'builds.getTestResults': [
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'setup.finish': ['build_trigger_token'],
		'webhooks.list': ['data.headers', 'headers', 'data.url', 'url'],
		'webhooks.create': ['data.headers', 'headers', 'data.url', 'url'],
		'webhooks.update': ['data.headers', 'headers', 'data.url', 'url'],
		'webhooks.delete': ['data.headers', 'headers', 'data.url', 'url'],
		'webhooks.redeliver': ['data.headers', 'headers', 'data.url', 'url'],
		'pipelines.list': [
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'pipelines.get': [
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'pipelines.abort': [
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'pipelines.rebuild': [
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'secrets.list': [
			'value',
			'data.value',
			'secrets.value',
			'data.secrets.value',
		],
		'secrets.create': [
			'value',
			'data.value',
			'secrets.value',
			'data.secrets.value',
		],
		'secrets.get': [
			'value',
			'data.value',
			'secrets.value',
			'data.secrets.value',
		],
		'secrets.delete': [
			'value',
			'data.value',
			'secrets.value',
			'data.secrets.value',
		],
		'secrets.update': [
			'value',
			'data.value',
			'secrets.value',
			'data.secrets.value',
		],
		'builds.listAll': [
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
			'data.original_build_params.environments.value',
			'data.original_build_params.secrets.value',
		],
		'builds.getAiSummary': [
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'secrets.listOrganizationSecrets': [
			'value',
			'data.value',
			'secrets.value',
			'data.secrets.value',
		],
		'secrets.createOrganizationSecret': [
			'value',
			'data.value',
			'secrets.value',
			'data.secrets.value',
		],
		'secrets.deleteOrganizationSecret': [
			'value',
			'data.value',
			'secrets.value',
			'data.secrets.value',
		],
		'secrets.updateOrganizationSecret': [
			'value',
			'data.value',
			'secrets.value',
			'data.secrets.value',
		],
		'pipelines.listAll': [
			'environments.value',
			'secrets.value',
			'data.environments.value',
			'data.secrets.value',
			'data.trigger_params.environments.value',
			'data.trigger_params.secrets.value',
			'data.build_params.environments.value',
			'data.build_params.secrets.value',
			'trigger_params.environments.value',
			'trigger_params.secrets.value',
			'build_params.environments.value',
			'build_params.secrets.value',
		],
		'keystores.list': [
			'data.exposed_meta_datastore.PASSWORD',
			'data.exposed_meta_datastore.PRIVATE_KEY_PASSWORD',
		],
		'keystores.delete': [
			'data.exposed_meta_datastore.PASSWORD',
			'data.exposed_meta_datastore.PRIVATE_KEY_PASSWORD',
		],
		'files.list': [
			'data.exposed_meta_datastore.PASSWORD',
			'data.exposed_meta_datastore.PRIVATE_KEY_PASSWORD',
		],
		'files.delete': [
			'data.exposed_meta_datastore.PASSWORD',
			'data.exposed_meta_datastore.PRIVATE_KEY_PASSWORD',
		],
		'files.update': [
			'data.exposed_meta_datastore.PASSWORD',
			'data.exposed_meta_datastore.PRIVATE_KEY_PASSWORD',
		],
		'secrets.getOrganizationSecret': [
			'value',
			'data.value',
			'secrets.value',
			'data.secrets.value',
		],
		'webhooks.listDeliveries': [
			'request_headers',
			'data.request_headers',
			'request_url',
			'data.request_url',
			'request_payload',
			'data.request_payload',
			'response_body',
			'data.response_body',
			'response_headers',
			'data.response_headers',
		],
		'webhooks.getDelivery': [
			'request_headers',
			'data.request_headers',
			'request_url',
			'data.request_url',
			'request_payload',
			'data.request_payload',
			'response_body',
			'data.response_body',
			'response_headers',
			'data.response_headers',
		],
	};
// Credential removal runs on unvalidated replies before the operation schema is known.
function omitCredentials(id: keyof typeof routes, value: unknown): unknown {
	function omit(
		// A credential path may traverse arrays, objects or a scalar leaf.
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
	credential: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	// The serializer handles the distinct input object of each operation.
	args: Record<string, unknown>,
	// The caller selects the response schema after the transport returns.
): Promise<unknown> {
	const key = credential;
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
			throw new Error('Invalid Bitrise path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://api.bitrise.io/v0.1' + target);
	const yaml = id === 'configuration.get' || id === 'builds.getConfig';
	const headers = new Headers({
		Accept: yaml ? 'text/plain' : 'application/json',
	});
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('bitrise', 'api_key');
	headers.set('Authorization', '' + key);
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
			'Bitrise connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (id === 'configuration.validate' && response.status === 422) {
		const result = await read(response);
		try {
			const { message } = JSON.parse(result);
			if (typeof message === 'string') return { errors: [message], message };
		} catch {}
		throw new Error('Bitrise rejected the configuration without a reason.');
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
			'Bitrise ' +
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
		if (yaml) return text;
		if (!text && route.empty) return null;
		// The server can send any JSON shape, including an invalid response.
		const decoded: unknown = JSON.parse(text);
		if (id === 'artifacts.download' || id === 'builds.downloadLog')
			return getFile(id, JSON.parse(text));
		if (
			id === 'webhooks.list' ||
			id === 'webhooks.create' ||
			id === 'webhooks.update'
		) {
			const payload = decoded as { data?: object | object[] };
			for (const record of Array.isArray(payload.data)
				? payload.data
				: [payload.data]) {
				if (
					record &&
					'url' in record &&
					typeof record.url === 'string' &&
					URL.canParse(record.url)
				)
					Object.assign(record, {
						destinationHost: new URL(record.url).hostname,
					});
			}
		}
		return omitCredentials(id, decoded);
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
