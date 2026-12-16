import { createHash } from 'node:crypto';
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

const ID = /^[A-Za-z0-9]{1,64}$/;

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

function isPlainObject(value: unknown): value is Record<string, unknown> {
	return (
		typeof value === 'object' &&
		value !== null &&
		!Array.isArray(value) &&
		Object.getPrototypeOf(value) === Object.prototype
	);
}

/**
 * The sub-account a call names: a `locationId` (or `location_id`) in the path,
 * query or JSON body, or an `altId` whose `altType` is `location`.
 */
export function locationIdOf(request: HighLevelRequest): string | undefined {
	const sources: Record<string, unknown>[] = [
		request.pathParameters ?? {},
		request.query ?? {},
		...(isPlainObject(request.body) ? [request.body] : []),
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
		const response = await fetch(`${BASE}/oauth/locationToken`, {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${agencyToken}`,
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
				Version: API_VERSION,
			},
			body: new URLSearchParams({ companyId, locationId }).toString(),
			signal: AbortSignal.timeout(TIMEOUT_MS),
		});
		if (!response.ok) {
			const reason = await reasonOf(response);
			const hint =
				response.status === 401 || response.status === 403
					? ' Reconnect HighLevel so Corsair can open its sub-accounts, or connect the sub-account itself.'
					: '';
			throw new Error(
				`HighLevel ${response.status}: the agency connection could not open sub-account ${locationId}: ${reason.replace(/\.+$/, '')}.${hint}`,
			);
		}
		// `unknown` because the token response is the provider's JSON.
		const body = (await response.json()) as Record<string, unknown>;
		const token =
			typeof body.access_token === 'string' ? body.access_token : '';
		if (!token) {
			throw new Error(
				`HighLevel gave no token for sub-account ${locationId} of the agency connection`,
			);
		}
		const lifetimeMs =
			typeof body.expires_in === 'number' && body.expires_in > 0
				? body.expires_in * 1000
				: 60 * 60_000;
		remember(
			locationTokens,
			key,
			token,
			Date.now() + Math.max(lifetimeMs - EXPIRY_MARGIN_MS, 60_000),
		);
		return token;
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
	let found: string | null = null;
	try {
		const url = new URL(`${BASE}/oauth/installedLocations`);
		url.searchParams.set('companyId', companyId);
		url.searchParams.set('appId', appId);
		url.searchParams.set('isInstalled', 'true');
		url.searchParams.set('limit', '2');
		const response = await fetch(url, {
			headers: {
				Authorization: `Bearer ${agencyToken}`,
				Accept: 'application/json',
				Version: API_VERSION,
			},
			signal: AbortSignal.timeout(TIMEOUT_MS),
		});
		if (response.ok) {
			// `unknown` because the list is the provider's JSON.
			const body = (await response.json()) as Record<string, unknown>;
			const locations = Array.isArray(body.locations) ? body.locations : [];
			const installed = locations.filter(
				(location): location is Record<string, unknown> =>
					typeof location === 'object' &&
					location !== null &&
					(location as Record<string, unknown>).isInstalled !== false,
			);
			if (installed.length === 1) {
				found = idOf(installed[0]?._id) ?? idOf(installed[0]?.id) ?? null;
			}
		}
	} catch {
		// Unknown: the call goes out with the agency token as it is.
	}
	remember(installedLocations, key, found, Date.now() + INSTALLED_TTL_MS);
	return found;
}

/**
 * The token a call should send: the sub-account's own token when the key is an
 * agency token and the call names a sub-account (or the agency installed the
 * app into exactly one), else the key itself.
 */
export async function highlevelKeyForRequest(
	key: string,
	request: HighLevelRequest,
): Promise<{ key: string; agency: boolean; locationId?: string }> {
	const claims = highlevelTokenClaims(key);
	if (claims?.authClass !== 'Company' || !claims.authClassId) {
		return { key, agency: false };
	}
	const companyId = claims.authClassId;
	const named = locationIdOf(request);
	const locationId =
		named ??
		(await soleInstalledLocation(key, companyId, claims.appId)) ??
		undefined;
	if (!locationId) return { key, agency: true };
	return {
		key: await locationTokenFor(key, companyId, locationId),
		agency: true,
		locationId,
	};
}
