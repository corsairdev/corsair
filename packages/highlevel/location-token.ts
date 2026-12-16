import { createHash } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';
import { z } from 'zod';
import type { HighLevelRequest } from './client';

/**
 * An agency (Company) token can't read or write inside a sub-account: HighLevel
 * answers 401 "This authClass type is not allowed to access this scope". It
 * returns one when an agency user installs an app whose target is Sub-Account
 * (https://marketplace.gohighlevel.com/docs/2021-04-15/Authorization/TargetUserSubAccount).
 * The app is meant to swap it for a Location token, per sub-account, with
 * POST /oauth/locationToken. This module does that swap for a call that names a
 * sub-account, so one agency connection reaches every sub-account it installed into.
 */

const BASE = 'https://services.leadconnectorhq.com';
const API_VERSION = '2021-07-28';
const TIMEOUT_MS = 30_000;
/** A swapped token is reused until this long before it expires. */
const EXPIRY_MARGIN_MS = 5 * 60_000;
/** How long the agency's list of installed sub-accounts is reused. */
const INSTALLED_TTL_MS = 10 * 60_000;
/** Entries kept per cache before the oldest are dropped. */
const MAX_ENTRIES = 500;
/** Burst 429s retried, and the longest Retry-After waited. */
const MAX_RETRIES = 2;
const MAX_RETRY_WAIT_MS = 10_000;

const LocationTokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

const InstalledLocationsResponse = z.object({
	locations: z.array(
		z.object({
			_id: z.string().optional(),
			id: z.string().optional(),
			isInstalled: z.boolean().optional(),
		}),
	),
});

/**
 * A refused swap keeps its HTTP status, so core treats a 401 as a credential
 * to refresh, as it would for any other HighLevel call.
 */
export class HighLevelLocationTokenError extends Error {
	readonly status: number;
	readonly statusCode: number;
	constructor(status: number, message: string) {
		super(message);
		this.name = 'HighLevelLocationTokenError';
		this.status = status;
		this.statusCode = status;
	}
}

/** One HighLevel call, retried on a burst 429 like the client's own calls. */
async function fetchHighLevel(
	url: string | URL,
	init: RequestInit,
): Promise<Response> {
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			...init,
			signal: AbortSignal.timeout(TIMEOUT_MS),
		});
		if (
			response.status !== 429 ||
			attempt >= MAX_RETRIES ||
			// A spent daily quota won't come back by waiting.
			response.headers.get('x-ratelimit-daily-remaining') === '0'
		) {
			return response;
		}
		const seconds = Number(response.headers.get('retry-after'));
		await delay(
			Number.isFinite(seconds) && seconds > 0
				? Math.min(seconds * 1000, MAX_RETRY_WAIT_MS)
				: 2_000,
		);
	}
}

const ID = /^[A-Za-z0-9]{1,64}$/;

// `unknown` because ids come from provider JSON and caller input not yet narrowed.
function idOf(value: unknown): string | undefined {
	return typeof value === 'string' && ID.test(value) ? value : undefined;
}

export type HighLevelTokenClaims = {
	/** `Company` (agency) or `Location` (sub-account). */
	authClass?: string;
	/** The company or location id the token belongs to. */
	authClassId?: string;
	/** The Marketplace app id the token was issued to. */
	appId?: string;
};

/**
 * The claims in a HighLevel OAuth access token (a JWT). Null for anything
 * else, such as a Private Integration Token.
 */
export function highlevelTokenClaims(
	token: string,
): HighLevelTokenClaims | null {
	const parts = token.split('.');
	if (parts.length !== 3 || !parts[1]) return null;
	// `unknown` because the token's payload is whatever JSON it decodes to.
	let payload: unknown;
	try {
		payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
	} catch {
		return null;
	}
	if (typeof payload !== 'object' || payload === null) return null;
	// `unknown` because the payload is the provider's JSON, narrowed field by field.
	const claims = payload as Record<string, unknown>;
	const meta =
		typeof claims.oauthMeta === 'object' && claims.oauthMeta !== null
			? (claims.oauthMeta as Record<string, unknown>)
			: {};
	const clientKey =
		typeof meta.clientKey === 'string'
			? meta.clientKey.split('-')[0]
			: undefined;
	return {
		...(typeof claims.authClass === 'string' && {
			authClass: claims.authClass,
		}),
		...(idOf(claims.authClassId) && { authClassId: idOf(claims.authClassId) }),
		...((idOf(meta.client) ?? idOf(clientKey)) && {
			appId: idOf(meta.client) ?? idOf(clientKey),
		}),
	};
}

