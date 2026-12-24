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
		'devices.getCellularSims': ['sims.apns.authentication.password'],
		'devices.updateCellularSims': ['sims.apns.authentication.password'],
		'wireless.listNetworkSsids': [
			'psk',
			'radiusServers.secret',
			'radiusAccountingServers.secret',
			'ldap.credentials.password',
			'activeDirectory.credentials.password',
		],
		'switch.getNetworkRoutingOspf': ['md5AuthenticationKey.passphrase'],
		'switch.updateNetworkRoutingOspf': ['md5AuthenticationKey.passphrase'],
		'wireless.getNetworkSsid': [
			'psk',
			'radiusServers.secret',
			'radiusAccountingServers.secret',
			'ldap.credentials.password',
			'activeDirectory.credentials.password',
		],
		'wireless.updateNetworkSsid': [
			'psk',
			'radiusServers.secret',
			'radiusAccountingServers.secret',
			'ldap.credentials.password',
			'activeDirectory.credentials.password',
		],
		'appliance.listNetworkSsids': ['psk', 'radiusServers.secret'],
		'appliance.getNetworkSsid': ['psk', 'radiusServers.secret'],
		'appliance.updateNetworkSsid': ['psk', 'radiusServers.secret'],
		'networks.getSettings': ['localStatusPage.authentication.password'],
		'networks.updateSettings': ['localStatusPage.authentication.password'],
		'wireless.getOrganizationSsidsProfiles': [
			'ssid.security.encryption.passphrase',
		],
		'wireless.updateOrganizationSsidsProfile': [
			'ssid.security.encryption.passphrase',
		],
		'switch.listNetworkAccessPolicies': [
			'radiusServers.secret',
			'radiusAccountingServers.secret',
		],
		'switch.getNetworkAccessPolicy': [
			'radiusServers.secret',
			'radiusAccountingServers.secret',
		],
		'switch.createNetworkAccessPolicy': [
			'radiusServers.secret',
			'radiusAccountingServers.secret',
		],
		'switch.updateNetworkAccessPolicy': [
			'radiusServers.secret',
			'radiusAccountingServers.secret',
		],
		'appliance.getDeviceUplinksSettings': [
			'interfaces.wan1.pppoe.authentication.password',
			'interfaces.wan1.transition.authentication.password',
			'interfaces.wan2.pppoe.authentication.password',
			'interfaces.wan2.transition.authentication.password',
			'interfaces.wan3.pppoe.authentication.password',
			'interfaces.wan3.transition.authentication.password',
		],
		'appliance.updateDeviceUplinksSettings': [
			'interfaces.wan1.pppoe.authentication.password',
			'interfaces.wan1.transition.authentication.password',
			'interfaces.wan2.pppoe.authentication.password',
			'interfaces.wan2.transition.authentication.password',
			'interfaces.wan3.pppoe.authentication.password',
			'interfaces.wan3.transition.authentication.password',
		],
	};
// gre.key identifies a traffic flow, not a credential (Meraki SSID schema).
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
			throw new Error('Invalid Meraki path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://api.meraki.com/api/v1' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('meraki', 'api_key');
	headers.set('Authorization', 'Bearer ' + key);
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(
				Array.isArray(value) ? k + '[]' : k,
				typeof item === 'object' ? JSON.stringify(item) : String(item),
			);
	}
	let response: Response;
	try {
		const request: RequestInit = {
			method,
			headers,
			body: body === undefined ? undefined : JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		};
		response = await fetch(url.toString(), request);
		// Dashboard can redirect the initial API call to the organization's shard.
		// Only change the origin. A Location header cannot choose a new operation or query.
		if ([301, 302, 307, 308].includes(response.status)) {
			const location = response.headers.get('location');
			if (location) {
				const shard = new URL(location, url);
				if (
					shard.protocol === 'https:' &&
					!shard.port &&
					!shard.username &&
					!shard.password &&
					/^(?:n[0-9]+|api-mp)\.meraki\.com$/.test(shard.hostname) &&
					shard.pathname === url.pathname &&
					shard.search === url.search
				) {
					await response.body?.cancel();
					response = await fetch(
						shard.origin + url.pathname + url.search,
						request,
					);
				}
			}
		}
	} catch {
		throw new Error(
			'Meraki connection failed.' +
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
			'Meraki ' +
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
		if (!text && route.empty) return null;
		// The server can send any JSON shape, including an invalid response.
		const decoded: unknown = JSON.parse(text);
		const result = omitCredentials(id, decoded);
		if ('paginated' in route) {
			const links = response.headers.get('link') ?? '';
			function cursor(rel: string, field: string) {
				for (const link of links.split(/,(?=\s*<)/)) {
					const entry = /<([^>]+)>;\s*rel="?([^"; ]+)/.exec(link);
					if (entry?.[2] === rel && entry[1])
						return new URL(entry[1], url).searchParams.get(field) ?? undefined;
				}
				return undefined;
			}
			return {
				items: result,
				next: cursor('next', 'startingAfter'),
				previous: cursor('prev', 'endingBefore'),
			};
		}
		return result;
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
