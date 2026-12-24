import { AuthMissingError } from 'corsair/core';
import {
	ApiError,
	FileInputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { routes } from './endpoints/routes';

// Surface only the provider's short machine code. Error messages can echo credentials.
// Error bodies are untrusted. Only a checked string or numeric code can reach the caller.
// The route selects the JSON shape. Its schema validates this value before use.
type ErrorField = unknown;
function errorCode(text: string, credential: string) {
	try {
		const data: {
			code?: ErrorField;
			name?: ErrorField;
			error?: { code?: ErrorField };
		} = JSON.parse(text);
		const code = data.name ?? data.error?.code ?? data.code;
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
	return (await bytes(response)).toString('utf8');
}
async function bytes(response: Response) {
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
				throw new RangeError('Response too large (25 MiB limit)');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}

// Only these response paths contain provider credentials. Array entries follow the
// same contract. Do not search customer-defined maps, headers or text for secrets.
const credentialPaths: Partial<Record<keyof typeof routes, readonly string[]>> =
	{
		'network.listHotspotGuests': ['data.personalWifiPassword'],
		'network.getHotspotGuestDetails': ['personalWifiPassword'],
		'network.deleteVouchers': ['data.code', 'code', 'vouchers.code'],
		'network.listVouchers': ['data.code', 'code', 'vouchers.code'],
		'network.deleteVoucher': ['data.code', 'code', 'vouchers.code'],
		'network.getVoucherDetails': ['data.code', 'code', 'vouchers.code'],
		'network.listWifiBroadcasts': [
			'securityConfiguration.passphrase',
			'securityConfiguration.presharedKeys.passphrase',
			'securityConfiguration.password',
			'data.securityConfiguration.passphrase',
			'data.securityConfiguration.presharedKeys.passphrase',
			'data.securityConfiguration.password',
		],
		'network.createWifiBroadcast': [
			'securityConfiguration.passphrase',
			'securityConfiguration.presharedKeys.passphrase',
			'securityConfiguration.password',
			'data.securityConfiguration.passphrase',
			'data.securityConfiguration.presharedKeys.passphrase',
			'data.securityConfiguration.password',
		],
		'network.deleteWifiBroadcast': [
			'securityConfiguration.passphrase',
			'securityConfiguration.presharedKeys.passphrase',
			'securityConfiguration.password',
			'data.securityConfiguration.passphrase',
			'data.securityConfiguration.presharedKeys.passphrase',
			'data.securityConfiguration.password',
		],
		'network.getWifiBroadcastDetails': [
			'securityConfiguration.passphrase',
			'securityConfiguration.presharedKeys.passphrase',
			'securityConfiguration.password',
			'data.securityConfiguration.passphrase',
			'data.securityConfiguration.presharedKeys.passphrase',
			'data.securityConfiguration.password',
		],
		'network.updateWifiBroadcast': [
			'securityConfiguration.passphrase',
			'securityConfiguration.presharedKeys.passphrase',
			'securityConfiguration.password',
			'data.securityConfiguration.passphrase',
			'data.securityConfiguration.presharedKeys.passphrase',
			'data.securityConfiguration.password',
		],
		'protect.listArmProfiles': [
			'pin_code',
			'pin_codes',
			'data.pin_code',
			'data.pin_codes',
		],
		'protect.createArmProfile': [
			'pin_code',
			'pin_codes',
			'data.pin_code',
			'data.pin_codes',
		],
		'protect.setCurrentArmProfile': [
			'pin_code',
			'pin_codes',
			'data.pin_code',
			'data.pin_codes',
		],
		'protect.updateArmProfile': [
			'pin_code',
			'pin_codes',
			'data.pin_code',
			'data.pin_codes',
		],
		'protect.deleteArmProfile': [
			'pin_code',
			'pin_codes',
			'data.pin_code',
			'data.pin_codes',
		],
		'protect.getExternalArmProfiles': [
			'pin_code',
			'pin_codes',
			'data.pin_code',
			'data.pin_codes',
		],
		'protect.createAnExternalArmProfile': [
			'pin_code',
			'pin_codes',
			'data.pin_code',
			'data.pin_codes',
		],
		'protect.getAnExternalArmProfile': [
			'pin_code',
			'pin_codes',
			'data.pin_code',
			'data.pin_codes',
		],
		'protect.updateAnExternalArmProfile': [
			'pin_code',
			'pin_codes',
			'data.pin_code',
			'data.pin_codes',
		],
		'protect.deleteAnExternalArmProfile': [
			'pin_code',
			'pin_codes',
			'data.pin_code',
			'data.pin_codes',
		],
		'protect.armAnExternalArmProfile': [
			'pin_code',
			'pin_codes',
			'data.pin_code',
			'data.pin_codes',
		],
		'protect.disarmAnExternalArmProfile': [
			'pin_code',
			'pin_codes',
			'data.pin_code',
			'data.pin_codes',
		],
		'mobility.updateWiFiSettings': ['password', 'data.password'],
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
			throw new Error('Invalid UniFi path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://api.ui.com' + target);
	const headers = new Headers({
		Accept: 'media' in route ? route.media : 'application/json',
	});
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('unifi', 'api_key');
	headers.set('X-API-KEY', '' + key);
	const body = fields.body;
	fields.body = undefined;
	let payload: string | FormData | undefined;
	if (id === 'protect.uploadDeviceAssetFile') {
		const file = await resolveFileInput(FileInputSchema.parse(body), {
			maxBytes: 25 * 1024 * 1024,
		});
		const form = new FormData();
		form.append('file', file.file, file.filename);
		payload = form;
	} else if (body !== undefined) {
		headers.set('Content-Type', 'application/json');
		payload = JSON.stringify(body);
	}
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
			body: payload,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'UniFi connection failed.' +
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
			'UniFi ' +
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
		if ('media' in route) {
			const type = response.headers.get('content-type')?.split(';')[0];
			if (!type || !route.media.split(', ').includes(type))
				throw new Error('Unexpected image type');
			const file = await bytes(response);
			if (!file.length) throw new Error('Empty image');
			return toFileOutput(file, type, {
				maxBytes: 25 * 1024 * 1024,
				text: false,
			});
		}
		const text = await read(response);
		if (!text && route.empty) return null;
		// The server can send any JSON shape, including an invalid response.
		const decoded: unknown = JSON.parse(text);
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
