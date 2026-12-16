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
	eagledocEndpointSchemas,
	eagledocEndpointsNested,
	eagledocEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	EagleDocEndpointInputs,
	EagleDocEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { EagleDocSchema } from './schema';

export type EagleDocPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Eagle Doc personal or business API key. */
	key?: string;

	hooks?: InternalEagleDocPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof eagledocEndpointsNested>;
};

/** One API key per connected account, sent in the `api-key` header. */
export const eagledocAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type EagleDocContext = CorsairPluginContext<
	typeof EagleDocSchema,
	EagleDocPluginOptions,
	undefined,
	typeof eagledocAuthConfig
>;

export type EagleDocKeyBuilderContext = KeyBuilderContext<
	EagleDocPluginOptions,
	typeof eagledocAuthConfig
>;

export type EagleDocBoundEndpoints = BindEndpoints<
	typeof eagledocEndpointsNested
>;

export type EagleDocEndpoints = {
	[Id in keyof EagleDocEndpointOutputs]: CorsairEndpoint<
		EagleDocContext,
		EagleDocEndpointInputs[Id],
		EagleDocEndpointOutputs[Id]
	>;
};

export { eagledocEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const eagledocEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof eagledocEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseEagleDocPlugin<T extends EagleDocPluginOptions> = CorsairPlugin<
	'eagledoc',
	typeof EagleDocSchema,
	typeof eagledocEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof eagledocAuthConfig
>;

export type InternalEagleDocPlugin = BaseEagleDocPlugin<EagleDocPluginOptions>;

export type ExternalEagleDocPlugin<T extends EagleDocPluginOptions> =
	BaseEagleDocPlugin<T>;

export function eagledoc<const T extends EagleDocPluginOptions>(
	// Safe: every EagleDocPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: EagleDocPluginOptions & T = {} as EagleDocPluginOptions & T,
): ExternalEagleDocPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'eagledoc',
		schema: EagleDocSchema,
		options: options,
		hooks: options.hooks,
		endpoints: eagledocEndpointsNested,
		webhooks: {},
		authConfig: eagledocAuthConfig,
		endpointMeta: eagledocEndpointMeta,
		endpointSchemas: eagledocEndpointSchemas,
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
		keyBuilder: async (ctx: EagleDocKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				stored ?? (ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('eagledoc', 'api_key');
			return key;
		},
	} satisfies InternalEagleDocPlugin;
}

export {
	createEagleDocOperation,
	EAGLEDOC_OPERATION_IDS,
	getEagleDocInputSchema,
	getEagleDocOutputSchema,
} from './endpoints';
export type {
	EagleDocEndpointInputs,
	EagleDocEndpointOutputs,
	EagleDocJsonValue,
	EagleDocOperationId,
} from './endpoints/types';
export {
	EagleDocEndpointInputSchemas,
	EagleDocEndpointOutputSchemas,
} from './endpoints/types';
