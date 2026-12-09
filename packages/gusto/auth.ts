import type { TokenResponse, WebhookTenantMatch } from 'corsair/core';
import { toExternalId } from 'corsair/core';

/**
 * Gusto runs two environments with separate apps and credentials
 * (docs.gusto.com/app-integrations/docs/authentication): partners build
 * against `api.gusto-demo.com` and get production credentials for
 * `api.gusto.com` after Gusto's review. A demo app's tokens only work on the
 * demo host.
 */
export type GustoEnvironment = 'production' | 'demo';

export const GUSTO_HOSTS: Readonly<Record<GustoEnvironment, string>> = {
	production: 'https://api.gusto.com',
	demo: 'https://api.gusto-demo.com',
};

/** `production` or `demo` (any case, trimmed); anything else is an error. */
export function parseGustoEnvironment(
	value: string | null | undefined,
): GustoEnvironment | undefined {
	if (value === undefined || value === null || value.trim() === '') {
		return undefined;
	}
	const normalized = value.trim().toLowerCase();
	if (normalized === 'production' || normalized === 'demo') return normalized;
	throw new Error('Gusto environment must be "production" or "demo"');
}

export function gustoApiBase(environment: GustoEnvironment): string {
	return GUSTO_HOSTS[environment];
}

/** Where a Gusto admin signs in and picks the company to connect. */
export function gustoAuthUrl(environment: GustoEnvironment): string {
	return `${GUSTO_HOSTS[environment]}/oauth/authorize`;
}

/** Code exchange and refresh. Each refresh token works once. */
export function gustoTokenUrl(environment: GustoEnvironment): string {
	return `${GUSTO_HOSTS[environment]}/oauth/token`;
}

/** What the environment lookup reads from a key builder or endpoint context. */
export type GustoEnvironmentContext = {
	tenantId?: string;
	options?: { environment?: GustoEnvironment | string };
	keys?: unknown;
};

/**
 * The tenant's environment: the plugin's `environment` option for the default
 * tenant, else the `environment` stored on the integration (next to the app's
 * client id and secret, since the app belongs to one environment), else
 * production.
 */
export async function resolveGustoEnvironment(
	ctx: GustoEnvironmentContext,
): Promise<GustoEnvironment> {
	if ((ctx.tenantId ?? 'default') === 'default') {
		const local = parseGustoEnvironment(ctx.options?.environment);
		if (local) return local;
	}
	const keys = ctx.keys as
		| {
				get_integration_credentials?: () => Promise<
					Record<string, string | null | undefined>
				>;
		  }
		| undefined;
	if (typeof keys?.get_integration_credentials === 'function') {
		let stored: string | null | undefined;
		try {
			stored = (await keys.get_integration_credentials()).environment;
		} catch (error) {
			// An account with no DEK yet has nothing stored.
			if (!(error instanceof Error && /no dek found/i.test(error.message))) {
				throw error;
			}
		}
		const parsed = parseGustoEnvironment(stored);
		if (parsed) return parsed;
	}
	return 'production';
}

/**
 * After OAuth, the company the token belongs to (`GET /v1/token_info`,
 * `resource.uuid` when `resource.type` is `Company`): webhook events name it
 * as `resource_uuid`. Gusto's token response carries no company id, so this
 * asks the API once.
 */
export function createGustoTenantLinkResolver(environment: GustoEnvironment) {
	return async (tokens: TokenResponse): Promise<WebhookTenantMatch | null> => {
		const accessToken = tokens.access_token;
		if (!accessToken) return null;
		try {
			const response = await fetch(
				`${gustoApiBase(environment)}/v1/token_info`,
				{
					headers: {
						Accept: 'application/json',
						Authorization: `Bearer ${accessToken}`,
						'X-Gusto-API-Version': '2026-12-01',
					},
					signal: AbortSignal.timeout(10_000),
				},
			);
			if (!response.ok) return null;
			const body = (await response.json()) as {
				resource?: { type?: string; uuid?: string } | null;
			};
			if (body.resource?.type !== 'Company') return null;
			const uuid = toExternalId(body.resource.uuid);
			return uuid ? { linkType: 'company_uuid', externalId: uuid } : null;
		} catch {
			return null;
		}
	};
}
