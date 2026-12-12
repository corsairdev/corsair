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
	dropleadsEndpointSchemas,
	dropleadsEndpointsNested,
	dropleadsEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DropleadsEndpointInputs,
	DropleadsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DropleadsSchema } from './schema';

export type DropleadsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Get an API key from the DropLeads dashboard. */
	key?: string;
	hooks?: InternalDropleadsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dropleadsEndpointsNested>;
};

/** One API key per connected account, sent in the `X-API-Key` header. */
export const dropleadsAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DropleadsContext = CorsairPluginContext<
	typeof DropleadsSchema,
	DropleadsPluginOptions,
	undefined,
	typeof dropleadsAuthConfig
>;

export type DropleadsKeyBuilderContext = KeyBuilderContext<
	DropleadsPluginOptions,
	typeof dropleadsAuthConfig
>;

export type DropleadsBoundEndpoints = BindEndpoints<
	typeof dropleadsEndpointsNested
>;

export type DropleadsEndpoints = {
	[Id in keyof DropleadsEndpointOutputs]: CorsairEndpoint<
		DropleadsContext,
		DropleadsEndpointInputs[Id],
		DropleadsEndpointOutputs[Id]
	>;
};

export { dropleadsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const dropleadsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof dropleadsEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDropleadsPlugin<T extends DropleadsPluginOptions> =
	CorsairPlugin<
		'dropleads',
		typeof DropleadsSchema,
		typeof dropleadsEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof dropleadsAuthConfig
	>;

export type InternalDropleadsPlugin =
	BaseDropleadsPlugin<DropleadsPluginOptions>;

export type ExternalDropleadsPlugin<T extends DropleadsPluginOptions> =
	BaseDropleadsPlugin<T>;

export function dropleads<const T extends DropleadsPluginOptions>(
	// Safe: every DropleadsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DropleadsPluginOptions & T = {} as DropleadsPluginOptions &
		T,
): ExternalDropleadsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'dropleads',
		schema: DropleadsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: dropleadsEndpointsNested,
		webhooks: {},
		authConfig: dropleadsAuthConfig,
		endpointMeta: dropleadsEndpointMeta,
		endpointSchemas: dropleadsEndpointSchemas,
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
		keyBuilder: async (ctx: DropleadsKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const fallback =
				(ctx.tenantId ?? 'default') === 'default' ? options.key : undefined;
			const key =
				(await tryGetStoredKey(() => ctx.keys?.get_api_key?.())) ?? fallback;
			if (!key) throw new AuthMissingError('dropleads', 'api_key');
			return key;
		},
	} satisfies InternalDropleadsPlugin;
}

export {
	createDropleadsOperation,
	DROPLEADS_OPERATION_IDS,
	getDropleadsInputSchema,
	getDropleadsOutputSchema,
} from './endpoints';
export type {
	DropleadsEndpointInputs,
	DropleadsEndpointOutputs,
	DropleadsJsonValue,
	DropleadsOperationId,
} from './endpoints/types';
export {
	DropleadsEndpointInputSchemas,
	DropleadsEndpointOutputSchemas,
} from './endpoints/types';
