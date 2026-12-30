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
import { tryGetStoredKey } from './client';
import {
	fundmomentumEndpointSchemas,
	fundmomentumEndpointsNested,
	fundmomentumEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FundmomentumEndpointInputs,
	FundmomentumEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FundmomentumSchema } from './schema';
import {
	fundmomentumWebhookSchemas,
	fundmomentumWebhooks,
	matchFundmomentumWebhook,
} from './webhooks';
import {
	FUND_MOMENTUM_WEBHOOK_ACCOUNT,
	webhookAccountFrom,
} from './webhooks/storage';

export type FundmomentumPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use an API key from Fund Momentum account settings. */
	key?: string;
	webhookHooks?: InternalFundmomentumPlugin['webhookHooks'];
	/**
	 * Override the Fund Momentum API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalFundmomentumPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof fundmomentumEndpointsNested>;
};

/** One API key per connected account, sent in the `X-API-Key` header. */
export const fundmomentumAuthConfig = {
	api_key: {
		account: [
			'webhook_secrets',
			'api_origin',
			FUND_MOMENTUM_WEBHOOK_ACCOUNT,
		] as const,
	},
} as const satisfies PluginAuthConfig;

export type FundmomentumContext = CorsairPluginContext<
	typeof FundmomentumSchema,
	FundmomentumPluginOptions,
	undefined,
	typeof fundmomentumAuthConfig
>;

export type FundmomentumKeyBuilderContext = KeyBuilderContext<
	FundmomentumPluginOptions,
	typeof fundmomentumAuthConfig
>;

export type FundmomentumBoundEndpoints = BindEndpoints<
	typeof fundmomentumEndpointsNested
>;

export type FundmomentumEndpoints = {
	[Id in keyof FundmomentumEndpointOutputs]: CorsairEndpoint<
		FundmomentumContext,
		FundmomentumEndpointInputs[Id],
		FundmomentumEndpointOutputs[Id]
	>;
};

export { fundmomentumEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const fundmomentumEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof fundmomentumEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFundmomentumPlugin<T extends FundmomentumPluginOptions> =
	CorsairPlugin<
		'fundmomentum',
		typeof FundmomentumSchema,
		typeof fundmomentumEndpointsNested,
		typeof fundmomentumWebhooks,
		T,
		typeof defaultAuthType,
		typeof fundmomentumAuthConfig
	>;

export type InternalFundmomentumPlugin =
	BaseFundmomentumPlugin<FundmomentumPluginOptions>;

export type ExternalFundmomentumPlugin<T extends FundmomentumPluginOptions> =
	BaseFundmomentumPlugin<T>;

export function fundmomentum<const T extends FundmomentumPluginOptions>(
	// Safe: every FundmomentumPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FundmomentumPluginOptions &
		T = {} as FundmomentumPluginOptions & T,
): ExternalFundmomentumPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'fundmomentum',
		schema: FundmomentumSchema,
		options: options,
		hooks: options.hooks,
		endpoints: fundmomentumEndpointsNested,
		webhooks: fundmomentumWebhooks,
		webhookSchemas: fundmomentumWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: fundmomentumAuthConfig,
		endpointMeta: fundmomentumEndpointMeta,
		endpointSchemas: fundmomentumEndpointSchemas,
		pluginWebhookMatcher: matchFundmomentumWebhook,
		pluginTenantWebhookMatcher: (request) => {
			const id = webhookAccountFrom(request.query?.account);
			return id
				? { linkType: FUND_MOMENTUM_WEBHOOK_ACCOUNT, externalId: id }
				: null;
		},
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
		keyBuilder: async (ctx: FundmomentumKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			return (
				stored?.trim() ||
				(ctx.tenantId === 'default' ? options.key?.trim() : undefined) ||
				''
			);
		},
	} satisfies InternalFundmomentumPlugin;
}

export {
	createFundmomentumOperation,
	FUNDMOMENTUM_OPERATION_IDS,
	getFundmomentumInputSchema,
	getFundmomentumOutputSchema,
} from './endpoints';
export type {
	FundmomentumEndpointInputs,
	FundmomentumEndpointOutputs,
	FundmomentumJsonValue,
	FundmomentumOperationId,
} from './endpoints/types';
export {
	FundmomentumEndpointInputSchemas,
	FundmomentumEndpointOutputSchemas,
} from './endpoints/types';
