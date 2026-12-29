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
import type { DattoRmmCredentials } from './auth';
import {
	createDattoRmmConnectionResolver,
	dattormmAccountFields,
} from './auth';
import {
	dattormmEndpointSchemas,
	dattormmEndpointsNested,
	dattormmEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DattoRmmEndpointInputs,
	DattoRmmEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DattoRmmSchema } from './schema';

export type DattoRmmPluginOptions = DattoRmmCredentials & {
	authType?: PickAuth<'api_key'>;
	hooks?: InternalDattoRmmPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dattormmEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const dattormmAuthConfig = {
	api_key: { account: dattormmAccountFields },
} as const satisfies PluginAuthConfig;

export type DattoRmmContext = CorsairPluginContext<
	typeof DattoRmmSchema,
	DattoRmmPluginOptions,
	undefined,
	typeof dattormmAuthConfig
>;

export type DattoRmmKeyBuilderContext = KeyBuilderContext<
	DattoRmmPluginOptions,
	typeof dattormmAuthConfig
>;

export type DattoRmmBoundEndpoints = BindEndpoints<
	typeof dattormmEndpointsNested
>;

export type DattoRmmEndpoints = {
	[Id in keyof DattoRmmEndpointOutputs]: CorsairEndpoint<
		DattoRmmContext,
		DattoRmmEndpointInputs[Id],
		DattoRmmEndpointOutputs[Id]
	>;
};

export { dattormmEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const dattormmEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof dattormmEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDattoRmmPlugin<T extends DattoRmmPluginOptions> = CorsairPlugin<
	'dattormm',
	typeof DattoRmmSchema,
	typeof dattormmEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof dattormmAuthConfig
>;

export type InternalDattoRmmPlugin = BaseDattoRmmPlugin<DattoRmmPluginOptions>;

export type ExternalDattoRmmPlugin<T extends DattoRmmPluginOptions> =
	BaseDattoRmmPlugin<T>;

export function dattormm<const T extends DattoRmmPluginOptions>(
	// Safe: every DattoRmmPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DattoRmmPluginOptions & T = {} as DattoRmmPluginOptions & T,
): ExternalDattoRmmPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const connection = createDattoRmmConnectionResolver();
	return {
		id: 'dattormm',
		schema: DattoRmmSchema,
		options: options,
		hooks: options.hooks,
		endpoints: dattormmEndpointsNested,
		webhooks: {},
		authConfig: dattormmAuthConfig,
		endpointMeta: dattormmEndpointMeta,
		endpointSchemas: dattormmEndpointSchemas,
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
		keyBuilder: async (ctx: DattoRmmKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const tenant = ctx.tenantId ?? 'default';
			const endpointCtx = ctx as DattoRmmKeyBuilderContext & {
				_refreshAuth?: () => Promise<string>;
				invalidateDattoRmmToken?: (token: string) => Promise<void>;
			};
			endpointCtx._refreshAuth = () =>
				connection.resolve(tenant, options, ctx.keys);
			endpointCtx.invalidateDattoRmmToken = (token) =>
				connection.invalidate(tenant, token);
			return connection.resolve(tenant, options, ctx.keys);
		},
	} satisfies InternalDattoRmmPlugin;
}

export {
	createDattoRmmOperation,
	DATTORMM_OPERATION_IDS,
	getDattoRmmInputSchema,
	getDattoRmmOutputSchema,
} from './endpoints';
export type {
	DattoRmmEndpointInputs,
	DattoRmmEndpointOutputs,
	DattoRmmJsonValue,
	DattoRmmOperationId,
} from './endpoints/types';
export {
	DattoRmmEndpointInputSchemas,
	DattoRmmEndpointOutputSchemas,
} from './endpoints/types';
