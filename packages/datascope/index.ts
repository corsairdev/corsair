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
import { storedKey } from './client';
import {
	datascopeEndpointSchemas,
	datascopeEndpointsNested,
	datascopeEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DatascopeEndpointInputs,
	DatascopeEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DatascopeSchema } from './schema';
export type DatascopePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** DataScope API credential for the default tenant. */
	key?: string;

	hooks?: InternalDatascopePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof datascopeEndpointsNested>;
};

export const datascopeAuthConfig = {
	api_key: {
		account: [] as const,
	},
} as const satisfies PluginAuthConfig;

export type DatascopeContext = CorsairPluginContext<
	typeof DatascopeSchema,
	DatascopePluginOptions,
	undefined,
	typeof datascopeAuthConfig
>;

export type DatascopeKeyBuilderContext = KeyBuilderContext<
	DatascopePluginOptions,
	typeof datascopeAuthConfig
>;

export type DatascopeBoundEndpoints = BindEndpoints<
	typeof datascopeEndpointsNested
>;

export type DatascopeEndpoints = {
	[Id in keyof DatascopeEndpointOutputs]: CorsairEndpoint<
		DatascopeContext,
		DatascopeEndpointInputs[Id],
		DatascopeEndpointOutputs[Id]
	>;
};

export { datascopeEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const datascopeEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof datascopeEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDatascopePlugin<T extends DatascopePluginOptions> =
	CorsairPlugin<
		'datascope',
		typeof DatascopeSchema,
		typeof datascopeEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof datascopeAuthConfig
	>;

export type InternalDatascopePlugin =
	BaseDatascopePlugin<DatascopePluginOptions>;

export type ExternalDatascopePlugin<T extends DatascopePluginOptions> =
	BaseDatascopePlugin<T>;

export function datascope<const T extends DatascopePluginOptions>(
	// Safe: every DatascopePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DatascopePluginOptions & T = {} as DatascopePluginOptions &
		T,
): ExternalDatascopePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'datascope',
		schema: DatascopeSchema,
		options: options,
		hooks: options.hooks,
		endpoints: datascopeEndpointsNested,
		webhooks: {},
		authConfig: datascopeAuthConfig,
		endpointMeta: datascopeEndpointMeta,
		endpointSchemas: datascopeEndpointSchemas,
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
		keyBuilder: async (ctx: DatascopeKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!token?.trim()) throw new AuthMissingError('datascope', 'api_key');
			return token.trim();
		},
	} satisfies InternalDatascopePlugin;
}

export {
	createDatascopeOperation,
	DATASCOPE_OPERATION_IDS,
	getDatascopeInputSchema,
	getDatascopeOutputSchema,
} from './endpoints';
export type {
	DatascopeEndpointInputs,
	DatascopeEndpointOutputs,
	DatascopeJsonValue,
	DatascopeOperationId,
} from './endpoints/types';
export {
	DatascopeEndpointInputSchemas,
	DatascopeEndpointOutputSchemas,
} from './endpoints/types';