/** The agency id when the token is an agency (Company) token, else null. */
export function agencyIdOf(token: string): string | null {
	const claims = highlevelTokenClaims(token);
	return claims?.authClass === 'Company' && claims.authClassId
		? claims.authClassId
		: null;
}

// `unknown` because a request body is JSON, a form, a string or bytes; this
// narrows it to a JSON object whose fields are any validated value.
function isPlainObject(value: unknown): value is Record<string, unknown> {
	return (
		typeof value === 'object' &&
		value !== null &&
		!Array.isArray(value) &&
		Object.getPrototypeOf(value) === Object.prototype
	);
}

// `unknown` because a body may be any of several shapes, and a multipart
// field is a string or a file.
function formFields(body: unknown): Record<string, unknown> | undefined {
	if (typeof FormData === 'undefined' || !(body instanceof FormData)) {
		return undefined;
	}
	return {
		locationId: body.get('locationId') ?? undefined,
		location_id: body.get('location_id') ?? undefined,
		altType: body.get('altType') ?? undefined,
		altId: body.get('altId') ?? undefined,
	};
}

/**
 * The sub-account a call names: a `locationId` (or `location_id`) in the path,
 * query, JSON body or multipart form, or an `altId` whose `altType` is `location`.
 */
export function locationIdOf(request: HighLevelRequest): string | undefined {
	const form = formFields(request.body);
	// `unknown` because path, query and body values are each validated per operation.
	const sources: Record<string, unknown>[] = [
		request.pathParameters ?? {},
		request.query ?? {},
		...(isPlainObject(request.body) ? [request.body] : []),
		...(form ? [form] : []),
	];
	for (const source of sources) {
		const id = idOf(source.locationId) ?? idOf(source.location_id);
		if (id) return id;
		if (source.altType === 'location') {
			const alt = idOf(source.altId);
			if (alt) return alt;
		}
	}
	return undefined;
}

type Cached<T> = { value: T; until: number };

function remember<T>(
	cache: Map<string, Cached<T>>,
	key: string,
	value: T,
	until: number,
) {
	if (cache.size >= MAX_ENTRIES) {
		const oldest = cache.keys().next().value;
		if (oldest !== undefined) cache.delete(oldest);
	}
	cache.set(key, { value, until });
}

function recall<T>(cache: Map<string, Cached<T>>, key: string): T | undefined {
	const hit = cache.get(key);
	if (!hit) return undefined;
	if (hit.until <= Date.now()) {
		cache.delete(key);
		return undefined;
	}
	return hit.value;
}

// Keyed by a hash of the agency token, so one agency's sub-account tokens are
// never handed to a call made with another agency's token.
const locationTokens = new Map<string, Cached<string>>();
const pendingTokens = new Map<string, Promise<string>>();
const installedLocations = new Map<string, Cached<string | null>>();

function tokenHash(token: string): string {
	return createHash('sha256').update(token).digest('hex');
}

/** Clears the caches (tests). */
export function resetHighLevelLocationTokens(): void {
	locationTokens.clear();
	pendingTokens.clear();
	installedLocations.clear();
}

// `unknown` because error bodies are untrusted provider JSON.
async function reasonOf(response: Response): Promise<string> {
	try {
		const body: unknown = await response.json();
		if (typeof body === 'object' && body !== null) {
			const fields = body as Record<string, unknown>;
			const message =
				fields.message ?? fields.error_description ?? fields.error;
			if (typeof message === 'string' && message.trim()) {
				return message.trim().slice(0, 200);
			}
			if (Array.isArray(message) && typeof message[0] === 'string') {
				return message[0].slice(0, 200);
			}
		}
	} catch {
		// A body that isn't JSON leaves only the status.
	}
	return response.statusText || 'no reason given';
}

/**
 * A Location token for `locationId`, swapped from the agency token and reused
 * until shortly before it expires.
 */
