import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import type { PolarEnvironment } from './client';
import { parsePolarEnvironment, tryGetStoredKey } from './client';
import {
	polarEndpointMeta as generatedEndpointMeta,
	polarEndpointSchemas,
	polarEndpointsNested,
} from './endpoints/catalog';
import type {
	PolarEndpointInputs,
	PolarEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PolarSchema } from './schema';
import {
	matchPolarTenantWebhook,
	matchPolarWebhook,
	polarWebhookContract,
	polarWebhookSchemas,
	polarWebhooks,
	protectPolarWebhookHooks,
} from './webhooks';

export type PolarPluginOptions = {
	/**
	 * `api_key` (default): an organization access token. `oauth_2`: each
	 * account signs in through your own Polar OAuth app. `managed`: each account
	 * signs in through Corsair Hub, which holds the app and renews the token
	 * (production only).
	 */
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** An organization access token (`polar_oat_…`) from Settings > Access Tokens, sent as a Bearer token. `managed` ignores it. */
	key?: string;
	/**
	 * `production` (api.polar.sh, the default) or `sandbox`
	 * (sandbox-api.polar.sh). An account's stored `environment` wins over this.
	 * It also picks the OAuth sign-in and token URLs, so an OAuth app made in
	 * the sandbox needs `sandbox` here. `managed` refuses `sandbox`.
	 */
	environment?: PolarEnvironment;
	/**
	 * The webhook endpoint's `whsec_…` secret, for the default tenant. Other
	 * tenants store theirs as `webhook_signature`. Several secrets, separated
	 * by commas or new lines, are all accepted while one is rotated.
	 */
	webhookSecret?: string;
	hooks?: InternalPolarPlugin['hooks'];
	webhookHooks?: InternalPolarPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof polarEndpointsNested>;
};

/**
 * An organization access token (`api_key`) or OAuth sign-in (`oauth_2` with
 * your own app, `managed` through Corsair Hub; one organization picked on the
 * consent screen). Each account can store the
 * Polar organization it belongs to (`organization_id`, which routes webhook
 * deliveries to it; it isn't learned at connect, and organizations.list
 * returns the token's one organization) and, for tokens, the `environment`
 * the token was made in.
 */
export const polarAuthConfig = {
	api_key: { account: ['organization_id', 'environment'] },
	oauth_2: { account: ['organization_id'] },
	managed: { account: ['organization_id'] },
} as const satisfies PluginAuthConfig;

export type PolarContext = CorsairPluginContext<
	typeof PolarSchema,
	PolarPluginOptions,
	undefined,
	typeof polarAuthConfig
>;

export type PolarKeyBuilderContext = KeyBuilderContext<
	PolarPluginOptions,
	typeof polarAuthConfig
>;

export type PolarBoundEndpoints = BindEndpoints<typeof polarEndpointsNested>;

export type PolarEndpoints = {
	[Id in keyof PolarEndpointOutputs]: CorsairEndpoint<
		PolarContext,
		PolarEndpointInputs[Id],
		PolarEndpointOutputs[Id]
	>;
};

export { polarEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const polarEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof polarEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

/** Polar's OAuth endpoints for each environment (the token endpoint takes the client secret in the form body). */
export const POLAR_OAUTH_URLS: Record<
	PolarEnvironment,
	{ authUrl: string; tokenUrl: string }
> = {
	production: {
		authUrl: 'https://polar.sh/oauth2/authorize',
		tokenUrl: 'https://api.polar.sh/v1/oauth2/token',
	},
	sandbox: {
		authUrl: 'https://sandbox.polar.sh/oauth2/authorize',
		tokenUrl: 'https://sandbox-api.polar.sh/v1/oauth2/token',
	},
};

/**
 * The scopes the operations here need, one read/write pair per resource
 * (each operation's scope is in its description). The consent screen lists
 * them; a token without one gets 403 on that route.
 */
export const POLAR_DEFAULT_SCOPES: readonly string[] = [
	'benefits:read',
	'benefits:write',
	'checkout_links:read',
	'checkout_links:write',
	'checkouts:read',
	'checkouts:write',
	'custom_fields:read',
	'custom_fields:write',
	'customer_meters:read',
	'customer_seats:read',
	'customer_seats:write',
	'customer_sessions:write',
	'customers:read',
	'customers:write',
	'discounts:read',
	'discounts:write',
	'disputes:read',
	'disputes:write',
	'events:read',
	'events:write',
	'files:read',
	'files:write',
	'license_keys:read',
	'license_keys:write',
	'members:read',
	'members:write',
	'meters:read',
	'meters:write',
	'metrics:read',
	'orders:read',
	'orders:write',
	'organizations:read',
	'organizations:write',
	'payments:read',
	'products:read',
	'products:write',
	'refunds:read',
	'refunds:write',
	'subscriptions:read',
	'subscriptions:write',
	'webhooks:read',
	'webhooks:write',
];

// Corsair's Polar app exists in production only, and the sandbox has its own accounts and tokens.
const MANAGED_SANDBOX_ERROR =
	"Polar managed sign-in works in production only. For the sandbox, use authType 'api_key' with a sandbox token, or 'oauth_2' with an app made in the sandbox.";

export type BasePolarPlugin<T extends PolarPluginOptions> = CorsairPlugin<
	'polar',
	typeof PolarSchema,
	typeof polarEndpointsNested,
	typeof polarWebhooks,
	T,
	typeof defaultAuthType,
	typeof polarAuthConfig
>;

export type InternalPolarPlugin = BasePolarPlugin<PolarPluginOptions>;

export type ExternalPolarPlugin<T extends PolarPluginOptions> =
	BasePolarPlugin<T>;

export function polar<const T extends PolarPluginOptions>(
	// Safe: every PolarPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PolarPluginOptions & T = {} as PolarPluginOptions & T,
): ExternalPolarPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	// Checked here so a misspelled environment fails when the plugin is made.
	const environment =
		parsePolarEnvironment(options.environment) ?? 'production';
	if (options.authType === 'managed' && environment === 'sandbox')
		throw new Error(MANAGED_SANDBOX_ERROR);
	const oauthUrls = POLAR_OAUTH_URLS[environment];
	return {
		id: 'polar',
		schema: PolarSchema,
		options: options,
		hooks: options.hooks,
		endpoints: polarEndpointsNested,
		webhooks: polarWebhooks,
		webhookSchemas: polarWebhookSchemas,
		webhookHooks: protectPolarWebhookHooks(options.webhookHooks),
		authConfig: polarAuthConfig,
		oauthConfig: {
			providerName: 'Polar',
			authUrl: oauthUrls.authUrl,
			tokenUrl: oauthUrls.tokenUrl,
			tokenAuthMethod: 'body',
			// Polar sends the code only to a redirect URI listed on the OAuth app.
			requiresRegisteredRedirect: true,
			// The user picks exactly one organization on the consent screen, so the
			// token acts for that organization only (an account's organization_id).
			authParams: { sub_type: 'organization' },
			scopes: [...POLAR_DEFAULT_SCOPES],
		},
		endpointMeta: polarEndpointMeta,
		endpointSchemas: polarEndpointSchemas,
		pluginWebhookMatcher: matchPolarWebhook,
		pluginTenantWebhookMatcher: matchPolarTenantWebhook,
		webhookContract: polarWebhookContract,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(specificDefaults).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: PolarKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const secret =
					(isDefaultTenant ? options.webhookSecret?.trim() : undefined) ||
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature()));
				if (!secret) throw new AuthMissingError('polar', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			// Corsair's Polar app issued the token. A missing connection never
			// falls back to the key option, which is someone's own organization.
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (environment === 'sandbox') throw new Error(MANAGED_SANDBOX_ERROR);
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('polar', 'managed');
				const token = await tryGetStoredKey(() =>
					resolveManagedAccessToken(ctx, 'polar'),
				);
				if (!token) throw new AuthMissingError('polar', 'managed');
				return token;
			}
			if (ctx.authType === 'oauth_2') {
				// Access tokens last 10 days; each refresh also returns a new
				// refresh token, which the shared helper stores.
				return getOAuthAccessToken(ctx, {
					plugin: 'polar',
					tokenUrl: oauthUrls.tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('polar', 'api_key');
			return storedKey;
		},
	} satisfies InternalPolarPlugin;
}

export type { PolarEnvironment } from './client';
export {
	POLAR_API_BASE,
	POLAR_API_VERSION,
	POLAR_SANDBOX_API_BASE,
} from './client';
export {
	createPolarOperation,
	getPolarInputSchema,
	getPolarOutputSchema,
	POLAR_OPERATION_IDS,
} from './endpoints';
export type {
	PolarEndpointInputs,
	PolarEndpointOutputs,
	PolarJsonValue,
	PolarOperationId,
} from './endpoints/types';
export {
	PolarEndpointInputSchemas,
	PolarEndpointOutputSchemas,
} from './endpoints/types';
export type { PolarWebhookPayload } from './webhooks';
export {
	POLAR_WEBHOOK_EVENTS,
	verifyPolarSignature,
} from './webhooks';
