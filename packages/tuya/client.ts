import { createHash, createHmac, randomUUID } from 'node:crypto';
import { setTimeout as sleep } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { failure, personalFailure } from './error-handlers';

// Tuya's data centers have distinct signing endpoints. Never accept an arbitrary origin.
const origins = new Map([
	['cn', 'https://openapi.tuyacn.com'],
	['us', 'https://openapi.tuyaus.com'],
	['us-east', 'https://openapi-ueaz.tuyaus.com'],
	['eu', 'https://openapi.tuyaeu.com'],
	['eu-west', 'https://openapi-weaz.tuyaeu.com'],
	['in', 'https://openapi.tuyain.com'],
	['sg', 'https://openapi-sg.iotbing.com'],
]);
const regionNames = new Map([
	['china', 'cn'],
	['western america', 'us'],
	['eastern america', 'us-east'],
	['central europe', 'eu'],
	['western europe', 'eu-west'],
	['india', 'in'],
	['singapore', 'sg'],
]);
const field = z
	.string()
	.trim()
	.regex(/^[!-~]+$/);
export const credentials = z.object({
	secret: field,
	clientId: field,
	region: z.string().trim().toLowerCase().min(1),
});
type Project = z.infer<typeof credentials>;
// The two letters after "sk-" name the data center a personal key belongs to.
const personalRegions = new Map([
	['AY', 'cn'],
	['AZ', 'us'],
	['UE', 'us-east'],
	['EU', 'eu'],
	['WE', 'eu-west'],
	['IN', 'in'],
	['SG', 'sg'],
]);
/** A key someone makes for their own app account at tuya.ai. A project's Access Secret never starts with "sk-". */
export function isPersonalKey(key: string) {
	return key.startsWith('sk-');
}
export type Request = {
	path: string;
	method?: 'POST' | 'PUT' | 'DELETE';
	query?: Record<string, string | number | boolean | undefined>;
	body?: object;
	/** What to do when it isn't known whether Tuya acted. Device commands have their own. */
	unsure?: string;
	/** A read that Tuya takes as a POST, so it is safe to send again. */
	reads?: true;
};

function decode(key: string) {
	try {
		return credentials.parse(JSON.parse(key));
	} catch {
		throw new AuthMissingError('tuya', 'api_key');
	}
}

function sha256(data: string) {
	return createHash('sha256').update(data).digest('hex');
}

