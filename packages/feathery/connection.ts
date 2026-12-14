import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from './client';
import type { FeatheryContext, FeatheryKeyBuilderContext } from './index';
import { scrubFeatheryError } from './privacy';

const origins = {
	us: 'https://api.feathery.io',
	ca: 'https://api-ca.feathery.io',
	eu: 'https://api-eu.feathery.io',
	jp: 'https://api-jp.feathery.io',
	au: 'https://api-au.feathery.io',
} as const;

export type FeatheryRegion = keyof typeof origins;
export type FeatheryCredentialKind =
	| 'api_key'
	| 'personal_token'
	| 'client_credentials';

type Settings = Pick<FeatheryKeyBuilderContext, 'keys' | 'options'> & {
	tenantId?: string;
};
type CachingContext = FeatheryKeyBuilderContext & {
	_unauthorized?: () => void;
};
type OAuthCredentials = { origin: string; clientId: string; secret: string };
type Token = { key: string; expiresAt: number };
const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive().default(3600),
});

export async function apiOrigin(
	ctx: Settings | FeatheryContext,
): Promise<string> {
	const stored = await tryGetStoredKey(() => ctx.keys?.get_region());
	const configured =
		ctx.tenantId === 'default' ? ctx.options.region : undefined;
	const region = stored || configured || 'us';
	if (!Object.hasOwn(origins, region))
		throw new Error('Choose a supported Feathery region.');
	return origins[region as FeatheryRegion];
}

function option<T>(ctx: Settings, value: T): T | undefined {
	return ctx.tenantId === 'default' ? value : undefined;
}

async function exchange(credentials: OAuthCredentials): Promise<Token> {
	const { origin, clientId, secret } = credentials;
	const basic = Buffer.from(`${clientId}:${secret}`).toString('base64');
	const response = await fetch(`${origin}/oauth/token`, {
		method: 'POST',
		headers: {
			Authorization: `Basic ${basic}`,
			'Content-Type': 'application/x-www-form-urlencoded',
			Accept: 'application/json',
		},
		body: 'grant_type=client_credentials',
		redirect: 'manual',
		signal: AbortSignal.timeout(30_000),
	});
	const body: unknown = await response.json().catch(() => undefined);
	if (!response.ok) {
		const safe = scrubFeatheryError(body, [clientId, secret, basic], []);
		const fields =
			safe && typeof safe === 'object' ? (safe as Record<string, unknown>) : {};
		const reason = [fields.error, fields.error_description]
			.filter((value) => typeof value === 'string')
			.join(' ');
		throw new Error(
			`Feathery token exchange failed (${response.status})${reason ? `: ${reason}` : ''}`,
		);
	}
	const token = tokenResponse.safeParse(body);
	if (!token.success)
		throw new Error('Feathery did not return an access token.');
	return {
		key: `Bearer ${token.data.access_token}`,
		expiresAt: Date.now() + token.data.expires_in * 1000,
	};
}

export function createCredentialResolver() {
	const cached = new Map<
		string,
		{ secret: string; pending: Promise<Token>; value?: Token }
	>();
	return async (ctx: CachingContext): Promise<string> => {
		const [storedKey, kind, client, secret] = await Promise.all([
			tryGetStoredKey(() => ctx.keys?.get_api_key()),
			tryGetStoredKey(() => ctx.keys?.get_credential_kind()),
			tryGetStoredKey(() => ctx.keys?.get_oauth_client_id()),
			tryGetStoredKey(() => ctx.keys?.get_oauth_client_secret()),
		]);
		const key = storedKey || option(ctx, ctx.options.key);
		const clientId = client || option(ctx, ctx.options.clientId);
		const clientSecret = secret || option(ctx, ctx.options.clientSecret);
		const selected =
			kind ||
			option(ctx, ctx.options.credentialKind) ||
			(clientId && clientSecret
				? 'client_credentials'
				: key?.startsWith('fthr_')
					? 'personal_token'
					: 'api_key');
		if (selected === 'api_key' || selected === 'personal_token') {
			if (!key) throw new AuthMissingError('feathery', 'api_key');
			return `${selected === 'personal_token' ? 'Bearer' : 'Token'} ${key}`;
		}
		if (selected !== 'client_credentials' || !clientId || !clientSecret) {
			throw new AuthMissingError('feathery', 'api_key');
		}
		const origin = await apiOrigin(ctx);
		const cacheId = JSON.stringify([ctx.tenantId, origin, clientId]);
		let entry = cached.get(cacheId);
		if (
			entry?.secret !== clientSecret ||
			(entry.value && entry.value.expiresAt <= Date.now() + 30_000)
		) {
			const pending = exchange({ origin, clientId, secret: clientSecret });
			entry = { secret: clientSecret, pending };
			cached.set(cacheId, entry);
			const active = entry;
			try {
				active.value = await pending;
			} catch (error) {
				if (cached.get(cacheId) === active) cached.delete(cacheId);
				throw error;
			}
			if (cached.size > 256) {
				const oldest = cached.keys().next().value;
				if (oldest && oldest !== cacheId) cached.delete(oldest);
			}
		}
		const active = entry;
		ctx._unauthorized = () => {
			if (cached.get(cacheId) === active) cached.delete(cacheId);
		};
		return (active.value ?? (await active.pending)).key;
	};
}

export async function webhookSecrets(
	ctx: Settings,
): Promise<Record<string, string>> {
	const keys = await tryGetStoredKey(() => ctx.keys?.get_webhook_secrets());
	const schema = z.record(z.string().min(1), z.string().min(16));
	try {
		return schema.parse(
			keys ? JSON.parse(keys) : (option(ctx, ctx.options.webhookSecrets) ?? {}),
		);
	} catch {
		throw new Error('The Feathery form callback settings are invalid.');
	}
}

export async function webhookDestinations(
	ctx: Settings,
): Promise<Record<string, string[]>> {
	const stored = await tryGetStoredKey(async () =>
		ctx.keys?.get_webhook_destinations?.(),
	);
	const schema = z.record(z.string().min(1), z.array(z.string().url()).min(1));
	try {
		return schema.parse(
			stored
				? JSON.parse(stored)
				: (option(ctx, ctx.options.webhookDestinations) ?? {}),
		);
	} catch {
		throw new Error('The Feathery callback destinations are invalid.');
	}
}