export async function locationTokenFor(
	agencyToken: string,
	companyId: string,
	locationId: string,
): Promise<string> {
	const key = `${tokenHash(agencyToken)}:${locationId}`;
	const cached = recall(locationTokens, key);
	if (cached) return cached;
	const pending = pendingTokens.get(key);
	if (pending) return pending;

	const swap = (async () => {
		const response = await fetchHighLevel(`${BASE}/oauth/locationToken`, {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${agencyToken}`,
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
				Version: API_VERSION,
			},
			body: new URLSearchParams({ companyId, locationId }).toString(),
		});
		if (!response.ok) {
			const reason = await reasonOf(response);
			const hint =
				response.status === 401 || response.status === 403
					? ' Reconnect HighLevel so Corsair can open its sub-accounts, or connect the sub-account itself.'
					: '';
			throw new HighLevelLocationTokenError(
				response.status,
				`HighLevel ${response.status}: the agency connection could not open sub-account ${locationId}: ${reason.replace(/\.+$/, '')}.${hint}`,
			);
		}
		const parsed = LocationTokenResponse.safeParse(
			await response.json().catch(() => null),
		);
		if (!parsed.success) {
			throw new Error(
				`HighLevel sent no usable token for sub-account ${locationId} of the agency connection`,
			);
		}
		// A token that expires within the margin serves this call uncached.
		const reuseMs = parsed.data.expires_in * 1000 - EXPIRY_MARGIN_MS;
		if (reuseMs > 0) {
			remember(
				locationTokens,
				key,
				parsed.data.access_token,
				Date.now() + reuseMs,
			);
		}
		return parsed.data.access_token;
	})();
	pendingTokens.set(key, swap);
	try {
		return await swap;
	} finally {
		pendingTokens.delete(key);
	}
}

/**
 * The one sub-account the agency installed the app into, or null when it
 * installed into none or several (or the list can't be read).
 */
export async function soleInstalledLocation(
	agencyToken: string,
	companyId: string,
	appId: string | undefined,
): Promise<string | null> {
	if (!appId) return null;
	const key = tokenHash(agencyToken);
	const cached = recall(installedLocations, key);
	if (cached !== undefined) return cached;
	try {
		const url = new URL(`${BASE}/oauth/installedLocations`);
		url.searchParams.set('companyId', companyId);
		url.searchParams.set('appId', appId);
		url.searchParams.set('isInstalled', 'true');
		url.searchParams.set('limit', '2');
		const response = await fetchHighLevel(url, {
			headers: {
				Authorization: `Bearer ${agencyToken}`,
				Accept: 'application/json',
				Version: API_VERSION,
			},
		});
		// A failed lookup isn't cached: the next call asks again.
		if (!response.ok) return null;
		const parsed = InstalledLocationsResponse.safeParse(
			await response.json().catch(() => null),
		);
		if (!parsed.success) return null;
		const installed = parsed.data.locations.filter(
			(location) => location.isInstalled !== false,
		);
		const found =
			installed.length === 1
				? (idOf(installed[0]?._id) ?? idOf(installed[0]?.id) ?? null)
				: null;
		remember(installedLocations, key, found, Date.now() + INSTALLED_TTL_MS);
		return found;
	} catch {
		// Unknown: the call goes out with the agency token as it is.
		return null;
	}
}

/**
 * The token a call should send: the sub-account's own token when the key is an
 * agency token and the call names a sub-account, else the key itself. A call
 * that names none goes out with the agency token, so agency routes keep working.
 */
export async function highlevelKeyForRequest(
	key: string,
	request: HighLevelRequest,
): Promise<{ key: string; agency: boolean; locationId?: string }> {
	const claims = highlevelTokenClaims(key);
	if (claims?.authClass !== 'Company' || !claims.authClassId) {
		return { key, agency: false };
	}
	const locationId = locationIdOf(request);
	if (!locationId) return { key, agency: true };
	return {
		key: await locationTokenFor(key, claims.authClassId, locationId),
		agency: true,
		locationId,
	};
}

/**
 * After HighLevel refused an agency token on a call that named no sub-account:
 * the token of the one sub-account the agency installed the app into, or null
 * when it installed into none or several.
 */
export async function soleSubAccountKey(
	agencyKey: string,
): Promise<{ key: string; locationId: string } | null> {
	const claims = highlevelTokenClaims(agencyKey);
	if (claims?.authClass !== 'Company' || !claims.authClassId) return null;
	const locationId = await soleInstalledLocation(
		agencyKey,
		claims.authClassId,
		claims.appId,
	);
	if (!locationId) return null;
	return {
		key: await locationTokenFor(agencyKey, claims.authClassId, locationId),
		locationId,
	};
}
