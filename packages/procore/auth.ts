import type { TokenResponse, WebhookTenantMatch } from 'corsair/core';
import { toExternalId } from 'corsair/core';
import { z } from 'zod';

/**
 * Procore's production and Developer Sandbox environments are fully separate:
 * each has its own OAuth credentials and hosts
 * (developers.procore.com/documentation/development-environments). An app's
 * sandbox credentials sign in at login-sandbox.procore.com and call
 * sandbox.procore.com. On-demand sandboxes run on production.
 */
export type ProcoreEnvironment = 'production' | 'sandbox';

export const PROCORE_HOSTS: Readonly<
	Record<ProcoreEnvironment, { api: string; login: string }>
> = {
	production: {
		api: 'https://api.procore.com',
		login: 'https://login.procore.com',
	},
	sandbox: {
		api: 'https://sandbox.procore.com',
		login: 'https://login-sandbox.procore.com',
	},
};

/** `production` or `sandbox` (any case, trimmed); anything else is an error. */
export function parseProcoreEnvironment(
	value: string | null | undefined,
): ProcoreEnvironment | undefined {
	if (value === undefined || value === null || value.trim() === '') {
		return undefined;
	}
	const normalized = value.trim().toLowerCase();
	if (normalized === 'production' || normalized === 'sandbox') {
		return normalized;
	}
	throw new Error('Procore environment must be "production" or "sandbox"');
}

/**
 * The environment of every tenant: the plugin's `environment` option, else
 * production. It belongs to the Procore app (its client id and secret work in
 * one environment only), so the sign-in link, the code exchange, refreshes,
 * service-account tokens and API calls all read this one value.
 */
export function procoreEnvironmentOf(options?: {
	environment?: ProcoreEnvironment | string;
}): ProcoreEnvironment {
	return parseProcoreEnvironment(options?.environment) ?? 'production';
}

export function procoreApiBase(environment: ProcoreEnvironment): string {
	return PROCORE_HOSTS[environment].api;
}

/** Where a Procore user signs in (developers.procore.com/documentation/oauth-endpoints). */
export function procoreAuthUrl(environment: ProcoreEnvironment): string {
	return `${PROCORE_HOSTS[environment].login}/oauth/authorize`;
}

/**
 * Code exchange, refresh and the client credentials grant. Access tokens last
 * 5,400 seconds (90 minutes); each refresh token works once.
 */
export function procoreTokenUrl(environment: ProcoreEnvironment): string {
	return `${PROCORE_HOSTS[environment].login}/oauth/token`;
}

/** A cached service-account token is replaced this long before it expires. */
const REFRESH_MARGIN_MS = 60_000;

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

export type ProcoreClientCredential = {
	environment: ProcoreEnvironment;
	clientId: string;
	clientSecret: string;
};
type Token = { accessToken: string; expiresAt: number };

function sameCredential(
	a: ProcoreClientCredential,
	b: ProcoreClientCredential,
): boolean {
	return (
		a.environment === b.environment &&
		a.clientId === b.clientId &&
		a.clientSecret === b.clientSecret
	);
}

/**
 * A Developer Managed Service Account's token: `grant_type=client_credentials`
 * with the app's client id and secret, form-encoded, at the environment's
 * `/oauth/token` (developers.procore.com/documentation/oauth-client-credentials).
 */
async function mint(credential: ProcoreClientCredential): Promise<Token> {
	const response = await fetch(procoreTokenUrl(credential.environment), {
		method: 'POST',
		headers: {
			'content-type': 'application/x-www-form-urlencoded',
			accept: 'application/json',
		},
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: credential.clientId,
			client_secret: credential.clientSecret,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the Procore token endpoint');
	});
	if (!response.ok) {
		// Procore's token errors are OAuth's `{ error, error_description }`
		// (`invalid_client` for a revoked or mistyped credential or an app not
		// installed as a service account): the code and description reach the
		// caller (Y75). The client secret is never in them.
		const body = (await response.json().catch(() => undefined)) as
			| { error?: unknown; error_description?: unknown }
			| undefined;
		const code =
			typeof body?.error === 'string' && /^[a-z_]{1,64}$/.test(body.error)
				? body.error
				: undefined;
		const description =
			typeof body?.error_description === 'string'
				? body.error_description.slice(0, 300)
				: undefined;
		const reason = [description, code && `(${code})`].filter(Boolean).join(' ');
		throw new Error(
			`Procore token exchange failed with HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
		);
	}
	const parsed = tokenResponse.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success) throw new Error('Invalid Procore token response');
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

/**
 * Keeps one service-account token per tenant, minted from that tenant's
 * client credential, and mints a new one a minute before it expires or when
 * the credential or environment changes. Concurrent calls share one exchange;
 * a failed exchange is removed so a later call tries again. At most 256
 * tenants are cached; the oldest goes first.
 */
export function createProcoreTokenResolver() {
	const cache = new Map<
		string,
		{ credential: ProcoreClientCredential; next: Promise<Token> }
	>();
	return async function resolve(
		tenant: string,
		credential: ProcoreClientCredential,
	): Promise<string> {
		for (;;) {
			const cached = cache.get(tenant);
			if (cached && sameCredential(cached.credential, credential)) {
				const token = await cached.next;
				if (token.expiresAt > Date.now() + REFRESH_MARGIN_MS) {
					return token.accessToken;
				}
				if (cache.get(tenant) !== cached) continue;
			}
			const entry = { credential, next: mint(credential) };
			cache.delete(tenant);
			cache.set(tenant, entry);
			if (cache.size > 256) {
				const oldest = cache.keys().next().value;
				if (oldest !== undefined) cache.delete(oldest);
			}
			try {
				return (await entry.next).accessToken;
			} catch (error) {
				if (cache.get(tenant) === entry) cache.delete(tenant);
				throw error;
			}
		}
	};
}

const companiesResponse = z.array(
	z.looseObject({ id: z.union([z.number(), z.string()]) }),
);

/**
 * After OAuth, the company the user connected when there is only one: `GET
 * /rest/v1.0/companies` (no Procore-Company-Id header needed) lists the
 * companies the user can reach. With one, it becomes the account's
 * `company_id` (the default Procore-Company-Id and the id webhook events route
 * by); with several, the account stores the one it wants.
 */
export function createProcoreTenantLinkResolver(
	environment: ProcoreEnvironment,
) {
	return async (tokens: TokenResponse): Promise<WebhookTenantMatch | null> => {
		const accessToken = tokens.access_token;
		if (!accessToken) return null;
		try {
			const response = await fetch(
				`${procoreApiBase(environment)}/rest/v1.0/companies`,
				{
					headers: {
						Accept: 'application/json',
						Authorization: `Bearer ${accessToken}`,
					},
					redirect: 'error',
					signal: AbortSignal.timeout(10_000),
				},
			);
			if (!response.ok) return null;
			const parsed = companiesResponse.safeParse(await response.json());
			if (!parsed.success || parsed.data.length !== 1) return null;
			const id = toExternalId(String(parsed.data[0]?.id ?? ''));
			return id ? { linkType: 'company_id', externalId: id } : null;
		} catch {
			return null;
		}
	};
}
