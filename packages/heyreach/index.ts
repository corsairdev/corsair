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
import type { HeyReachAuthOptions } from './auth';
import { heyreachAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	heyreachEndpointMeta as generatedEndpointMeta,
	heyreachEndpointSchemas,
	heyreachEndpointsNested,
} from './endpoints/catalog';
import type {
	HeyReachEndpointInputs,
	HeyReachEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HeyReachSchema } from './schema';

export type HeyReachPluginOptions = HeyReachAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** A HeyReach API key from the corresponding workspace or organization. */
	key?: string;
	hooks?: InternalHeyReachPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof heyreachEndpointsNested>;
};

export const heyreachAuthConfig = {
	api_key: {
		account: heyreachAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type HeyReachContext = CorsairPluginContext<
	typeof HeyReachSchema,
	HeyReachPluginOptions,
	undefined,
	typeof heyreachAuthConfig
>;

export type HeyReachKeyBuilderContext = KeyBuilderContext<
	HeyReachPluginOptions,
	typeof heyreachAuthConfig
>;

export type HeyReachBoundEndpoints = BindEndpoints<
	typeof heyreachEndpointsNested
>;

export type HeyReachEndpoints = {
	[Id in keyof HeyReachEndpointOutputs]: CorsairEndpoint<
		HeyReachContext,
		HeyReachEndpointInputs[Id],
		HeyReachEndpointOutputs[Id]
	>;
};

export { heyreachEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const heyreachEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof heyreachEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseHeyReachPlugin<T extends HeyReachPluginOptions> = CorsairPlugin<
	'heyreach',
	typeof HeyReachSchema,
	typeof heyreachEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof heyreachAuthConfig
>;

export type InternalHeyReachPlugin = BaseHeyReachPlugin<HeyReachPluginOptions>;

export type ExternalHeyReachPlugin<T extends HeyReachPluginOptions> =
	BaseHeyReachPlugin<T>;

export function heyreach<const T extends HeyReachPluginOptions>(
	// Safe: every HeyReachPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HeyReachPluginOptions & T = {} as HeyReachPluginOptions & T,
): ExternalHeyReachPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'heyreach',
		schema: HeyReachSchema,
		options: options,
		hooks: options.hooks,
		endpoints: heyreachEndpointsNested,
		webhooks: {},
		authConfig: heyreachAuthConfig,
		endpointMeta: heyreachEndpointMeta,
		endpointSchemas: heyreachEndpointSchemas,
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
						([name]) => !(name in callerHandlers),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: HeyReachKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const storedKey = await tryGetStoredKey(async () =>
				ctx.keys?.get_api_key?.(),
			);
			if (!storedKey && ctx.tenantId === 'default' && options.key)
				return options.key;
			if (!storedKey) throw new AuthMissingError('heyreach', 'api_key');
			return storedKey;
		},
	} satisfies InternalHeyReachPlugin;
}

export {
	createHeyReachOperation,
	getHeyReachInputSchema,
	getHeyReachOutputSchema,
	HEYREACH_OPERATION_IDS,
} from './endpoints';
export type {
	HeyReachEndpointInputs,
	HeyReachEndpointOutputs,
	HeyReachJsonValue,
	HeyReachOperationId,
} from './endpoints/types';
export {
	HeyReachEndpointInputSchemas,
	HeyReachEndpointOutputSchemas,
} from './endpoints/types';
