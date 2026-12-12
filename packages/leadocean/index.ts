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
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';
import {
	leadoceanEndpointMeta as generatedEndpointMeta,
	leadoceanEndpointSchemas,
	leadoceanEndpointsNested,
} from './endpoints/catalog';
import type {
	LeadoceanEndpointInputs,
	LeadoceanEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LeadoceanSchema } from './schema';

export type LeadoceanPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create a LeadOcean key in your account with search and enrich scopes. */
	key?: string;
	hooks?: InternalLeadoceanPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof leadoceanEndpointsNested>;
};

/** One API key per connected account, sent in the `x-api-key` header. */
export const leadoceanAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type LeadoceanContext = CorsairPluginContext<
	typeof LeadoceanSchema,
	LeadoceanPluginOptions,
	undefined,
	typeof leadoceanAuthConfig
>;

export type LeadoceanKeyBuilderContext = KeyBuilderContext<
	LeadoceanPluginOptions,
	typeof leadoceanAuthConfig
>;

export type LeadoceanBoundEndpoints = BindEndpoints<
	typeof leadoceanEndpointsNested
>;

export type LeadoceanEndpoints = {
	[Id in keyof LeadoceanEndpointOutputs]: CorsairEndpoint<
		LeadoceanContext,
		LeadoceanEndpointInputs[Id],
		LeadoceanEndpointOutputs[Id]
	>;
};

export { leadoceanEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const leadoceanEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof leadoceanEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseLeadoceanPlugin<T extends LeadoceanPluginOptions> =
	CorsairPlugin<
		'leadocean',
		typeof LeadoceanSchema,
		typeof leadoceanEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof leadoceanAuthConfig
	>;

export type InternalLeadoceanPlugin =
	BaseLeadoceanPlugin<LeadoceanPluginOptions>;

export type ExternalLeadoceanPlugin<T extends LeadoceanPluginOptions> =
	BaseLeadoceanPlugin<T>;

export function leadocean<const T extends LeadoceanPluginOptions>(
	// Safe: every LeadoceanPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LeadoceanPluginOptions & T = {} as LeadoceanPluginOptions &
		T,
): ExternalLeadoceanPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'leadocean',
		schema: LeadoceanSchema,
		options: options,
		hooks: options.hooks,
		endpoints: leadoceanEndpointsNested,
		webhooks: {},
		authConfig: leadoceanAuthConfig,
		endpointMeta: leadoceanEndpointMeta,
		endpointSchemas: leadoceanEndpointSchemas,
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
		keyBuilder: async (ctx: LeadoceanKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// Older SDKs cannot distinguish an unscoped client from a selected account.
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined;
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key = stored || fallback;
			if (!key?.trim()) throw new AuthMissingError('leadocean', 'api_key');
			return key;
		},
	} satisfies InternalLeadoceanPlugin;
}

export {
	createLeadoceanOperation,
	getLeadoceanInputSchema,
	getLeadoceanOutputSchema,
	LEADOCEAN_OPERATION_IDS,
} from './endpoints';
export type {
	LeadoceanEndpointInputs,
	LeadoceanEndpointOutputs,
	LeadoceanJsonValue,
	LeadoceanOperationId,
} from './endpoints/types';
export {
	LeadoceanEndpointInputSchemas,
	LeadoceanEndpointOutputSchemas,
} from './endpoints/types';
