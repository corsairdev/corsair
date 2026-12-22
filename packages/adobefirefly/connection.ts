import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
import type { AdobeFireflyKeyBuilderContext } from './index';

const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Reads a stored value. `ctx.keys.get_*()` throws, rather than returning
 * null, when the account has no DEK at all: a valid state for an account that
 * passes the key in plugin options. Anything else thrown is a real failure
 * and propagates.
 */
export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		const value = await getter();
		return value ?? undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

export const ADOBE_IMS_TOKEN_URL =
	'https://ims-na1.adobelogin.com/ims/token/v3';
const defaultScope =
	'openid,AdobeID,session,additional_info,read_organizations,firefly_api,ff_apis';
const responseSchema = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});
const projectSchema = z.object({
	clientId: z.string().min(1),
	clientSecret: z.string().min(1),
	scope: z.string().min(1).optional(),
	userToken: z.string().min(1).optional(),
});
const credentialsSchema = z.object({
	clientId: z.string().min(1),
	token: z.string().min(1),
	userToken: z.string().optional(),
});
type Credentials = z.infer<typeof credentialsSchema>;
type Token = { token: string; expiresAt: number };
type CacheEntry = { secret: string; pending: Promise<Token>; result?: Token };
const tokens = new Map<string, CacheEntry>();

async function exchange(
	clientId: string,
	secret: string,
	scope: string,
): Promise<Token> {
	const response = await fetch(ADOBE_IMS_TOKEN_URL, {
		method: 'POST',
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: clientId,
			client_secret: secret,
			scope,
		}),
		redirect: 'manual',
		signal: AbortSignal.timeout(20_000),
	});
	if (!response.ok)
		throw new Error(
			`Adobe IMS rejected the token request (HTTP ${response.status})`,
		);
	const parsed = responseSchema.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success)
		throw new Error('Adobe IMS returned an invalid token response.');
	return {
		token: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

/**
 * What a connected account saved: the client secret as its API key with the client id beside it, or (as the
 * first version asked for) one JSON object holding clientId and clientSecret.
 */
// unknown: the parsed JSON is whatever the person saved; projectSchema.safeParse below is what types it.
function storedProject(saved: string, clientId: string | undefined): unknown {
	const trimmed = saved.trim();
	if (trimmed.startsWith('{')) {
		try {
			return JSON.parse(trimmed);
		} catch {
			return {};
		}
	}
	return { clientId: clientId?.trim() || undefined, clientSecret: trimmed };
}

export async function resolveAdobeFireflyCredential(
	ctx: AdobeFireflyKeyBuilderContext,
): Promise<string> {
	const saved = await tryGetStoredKey(async () => ctx.keys?.get_api_key());
	const savedClientId = await tryGetStoredKey(async () =>
		ctx.keys?.get_client_id?.(),
	);
	const project = projectSchema.safeParse(
		saved
			? storedProject(saved, savedClientId)
			: ctx.tenantId === 'default'
				? ctx.options
				: {},
	);
	if (!project.success) {
		// A saved key the plugin can't use reads as "not connected" with a new link, and a person who already
		// connected would loop through the same form, so say what is missing.
		throw new AuthMissingError(
			'adobefirefly',
			'api_key',
			saved
				? "Adobe Firefly needs the project's client ID and client secret from the Adobe Developer Console (OAuth Server-to-Server credential). Reconnect Adobe Firefly and fill in both."
				: undefined,
		);
	}
	const {
		clientId,
		clientSecret: secret,
		scope = defaultScope,
		userToken,
	} = project.data;
	const id = JSON.stringify([ctx.tenantId, clientId, scope]);
	let entry = tokens.get(id);
	if (
		entry?.secret !== secret ||
		(entry.result && entry.result.expiresAt <= Date.now() + 30_000)
	) {
		const pending = exchange(clientId, secret, scope);
		const current: CacheEntry = { secret, pending };
		tokens.set(id, current);
		if (tokens.size > 128) {
			const oldest = tokens.keys().next().value;
			if (oldest !== undefined) tokens.delete(oldest);
		}
		try {
			current.result = await pending;
		} catch (error) {
			if (tokens.get(id) === current) tokens.delete(id);
			throw error;
		}
		entry = current;
	}
	const result = entry.result ?? (await entry.pending);
	return JSON.stringify({ clientId, token: result.token, userToken });
}

export function parseAdobeCredential(value: string): Credentials {
	try {
		return credentialsSchema.parse(JSON.parse(value));
	} catch {
		throw new AuthMissingError('adobefirefly', 'api_key');
	}
}

export function invalidateAdobeToken(value: string) {
	for (const [key, entry] of tokens) {
		if (entry.result?.token === value) tokens.delete(key);
	}
}
