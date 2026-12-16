import { createHash } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

export const ADOBEPDFSERVICES_API_BASE = 'https://pdf-services.adobe.io';
export const ADOBEPDFSERVICES_UPLOAD_MAX_BYTES = 25 * 1024 * 1024;
const FRAME_TIMEOUT_MS = 60_000;

export type AdobeRegion = 'ue1' | 'ew1';
export type AdobeCredentials = {
	clientId: string;
	clientSecret: string;
	region: AdobeRegion;
};
type CallContext = { key: string; options: object; tenantId?: string };
type AdobeRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	body?: unknown;
};

const bases: Record<AdobeRegion, string> = {
	ue1: ADOBEPDFSERVICES_API_BASE,
	ew1: 'https://pdf-services-ew1.adobe.io',
};

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
) {
	try {
		return (await getter())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

function credentialsFor(ctx: CallContext): AdobeCredentials {
	if (!ctx.key) throw new AuthMissingError('adobepdfservices', 'api_key');
	return JSON.parse(ctx.key) as AdobeCredentials;
}

function retryDelay(headers: Headers) {
	const value = headers.get('Retry-After');
	const delay = value && /^\d+$/.test(value) ? Number(value) * 1000 : undefined;
	return Number.isSafeInteger(delay) ? delay : undefined;
}

const failure = z.object({
	code: z
		.string()
		.regex(/^[A-Z_][A-Z_0-9]{2,49}$/)
		.optional(),
	error_code: z
		.string()
		.regex(/^[A-Z_][A-Z_0-9]{2,49}$/)
		.optional(),
});

async function readJson(
	response: Response,
	acceptMissing = false,
): Promise<unknown> {
	const body = await response.text().catch((error: unknown) => {
		if (acceptMissing || !response.ok) return '';
		throw error;
	});
	if (!body.trim()) return undefined;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function statusError(
	method: AdobeRequest['method'],
	route: string,
	response: Response,
	body: unknown,
) {
	const detail = failure.safeParse(body);
	const code = detail.success
		? (detail.data.code ?? detail.data.error_code)
		: undefined;
	return new ApiError(
		{ method, url: route },
		{
			url: route,
			ok: false,
			status: response.status,
			statusText: '',
			body: code ? { code } : undefined,
		},
		`Adobe PDF Services HTTP ${response.status}${code ? ` (${code})` : ''}`,
		{ retryAfter: retryDelay(response.headers) },
	);
}

const tokenResponse = z.object({
	access_token: z.string().trim().min(1),
	expires_in: z
		.union([z.number(), z.string().regex(/^\d+$/)])
		.transform(Number),
});
type Token = { value: string; expiresAt: number };
const tokensByIntegration = new WeakMap<object, Map<string, Promise<Token>>>();

async function mint(credentials: AdobeCredentials): Promise<Token> {
	const response = await fetch(`${bases[credentials.region]}/token`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			Accept: 'application/json',
		},
		body: new URLSearchParams({
			client_id: credentials.clientId,
			client_secret: credentials.clientSecret,
		}),
		redirect: 'manual',
		signal: AbortSignal.timeout(FRAME_TIMEOUT_MS),
	});
	const result = await readJson(response);
	if (!response.ok) throw statusError('POST', '/token', response, result);
	const decoded = tokenResponse.safeParse(result);
	if (
		!decoded.success ||
		!Number.isSafeInteger(decoded.data.expires_in) ||
		decoded.data.expires_in <= 0
	) {
		throw new Error(
			'Adobe PDF Services token exchange returned an invalid token response',
		);
	}
	return {
		value: decoded.data.access_token,
		expiresAt:
			Date.now() + Math.min(decoded.data.expires_in, 86_400) * 1000 - 30_000,
	};
}

async function accessToken(
	ctx: CallContext,
	credentials: AdobeCredentials,
	invalid?: string,
) {
	let cache = tokensByIntegration.get(ctx.options);
	if (!cache) {
		cache = new Map();
		tokensByIntegration.set(ctx.options, cache);
	}
	const id = createHash('sha256')
		.update(JSON.stringify([ctx.tenantId, credentials]))
		.digest('hex');
	const previous = cache.get(id);
	if (previous) {
		const saved = await previous;
		if (saved.expiresAt > Date.now() && saved.value !== invalid)
			return saved.value;
		const latest = cache.get(id);
		if (latest && latest !== previous) return (await latest).value;
	}
	const flight = mint(credentials);
	if (cache.size >= 128) {
		const oldest = cache.keys().next().value;
		if (oldest) cache.delete(oldest);
	}
	cache.set(id, flight);
	try {
		return (await flight).value;
	} catch (error) {
		if (cache.get(id) === flight) cache.delete(id);
		throw error;
	}
}

export async function makeAdobePdfServicesRequest(
	ctx: CallContext,
	request: AdobeRequest,
): Promise<{
	body: unknown;
	status: number;
	headers: Headers;
	origin: string;
}> {
	const credentials = credentialsFor(ctx);
	const base = bases[credentials.region];
	const send = (token: string) =>
		fetch(base + request.path, {
			method: request.method,
			headers: {
				Accept: 'application/json',
				Authorization: `Bearer ${token}`,
				'X-API-Key': credentials.clientId,
				...(request.body === undefined
					? {}
					: { 'Content-Type': 'application/json' }),
			},
			body:
				request.body === undefined ? undefined : JSON.stringify(request.body),
			redirect: 'manual',
			signal: AbortSignal.timeout(FRAME_TIMEOUT_MS),
		});
	const token = await accessToken(ctx, credentials);
	let response = await send(token);
	if (response.status === 401) {
		await response.body?.cancel().catch(() => undefined);
		response = await send(await accessToken(ctx, credentials, token));
	}
	const body = await readJson(response, request.method !== 'GET');
	if (!response.ok)
		throw statusError(request.method, request.path, response, body);
	return {
		body,
		status: response.status,
		headers: response.headers,
		origin: base,
	};
}

const adobeAsset = z.object({
	assetID: z
		.string()
		.regex(/^urn:aaid:[A-Za-z0-9:_-]+$/)
		.optional(),
	uploadUri: z.string().optional(),
	downloadUri: z.string().optional(),
	type: z.string().optional(),
	size: z.number().int().nonnegative().optional(),
});

function storageUrl(uri: string | undefined): URL {
	try {
		const url = new URL(uri ?? '');
		if (
			url.protocol === 'https:' &&
			!url.port &&
			!url.username &&
			!url.password &&
			!url.hash &&
			/^dcplatformstorageservice-prod-(?:us-east-1|eu-west-1)\.s3(?:-accelerate|[.-](?:us-east-1|eu-west-1))?\.amazonaws\.com$/.test(
				url.hostname,
			)
		)
			return url;
	} catch {
		// A storage URL can contain a credential. Never include it in an error.
	}
	throw new Error('Adobe returned an invalid storage URL');
}

async function storageRequest(url: URL, init?: RequestInit) {
	const response = await fetch(url, {
		...init,
		redirect: 'manual',
		signal: AbortSignal.timeout(FRAME_TIMEOUT_MS),
	}).catch(() => {
		throw new Error('Adobe storage transfer failed');
	});
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		throw new Error(`Adobe storage transfer failed (HTTP ${response.status})`);
	}
	return response;
}

