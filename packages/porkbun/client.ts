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

// Provider responses can include configuration credentials. Strip them even
// in nested objects and undocumented fields before handing data to a caller.
const privateField =
	/^(?:root_password|authCode|authcode|auth_code|transferAuthCode|secretApiKey|secretapikey|securityCode|endpointSecret|signingSecret|secretKey|webhookSecret|url|authCode|transferCode|transfer_auth_code|privateKey|privateKeyPem|signingKey|passphrase|passwordGenerated|authorizationCode|webhookSecret|keySecret|apiSecret|connectionString|requestBody|responseBody|customHeaders|root_password|default_password|initial_password|rootPassword|passwords?|passwd|passphrase|credentials?|privateKey|user_data|userData|cloud_init|env|envs|environment_variables|environmentVariables|env_vars|secretapikey|database_url|connection_uri|connection_string|access_key|secret_access_key|token_value|kubeconfig|kube_config|ssh_private_key|apiKey|auth_code|authCode|recovery_codes|ssh_password|value_encrypted|signingSecret|docker_compose_raw|docker_compose|dockerfile|git_repository|git_ssh_command|basic_auth|auth_token|webhook_url|webhookUrl|api[_-]?key|access[_-]?token|auth[_-]?token|authorization|client[_-]?secret|secret|token|signing[_-]?(?:key|secret)|password|private[_-]?key|authorization_header|headers|webhook_secret|webhook_url|secret_key|api_secret|request_body|response_body|shareId|accessCode|shareToken|auth_secret|api_token|personal_access_token|__proto__|constructor|prototype|webhook_url|secret_key|environment_api_key|server_key|token_key)$/i;
// Sanitization visits scalars, arrays and objects before the endpoint schema validates the response.
function scrub(value: unknown, depth = 0): unknown {
	if (depth > 48) throw new Error('Response too deep');
	if (Array.isArray(value)) return value.map((v) => scrub(v, depth + 1));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([k]) => !privateField.test(k))
			.map(([k, x]) => [k, scrub(x, depth + 1)]),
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
			/^(?:\.|\.\.)$|[\\/?#%\u0000-\u001f]/.test(String(value))
		)
			throw new Error('Invalid Porkbun path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const connection: { key: string; secretApiKey: string } = JSON.parse(key);
	key = connection.key;
	const url = new URL('https://api.porkbun.com/api/json/v3' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('porkbun', 'api_key');
	headers.set('X-API-Key', '' + key);
	if (!/^[!-~]+$/.test(connection.secretApiKey))
		throw new AuthMissingError('porkbun', 'secret_api_key');
	headers.set('X-Secret-API-Key', connection.secretApiKey);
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
			'Porkbun connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Porkbun ' +
				id +
				' failed (' +
				response.status +
				')' +
				(route.riskLevel === 'read'
					? ''
					: '. Check the outcome before retrying.'),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		const text = await read(response);
		return scrub(JSON.parse(text));
	} catch {
		return undefined;
	}
}