function retryDelay(value: string | null) {
	if (!value) return undefined;
	const delay = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

const responseSchema = z.object({
	success: z.boolean(),
	code: z.union([z.number(), z.string()]).optional(),
	error_code: z.string().optional(),
	// Only the caller knows whether to validate a token, a device list or an action result.
	result: z.unknown().optional(),
});

function encodeRequest(request: Request) {
	// Sign the decoded query. Tuya verifies the literal "=" padding on log cursors.
	const entries = Object.entries(request.query ?? {})
		.filter(([, v]) => v !== undefined)
		.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
	const withQuery = (encode: (value: string) => string) =>
		request.path +
		(entries.length
			? '?' + entries.map(([k, v]) => k + '=' + encode(String(v))).join('&')
			: '');
	const path = withQuery((v) => v);
	const wirePath = withQuery((v) =>
		encodeURIComponent(v).replaceAll('%2C', ','),
	);
	const body = request.body ? JSON.stringify(request.body) : '';
	const method: 'GET' | 'POST' | 'PUT' | 'DELETE' =
		request.method ?? (body ? 'POST' : 'GET');
	return { path, wirePath, body, method, unsure: request.unsure };
}
type Wire = ReturnType<typeof encodeRequest>;

async function signedRequest(
	project: Project,
	origin: string,
	request: Request,
	token = '',
) {
	const { clientId, secret } = project;
	const wire = encodeRequest(request);
	const { path, body, method } = wire;
	const t = String(Date.now());
	const nonce = randomUUID().replaceAll('-', '');
	const canonical = [method, sha256(body), '', path].join('\n');
	const sign = createHmac('sha256', secret)
		.update(clientId + token + t + nonce + canonical)
		.digest('hex')
		.toUpperCase();
	return dispatch(
		origin,
		wire,
		{
			client_id: clientId,
			sign,
			sign_method: 'HMAC-SHA256',
			t,
			nonce,
			...(token ? { access_token: token } : {}),
		},
		failure,
	);
}

async function dispatch(
	origin: string,
	{ wirePath, body, method, unsure }: Wire,
	headers: Record<string, string>,
	explain: (code: number) => readonly [number, string],
) {
	const caution =
		method !== 'GET'
			? ' Check device status before sending another command.'
			: '';
	let response: Response;
	try {
		response = await fetch(origin + wirePath, {
			method,
			body: body || undefined,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(20000),
			headers: { ...headers, 'Content-Type': 'application/json' },
		});
	} catch {
		throw new Error('Tuya request failed.' + (unsure ?? caution));
	}
	const parsed = responseSchema.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!response.ok || !parsed.success || !parsed.data.success) {
		const raw = parsed.success
			? (parsed.data.code ?? parsed.data.error_code)
			: undefined;
		// Renaming a missing device is the one route documented to answer with a name instead of a number.
		const listed = raw === 'DEVICE_NOT_EXIST_V2' ? 40000901 : raw;
		const code = /^\d{1,9}$/.test(String(listed)) ? Number(listed) : undefined;
		// With a code, Tuya said no. Without one, it may have acted.
		const known = code !== undefined;
		const [status, message] =
			code === undefined
				? ([502, 'Invalid Tuya response.'] as const)
				: explain(code);
		const reason =
			code !== undefined
				? 'Tuya ' + code + '. ' + message
				: response.ok
					? message
					: 'Tuya returned HTTP ' + response.status + '.';
		// The raw request carries signed headers, and failures can echo credentials and device data.
		throw new ApiError(
			{ url: origin, method },
			{
				url: origin,
				status: response.ok ? status : response.status,
				ok: false,
				statusText: 'Tuya request failed',
				body: { code },
			},
			reason + (unsure === undefined ? caution : known ? '' : unsure),
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	return parsed.data.result;
}

const tokenSchema = z.object({
	access_token: field,
	expire_time: z.number().positive(),
});
type Token = { value: string; expires: number };
const cache = new Map<string, Promise<Token>>();

async function exchange(project: Project, origin: string): Promise<Token> {
	const started = Date.now();
	const result = await signedRequest(project, origin, {
		path: '/v1.0/token',
		query: { grant_type: 1 },
	});
	const parsed = tokenSchema.safeParse(result);
	if (!parsed.success) throw new Error('Invalid Tuya token response.');
	return {
		value: parsed.data.access_token,
		expires: started + (parsed.data.expire_time - 60) * 1000,
	};
}

// Concurrent calls for one project share a token exchange, including during refresh.
async function accessToken(
	id: string,
	project: Project,
	origin: string,
): Promise<Token> {
	const previous = cache.get(id);
	if (previous) {
		const token = await previous;
		if (token.expires > Date.now()) return token;
		if (cache.get(id) !== previous) return accessToken(id, project, origin);
	}
	if (cache.size >= 128) {
		const oldest = cache.keys().next().value;
		if (oldest) cache.delete(oldest);
	}
	const pending = exchange(project, origin);
	cache.set(id, pending);
	try {
		return await pending;
	} catch (error) {
		if (cache.get(id) === pending) cache.delete(id);
		throw error;
	}
}

// Longer than this and the caller should hear about it instead of waiting.
const LONGEST_WAIT = 5000;
/** How long to wait before a refused read is worth repeating, or undefined when it isn't. */
function waitFor(error: ApiError, attempt: number) {
	const code = error.body?.code;
	// 1199 is what Tuya sends in practice, and its docs name 429. A gateway may send no code.
	if (error.status !== 429 || ![1199, 429, undefined].includes(code))
		return undefined;
	// Spread out calls that were refused together.
	const wait = (error.retryAfter ?? attempt * 1000) + Math.random() * 1000;
	return wait <= LONGEST_WAIT + 1000 ? wait : undefined;
}
async function sendPersonal(key: string, request: Request) {
	const region = personalRegions.get(key.slice(3, 5).toUpperCase());
	const origin = region && origins.get(region);
	if (!origin || !/^sk-[a-z]{2}[a-z0-9]+$/i.test(key))
		throw new AuthMissingError(
			'tuya',
			'api_key',
			'[auth-missing:tuya:api_key] This is not a complete Tuya personal key. Copy it again from tuya.ai.',
		);
	const wire = encodeRequest(request);
	const attempt = () =>
		dispatch(origin, wire, { Authorization: 'Bearer ' + key }, personalFailure);
	// Tuya refuses more than about six calls a second. Reading several devices at
	// once gets there, so a read waits its turn. A command is never repeated.
	const reads = wire.method === 'GET' || request.reads;
	for (const turn of reads ? [1, 2] : []) {
		try {
			return await attempt();
		} catch (error) {
			const wait = error instanceof ApiError ? waitFor(error, turn) : undefined;
			if (wait === undefined) throw error;
			await sleep(wait);
		}
	}
	return attempt();
}

export async function send(key: string, request: Request) {
	if (isPersonalKey(key)) return sendPersonal(key, request);
	const project = decode(key);
	const region = project.region.replace(/ data center$/, '');
	const origin = origins.get(regionNames.get(region) ?? region);
	if (!origin)
		throw new AuthMissingError(
			'tuya',
			'region',
			'Use a Tuya data center name or cn, us, us-east, eu, eu-west, in or sg.',
		);
	const id = sha256(JSON.stringify([origin, project.clientId, project.secret]));
	const token = await accessToken(id, project, origin);
	const used = cache.get(id);
	try {
		return await signedRequest(project, origin, request, token.value);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			![1010, 1011, 1012].includes(error.body?.code)
		)
			throw error;
		if (cache.get(id) === used) cache.delete(id);
		if (request.method || request.body) throw error;
		const fresh = await accessToken(id, project, origin);
		return signedRequest(project, origin, request, fresh.value);
	}
}