export async function uploadAdobeAsset(
	ctx: CallContext,
	mediaType: string,
	file: Blob,
) {
	const created = await makeAdobePdfServicesRequest(ctx, {
		method: 'POST',
		path: '/assets',
		body: { mediaType },
	});
	const parsed = adobeAsset.safeParse(created.body);
	if (!parsed.success || !parsed.data.assetID)
		throw new Error('Adobe returned no upload asset ID');
	await storageRequest(storageUrl(parsed.data.uploadUri), {
		method: 'PUT',
		headers: { 'Content-Type': mediaType },
		body: file,
	});
	return { assetID: parsed.data.assetID };
}

export async function downloadAdobeAsset(ctx: CallContext, path: string) {
	const result = await makeAdobePdfServicesRequest(ctx, {
		method: 'GET',
		path,
	});
	const parsed = adobeAsset.safeParse(result.body);
	if (!parsed.success)
		throw new Error('Adobe returned an invalid asset descriptor');
	const expectedSize = parsed.data.size;
	if (
		expectedSize !== undefined &&
		expectedSize > ADOBEPDFSERVICES_UPLOAD_MAX_BYTES
	) {
		throw new Error('Adobe asset exceeds the 25 MiB transfer limit');
	}
	const response = await storageRequest(storageUrl(parsed.data.downloadUri));
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Adobe storage returned no file');
	const chunks: Uint8Array[] = [];
	let size = 0;
	try {
		for (;;) {
			const { done, value } = await reader.read();
			if (done) break;
			size += value.byteLength;
			if (size > ADOBEPDFSERVICES_UPLOAD_MAX_BYTES) {
				await reader.cancel().catch(() => undefined);
				throw new Error('Adobe asset exceeds the 25 MiB transfer limit');
			}
			chunks.push(value);
		}
	} finally {
		reader.releaseLock();
	}
	if (size === 0 || (expectedSize !== undefined && expectedSize !== size)) {
		throw new Error('Adobe storage returned an incomplete file');
	}
	const bytes = new Uint8Array(size);
	let offset = 0;
	for (const chunk of chunks) {
		bytes.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return {
		bytes,
		contentType: parsed.data.type ?? response.headers.get('Content-Type'),
	};
}

export function jobIdFromLocation(
	location: string | null,
	origin: string,
	submitPath: string,
) {
	if (!location) return undefined;
	try {
		const url = new URL(location, origin);
		const usAlias =
			origin === ADOBEPDFSERVICES_API_BASE &&
			url.origin === 'https://pdf-services-ue1.adobe.io';
		if (
			(!usAlias && url.origin !== origin) ||
			url.username ||
			url.password ||
			url.search ||
			url.hash
		)
			return undefined;
		const id = url.pathname.slice(submitPath.length + 1, -'/status'.length);
		return url.pathname === `${submitPath}/${id}/status` &&
			/^[A-Za-z0-9._:-]+$/.test(id) &&
			id !== '.' &&
			id !== '..'
			? id
			: undefined;
	} catch {
		return undefined;
	}
}
