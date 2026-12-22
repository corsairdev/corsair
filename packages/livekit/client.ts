import { createHmac } from 'node:crypto';
import { FileInputSchema, resolveFileInput, toFileOutput } from 'corsair/http';

function sign(key: string, apiId: string, video: object, sip?: object) {
	const now = Math.floor(Date.now() / 1000);
	const token = [
		{ alg: 'HS256', typ: 'JWT' },
		{ iss: apiId, nbf: now - 5, exp: now + 120, video, sip },
	]
		.map((v) => Buffer.from(JSON.stringify(v)).toString('base64url'))
		.join('.');
	return (
		token + '.' + createHmac('sha256', key).update(token).digest('base64url')
	);
}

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

class ResponseTooLarge extends Error {
	constructor() {
		super(
			'Response too large. The maximum is 128 MiB. Check the outcome before retrying a write.',
		);
	}
}
async function readBytes(response: Response) {
	const max = 128 * 1024 * 1024;
	if (Number(response.headers.get('content-length')) > max) {
		await response.body?.cancel().catch(() => undefined);
		throw new ResponseTooLarge();
	}
	const reader = response.body?.getReader();
	if (!reader) return Buffer.alloc(0);
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.byteLength;
			if (size > max) {
				await reader.cancel();
				throw new ResponseTooLarge();
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}
async function read(response: Response) {
	return (await readBytes(response)).toString('utf8');
}
const privateField =
	/^(?:authPassword|auth_password|password|apiKey|accessKey|secret|sessionToken|credentials|streamKey|stream_key|streamResults|stream|streamOutputs|webhooks|storage|pin|authToken|sasToken|accountKey|secretKey|__proto__|constructor|prototype)$/i;
const userMap =
	/^(?:metadata|tags|labels|attributes|properties|workflows|categories|preferences|custom_fields|customFields|variables|vars)$/;
function scrub(value: unknown): unknown {
	if (typeof value === 'string') {
		if (
			/https?:\/\/[^\s]{1,2048}(?:[?&](?:token|signature|access_token|X-Amz-Signature|X-Goog-Signature|sig|api_key|activation_code|join_token|jwt|key)=|\/(?:invite|activate|join|reset-password)\/)/i.test(
				value,
			)
		)
			return '[private link omitted]';
		if (
			/(?:one[- ]time (?:password|code)|verification code|activation code|login code|your otp)\D{0,18}\d{4,10}\b/i.test(
				value,
			)
		)
			return '[private code omitted]';
	}
	if (Array.isArray(value)) return value.map(scrub);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([k, v]) =>
					!privateField.test(k) ||
					v === null ||
					(typeof v !== 'object' && typeof v !== 'string'),
			)
			.map(([k, v]) => [k, userMap.test(k) ? v : scrub(v)]),
	);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	resolved: string,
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
			throw new Error('Invalid LiveKit path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const { key, apiId, baseUrl } = JSON.parse(resolved) as {
		key: string;
		apiId: string;
		baseUrl: string;
	};
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new Error('Invalid credential characters');
	const headers = new Headers({ Accept: 'application/json' });
	const server = new URL(
		(baseUrl.includes('://') ? baseUrl : 'https://' + baseUrl).replace(
			/^ws(s?):/i,
			'http$1:',
		),
	);
	if (
		server.username ||
		server.password ||
		/[\\@]/.test(baseUrl.split(/[?#]/)[0] ?? '') ||
		server.pathname !== '/' ||
		!(
			server.protocol === 'https:' ||
			(server.protocol === 'http:' &&
				['localhost', '127.0.0.1', '[::1]'].includes(server.hostname))
		)
	)
		throw new Error('Invalid LiveKit server');
	const url = new URL(server.origin + target);
	const permissions = id.startsWith('egress.')
		? { roomRecord: true }
		: id.startsWith('ingress.')
			? { ingressAdmin: true }
			: id === 'sip.transferParticipant'
				? { roomAdmin: true, room: args.roomName }
				: id.startsWith('sip.')
					? {}
					: id === 'rooms.list'
						? { roomList: true }
						: id === 'rooms.create' ||
								id === 'rooms.createWithPreset' ||
								id === 'rooms.remove'
							? { roomCreate: true }
							: {
									roomAdmin: true,
									room: args.room,
									destinationRoom: args.destinationRoom,
								};
	const sip = id.startsWith('sip.')
		? id.endsWith('Participant')
			? { call: true }
			: { admin: true }
		: undefined;
	headers.set('Authorization', 'Bearer ' + sign(key, apiId, permissions, sip));
	headers.set('Content-Type', 'application/json');
	const body = JSON.stringify(
		id === 'egress.downloadRecording' ? { egressId: args.egressId } : args,
	);
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: body,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'LiveKit connection failed.' +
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
			'LiveKit ' +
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
		if (route.empty && (!response.body || response.status === 204)) return null;
		if (route.empty) {
			const data = await read(response);
			if (!data.trim()) return null;
			return scrub(JSON.parse(data));
		}
		const text = await read(response);
		const value = JSON.parse(text);
		if (id === 'egress.downloadRecording') {
			const index = Number(args.index ?? 0);
			const location = value?.items?.find(
				(item: { egressId?: string }) => item.egressId === args.egressId,
			)?.fileResults?.[index]?.location;
			if (typeof location !== 'string' || !location.startsWith('https://'))
				throw new Error('No downloadable recording at that index');
			return recording(location);
		}
		const clean = scrub(value);
		if (
			id === 'ingress.create' &&
			value.streamKey &&
			clean &&
			typeof clean === 'object'
		)
			return { ...clean, streamKey: value.streamKey };
		return clean;
	} catch (error) {
		if (error instanceof ResponseTooLarge) throw error;
		return undefined;
	}
}
async function recording(location: string) {
	try {
		const got = await resolveFileInput(
			{ url: location },
			{ maxBytes: 128 * 1024 * 1024 },
		);
		return toFileOutput(got.bytes, got.contentType, {
			filename: got.filename,
			maxBytes: 128 * 1024 * 1024,
		});
	} catch (error) {
		if (error instanceof Error && /larger|limit|too large/i.test(error.message))
			throw new ResponseTooLarge();
		throw new Error('Could not download this recording from storage.');
	}
}
