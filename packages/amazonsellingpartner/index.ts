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
import { getOAuthAccessToken } from 'corsair/core';
import type {
	AmazonSellingPartnerEnvironment,
	AmazonSellingPartnerRegion,
} from './client';
import {
	AMAZON_LWA_TOKEN_URL,
	AMAZON_SP_GRANTLESS_SCOPES,
	getAmazonAccountToken,
	getAmazonGrantlessToken,
	parseAmazonSellingPartnerEnvironment,
	parseAmazonSellingPartnerRegion,
} from './client';
import {
	amazonsellingpartnerEndpointSchemas,
	amazonsellingpartnerEndpointsNested,
	amazonsellingpartnerEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AmazonSellingPartnerEndpointInputs,
	AmazonSellingPartnerEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AmazonSellingPartnerSchema } from './schema';

export type AmazonSellingPartnerPluginOptions = {
	/**
	 * `oauth_2`: the seller's Login with Amazon (LWA) refresh token, from
	 * self-authorization in Seller Central or Vendor Central or from your
	 * app's own authorization flow, refreshed with your SP-API app's LWA
	 * client id and secret.
	 * `api_key`: each account provides its own LWA client ID, client secret,
	 * region and seller refresh token (stored in `api_key`).
	 */
	authType?: PickAuth<'oauth_2' | 'api_key'>;
	/**
	 * `production` (the default) or `sandbox` (Amazon's static sandbox hosts,
	 * which answer with canned data and change nothing). It is the app's
	 * choice for every account: when unset, the integration's stored
	 * `environment` applies, and the two must agree when both are set.
	 */
	environment?: AmazonSellingPartnerEnvironment;
	/**
	 * The default tenant's region (`na`, `eu` or `fe`) when its account stores
	 * none. Every other account stores its own `region`: a seller authorizes
	 * an app per region, and each region has its own host.
	 */
	region?: AmazonSellingPartnerRegion;
	hooks?: InternalAmazonSellingPartnerPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<
		typeof amazonsellingpartnerEndpointsNested
	>;
};

/**
 * In oauth_2 mode the integration holds the SP-API app's
 * LWA client id and secret and the app's `environment`; each account holds
 * the seller's refresh token and the `region` it was authorized in.
 */
export const amazonsellingpartnerAuthConfig = {
	oauth_2: {
		integration: ['environment'] as const,
		account: ['region'] as const,
	},
	api_key: { account: ['client_id', 'client_secret', 'region'] as const },
} as const satisfies PluginAuthConfig;

export type AmazonSellingPartnerContext = CorsairPluginContext<
	typeof AmazonSellingPartnerSchema,
	AmazonSellingPartnerPluginOptions,
	undefined,
	typeof amazonsellingpartnerAuthConfig
>;

export type AmazonSellingPartnerKeyBuilderContext = KeyBuilderContext<
	AmazonSellingPartnerPluginOptions,
	typeof amazonsellingpartnerAuthConfig
>;

export type AmazonSellingPartnerBoundEndpoints = BindEndpoints<
	typeof amazonsellingpartnerEndpointsNested
>;

export type AmazonSellingPartnerEndpoints = {
	[Id in keyof AmazonSellingPartnerEndpointOutputs]: CorsairEndpoint<
		AmazonSellingPartnerContext,
		AmazonSellingPartnerEndpointInputs[Id],
		AmazonSellingPartnerEndpointOutputs[Id]
	>;
};

export { amazonsellingpartnerEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const amazonsellingpartnerEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof amazonsellingpartnerEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseAmazonSellingPartnerPlugin<
	T extends AmazonSellingPartnerPluginOptions,
> = CorsairPlugin<
	'amazonsellingpartner',
	typeof AmazonSellingPartnerSchema,
	typeof amazonsellingpartnerEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof amazonsellingpartnerAuthConfig
>;

export type InternalAmazonSellingPartnerPlugin =
	BaseAmazonSellingPartnerPlugin<AmazonSellingPartnerPluginOptions>;

export type ExternalAmazonSellingPartnerPlugin<
	T extends AmazonSellingPartnerPluginOptions,
> = BaseAmazonSellingPartnerPlugin<T>;

export function amazonsellingpartner<
	const T extends AmazonSellingPartnerPluginOptions,
>(
	// Safe: every AmazonSellingPartnerPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AmazonSellingPartnerPluginOptions &
		T = {} as AmazonSellingPartnerPluginOptions & T,
): ExternalAmazonSellingPartnerPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	// Checked here so a misspelled environment or region fails when the plugin is made.
	parseAmazonSellingPartnerEnvironment(options.environment);
	parseAmazonSellingPartnerRegion(options.region);
	return {
		id: 'amazonsellingpartner',
		schema: AmazonSellingPartnerSchema,
		options: options,
		hooks: options.hooks,
		endpoints: amazonsellingpartnerEndpointsNested,
		// SP-API notifications go to an Amazon SQS queue or EventBridge bus,
		// never to an HTTP webhook URL.
		webhooks: {},
		authConfig: amazonsellingpartnerAuthConfig,
		endpointMeta: amazonsellingpartnerEndpointMeta,
		endpointSchemas: amazonsellingpartnerEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: AmazonSellingPartnerKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// Grantless operations take an app token (client credentials), not
			// the seller's: Amazon scopes them to the app, not to one seller.
			const scope = ctx.meteredOperationId
				? AMAZON_SP_GRANTLESS_SCOPES[ctx.meteredOperationId]
				: undefined;
			if (ctx.authType === 'api_key') {
				(ctx as { _refreshAuth?: () => Promise<string> })._refreshAuth = () =>
					getAmazonAccountToken(ctx, scope, true);
				return getAmazonAccountToken(ctx, scope);
			}
			if (scope) {
				// Amazon refused the kept app token (a 403 Unauthorized): get a new one.
				(ctx as { _refreshAuth?: () => Promise<string> })._refreshAuth = () =>
					getAmazonGrantlessToken(ctx, scope, true);
				return getAmazonGrantlessToken(ctx, scope);
			}
			// LWA access tokens last an hour; the refresh sends grant_type,
			// refresh_token, client_id and client_secret in the form body.
			return getOAuthAccessToken(ctx, {
				plugin: 'amazonsellingpartner',
				tokenUrl: AMAZON_LWA_TOKEN_URL,
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalAmazonSellingPartnerPlugin;
}

export type {
	AmazonSellingPartnerEnvironment,
	AmazonSellingPartnerRegion,
} from './client';
export {
	AMAZON_LWA_TOKEN_URL,
	amazonSellingPartnerHost,
} from './client';
export {
	AMAZONSELLINGPARTNER_OPERATION_IDS,
	createAmazonSellingPartnerOperation,
	getAmazonSellingPartnerInputSchema,
	getAmazonSellingPartnerOutputSchema,
} from './endpoints';
export type {
	AmazonSellingPartnerEndpointInputs,
	AmazonSellingPartnerEndpointOutputs,
	AmazonSellingPartnerJsonValue,
	AmazonSellingPartnerOperationId,
} from './endpoints/types';
export {
	AmazonSellingPartnerEndpointInputSchemas,
	AmazonSellingPartnerEndpointOutputSchemas,
} from './endpoints/types';
