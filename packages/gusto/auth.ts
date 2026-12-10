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

/**
 * The environment of every tenant: the plugin's `environment` option, else
 * production. It belongs to the Gusto app (its client id, secret and webhook
 * token work in one environment only), so the sign-in link, the code
 * exchange, the company lookup after sign-in, refreshes and API calls all
 * read this one value, and no tenant has its own. Core builds the sign-in link
 * from the plugin's `oauthConfig` before any account exists, so the option is
 * the one source all of them can read.
 */
export function gustoEnvironmentOf(options?: {
	environment?: GustoEnvironment | string;
}): GustoEnvironment {
	return parseGustoEnvironment(options?.environment) ?? 'production';
}

/** Waits before the 2nd and 3rd token_info attempt. */
const TOKEN_INFO_RETRY_MS = [1000, 2000];

/**
 * After OAuth, the company the token belongs to (`GET /v1/token_info`,
 * `resource.uuid` when `resource.type` is `Company`): webhook events name it
 * as `resource_uuid`. Gusto's token response carries no company id, so this
 * asks the API. Core keeps an account's previous company link when this
 * answers null, so a 429, a 5xx or a network failure is tried twice more
 * before giving up.
 */
export function createGustoTenantLinkResolver(
	environment: GustoEnvironment,
	retryMs: readonly number[] = TOKEN_INFO_RETRY_MS,
) {
	return async (tokens: TokenResponse): Promise<WebhookTenantMatch | null> => {
		const accessToken = tokens.access_token;
		if (!accessToken) return null;
		for (let attempt = 0; ; attempt++) {
			let retryable = false;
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
				if (response.ok) {
					const body = (await response.json()) as {
						resource?: { type?: string; uuid?: string } | null;
					};
					if (body.resource?.type !== 'Company') return null;
					const uuid = toExternalId(body.resource.uuid);
					return uuid ? { linkType: 'company_uuid', externalId: uuid } : null;
				}
				retryable = response.status === 429 || response.status >= 500;
			} catch {
				retryable = true;
			}
			const wait = retryMs[attempt];
			if (!retryable || wait === undefined) return null;
			await new Promise((resolve) => setTimeout(resolve, wait));
		}
	};
}
