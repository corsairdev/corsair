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
	valyuEndpointMeta as generatedEndpointMeta,
	valyuEndpointSchemas,
	valyuEndpointsNested,
} from './endpoints/catalog';
import type {
	ValyuEndpointInputs,
	ValyuEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ValyuSchema } from './schema';

export type ValyuPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Valyu API key, sent in the `X-API-Key` header. Create one on the API keys page of the Valyu platform (https://platform.valyu.ai). A key can carry its own spend cap; requests over it answer 402 `spend_cap_reached`. */
	key?: string;
	/**
	 * Override the Valyu API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalValyuPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof valyuEndpointsNested>;
};

/** One API key per connected account, sent in the `X-API-Key` header. */
export const valyuAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ValyuContext = CorsairPluginContext<
	typeof ValyuSchema,
	ValyuPluginOptions,
	undefined,
	typeof valyuAuthConfig
>;

export type ValyuKeyBuilderContext = KeyBuilderContext<
	ValyuPluginOptions,
	typeof valyuAuthConfig
>;

export type ValyuBoundEndpoints = BindEndpoints<typeof valyuEndpointsNested>;

export type ValyuEndpoints = {
	[Id in keyof ValyuEndpointOutputs]: CorsairEndpoint<
		ValyuContext,
		ValyuEndpointInputs[Id],
		ValyuEndpointOutputs[Id]
	>;
};

export { valyuEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const valyuEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof valyuEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseValyuPlugin<T extends ValyuPluginOptions> = CorsairPlugin<
	'valyu',
	typeof ValyuSchema,
	typeof valyuEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof valyuAuthConfig
>;

export type InternalValyuPlugin = BaseValyuPlugin<ValyuPluginOptions>;

export type ExternalValyuPlugin<T extends ValyuPluginOptions> =
	BaseValyuPlugin<T>;

export function valyu<const T extends ValyuPluginOptions>(
	// Safe: every ValyuPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ValyuPluginOptions & T = {} as ValyuPluginOptions & T,
): ExternalValyuPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'valyu',
		schema: ValyuSchema,
		options: options,
		hooks: options.hooks,
		endpoints: valyuEndpointsNested,
		webhooks: {},
		authConfig: valyuAuthConfig,
		endpointMeta: valyuEndpointMeta,
		endpointSchemas: valyuEndpointSchemas,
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
		keyBuilder: async (ctx: ValyuKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('valyu', 'api_key');
			return storedKey;
		},
	} satisfies InternalValyuPlugin;
}

export {
	createValyuOperation,
	getValyuInputSchema,
	getValyuOutputSchema,
	VALYU_OPERATION_IDS,
} from './endpoints';
export type {
	ValyuEndpointInputs,
	ValyuEndpointOutputs,
	ValyuJsonValue,
	ValyuOperationId,
} from './endpoints/types';
export {
	ValyuEndpointInputSchemas,
	ValyuEndpointOutputSchemas,
} from './endpoints/types';
