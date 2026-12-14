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
	leadsforgeEndpointMeta as generatedEndpointMeta,
	leadsforgeEndpointSchemas,
	leadsforgeEndpointsNested,
} from './endpoints/catalog';
import type {
	LeadsforgeEndpointInputs,
	LeadsforgeEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LeadsforgeSchema } from './schema';

export type LeadsforgePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create a key under Settings → API & MCP in Leadsforge. */
	key?: string;
	hooks?: InternalLeadsforgePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof leadsforgeEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const leadsforgeAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type LeadsforgeContext = CorsairPluginContext<
	typeof LeadsforgeSchema,
	LeadsforgePluginOptions,
	undefined,
	typeof leadsforgeAuthConfig
>;

export type LeadsforgeKeyBuilderContext = KeyBuilderContext<
	LeadsforgePluginOptions,
	typeof leadsforgeAuthConfig
>;

export type LeadsforgeBoundEndpoints = BindEndpoints<
	typeof leadsforgeEndpointsNested
>;

export type LeadsforgeEndpoints = {
	[Id in keyof LeadsforgeEndpointOutputs]: CorsairEndpoint<
		LeadsforgeContext,
		LeadsforgeEndpointInputs[Id],
		LeadsforgeEndpointOutputs[Id]
	>;
};

export { leadsforgeEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const leadsforgeEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof leadsforgeEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseLeadsforgePlugin<T extends LeadsforgePluginOptions> =
	CorsairPlugin<
		'leadsforge',
		typeof LeadsforgeSchema,
		typeof leadsforgeEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof leadsforgeAuthConfig
	>;

export type InternalLeadsforgePlugin =
	BaseLeadsforgePlugin<LeadsforgePluginOptions>;

export type ExternalLeadsforgePlugin<T extends LeadsforgePluginOptions> =
	BaseLeadsforgePlugin<T>;

export function leadsforge<const T extends LeadsforgePluginOptions>(
	// Safe: every LeadsforgePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LeadsforgePluginOptions & T = {} as LeadsforgePluginOptions &
		T,
): ExternalLeadsforgePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'leadsforge',
		schema: LeadsforgeSchema,
		options: options,
		hooks: options.hooks,
		endpoints: leadsforgeEndpointsNested,
		webhooks: {},
		authConfig: leadsforgeAuthConfig,
		endpointMeta: leadsforgeEndpointMeta,
		endpointSchemas: leadsforgeEndpointSchemas,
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
		keyBuilder: async (ctx: LeadsforgeKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('leadsforge', 'api_key');
			return storedKey;
		},
	} satisfies InternalLeadsforgePlugin;
}

export {
	createLeadsforgeOperation,
	getLeadsforgeInputSchema,
	getLeadsforgeOutputSchema,
	LEADSFORGE_OPERATION_IDS,
} from './endpoints';
export type {
	LeadsforgeEndpointInputs,
	LeadsforgeEndpointOutputs,
	LeadsforgeJsonValue,
	LeadsforgeOperationId,
} from './endpoints/types';
export {
	LeadsforgeEndpointInputSchemas,
	LeadsforgeEndpointOutputSchemas,
} from './endpoints/types';
