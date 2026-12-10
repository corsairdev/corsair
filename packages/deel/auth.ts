import type { TokenResponse, WebhookTenantMatch } from 'corsair/core';
import { AuthMissingError, toExternalId } from 'corsair/core';
import type { DeelContext } from './index';

/**
 * Deel runs production and a sandbox with its own base URL and its own API
 * tokens (developer.deel.com/api/sandbox): a production token is refused by
 * the sandbox and the other way round.
 */
export type DeelEnvironment = 'production' | 'sandbox';

export const DEEL_HOSTS: Readonly<Record<DeelEnvironment, string>> = {
	production: 'https://api.letsdeel.com/rest',
	sandbox: 'https://api-staging.letsdeel.com/rest',
};

/** Where an admin approves a Deel OAuth app (developer.deel.com/api/oauth). */
export const DEEL_AUTH_URL = 'https://app.deel.com/oauth2/authorize';

/** Code exchange and refresh (HTTP Basic, form body). Each refresh token works once. */
export const DEEL_TOKEN_URL = 'https://app.deel.com/oauth2/tokens';

/**
 * The scopes the plugin's operations need, as each operation's reference
 * lists them (`Token scopes`). The consent screen groups them; an admin can
 * see each read and write permission before approving.
 */
export const DEEL_OAUTH_SCOPES = [
	'Users:read',
	'accounting:read',
	'adjustments:read',
	'adjustments:write',
	'ats.applications.notes:write',
	'ats:read',
	'ats:write',
	'benefits:read',
	'candidates:write',
	'contracts:read',
	'contracts:write',
	'equities:read',
	'equities:write',
	'files:read',
	'files:write',
	'forms:read',
	'global-payroll:read',
	'global-payroll:write',
	'groups:read',
	'groups:write',
	'immigration:read',
	'immigration:write',
	'invoice-adjustments:read',
	'invoice-adjustments:write',
	'it-assets:read',
	'it-orders:read',
	'it-policies:read',
	'it-service-requests:write',
	'knowledge-hub:read',
	'legal-entity:read',
	'legal-entity:write',
	'milestones:read',
	'milestones:write',
	'off-cycle-payments:read',
	'off-cycle-payments:write',
	'on-demand-payroll:read',
	'on-demand-payroll:write',
	'organizations:read',
	'organizations:write',
	'payment-statements:read',
	'payment-statements:write',
	'payments:read',
	'payslips:read',
	'people:read',
	'people:write',
	'profile:read',
	'profile:write',
	'screenings:read',
	'talents:read',
	'tasks:read',
	'tasks:write',
	'time-off:read',
	'time-off:write',
	'time-tracking:read',
	'time-tracking:write',
	'timesheets:read',
	'timesheets:write',
	'treasury-vendorbill:write',
	'webhooks:read',
	'webhooks:write',
	'worker:read',
	'worker:write',
] as const;

/** `production` or `sandbox` (any case, trimmed); anything else is an error. */
export function parseDeelEnvironment(
	value: string | null | undefined,
): DeelEnvironment | undefined {
	if (value === undefined || value === null || value.trim() === '') {
		return undefined;
	}
	const normalized = value.trim().toLowerCase();
	if (normalized === 'production' || normalized === 'sandbox') {
		return normalized;
	}
	throw new Error('Deel environment must be "production" or "sandbox"');
}

/**
 * The environment of every tenant: the plugin's `environment` option, else
 * production. API tokens belong to one environment, so the API base and every
 * call read this one value. Deel documents OAuth on app.deel.com only (no
 * sandbox authorize or token URL), so `sandbox` with `oauth_2` is an error
 * rather than a sign-in on one host and calls on another.
 */
export function deelEnvironmentOf(options?: {
	environment?: DeelEnvironment | string;
	authType?: string;
}): DeelEnvironment {
	const environment =
		parseDeelEnvironment(options?.environment) ?? 'production';
	if (environment === 'sandbox' && options?.authType === 'oauth_2') {
		throw new Error(
			'Deel documents OAuth for production only: use an API token (api_key) with the sandbox',
		);
	}
	return environment;
}

export function deelApiBase(environment: DeelEnvironment): string {
	return DEEL_HOSTS[environment];
}

/**
 * OAuth calls carry the app's client id in `x-client-id` next to the access
 * token; Deel answers 401 when either is missing
 * (developer.deel.com/api/oauth#making-api-calls). API-token calls send none.
 * The client id belongs to the app, so every tenant reads one source: the
 * plugin's `clientId` option, else the integration's client id; when both are
 * set they must agree.
 */
export async function deelClientIdOf(
	ctx: DeelContext,
): Promise<string | undefined> {
	if (ctx.options.authType !== 'oauth_2') return undefined;
	const option = ctx.options.clientId?.trim() || undefined;
	const keys = ctx.keys;
	const stored =
		keys && 'get_integration_credentials' in keys
			? (await keys.get_integration_credentials()).client_id?.trim() ||
				undefined
			: undefined;
	if (option && stored && option !== stored) {
		throw new Error(
			"Deel clientId option and the integration's client id differ: use one OAuth app",
		);
	}
	const clientId = option ?? stored;
	if (!clientId) throw new AuthMissingError('deel', 'oauth_2');
	return clientId;
}

/**
 * After OAuth, the organization the token belongs to (`GET /organizations`,
 * the first `data[].id`): webhook events name it as
 * `data.meta.organization_id`. Deel's token response carries no organization,
 * and the call needs the app's client id, so it runs only when the
 * `clientId` option names it.
 */
export function createDeelTenantLinkResolver(clientId: string | undefined) {
	return async (tokens: TokenResponse): Promise<WebhookTenantMatch | null> => {
		const accessToken = tokens.access_token;
		if (!accessToken || !clientId) return null;
		try {
			const response = await fetch(`${DEEL_HOSTS.production}/organizations`, {
				headers: {
					Accept: 'application/json',
					Authorization: `Bearer ${accessToken}`,
					'x-client-id': clientId,
					'X-Version': '2026-01-01',
				},
				signal: AbortSignal.timeout(10_000),
			});
			if (!response.ok) return null;
			const body = (await response.json()) as {
				data?: { id?: string }[] | null;
			};
			const id = toExternalId(body.data?.[0]?.id);
			return id ? { linkType: 'organization_id', externalId: id } : null;
		} catch {
			return null;
		}
	};
}
