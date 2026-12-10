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
	documintEndpointSchemas,
	documintEndpointsNested,
	documintEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DocumintEndpointInputs,
	DocumintEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DocumintSchema } from './schema';

export type DocumintPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use the API key from the Documint account settings. */
	key?: string;
	/**
	 * Override the Documint API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalDocumintPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof documintEndpointsNested>;
};

/** One API key per connected account, sent in the `api_key` header. */
export const documintAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DocumintContext = CorsairPluginContext<
	typeof DocumintSchema,
	DocumintPluginOptions,
	undefined,
	typeof documintAuthConfig
>;

export type DocumintKeyBuilderContext = KeyBuilderContext<
	DocumintPluginOptions,
	typeof documintAuthConfig
>;

export type DocumintBoundEndpoints = BindEndpoints<
	typeof documintEndpointsNested
>;

export type DocumintEndpoints = {
	[Id in keyof DocumintEndpointOutputs]: CorsairEndpoint<
		DocumintContext,
		DocumintEndpointInputs[Id],
		DocumintEndpointOutputs[Id]
	>;
};

export { documintEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const documintEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof documintEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDocumintPlugin<T extends DocumintPluginOptions> = CorsairPlugin<
	'documint',
	typeof DocumintSchema,
	typeof documintEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof documintAuthConfig
>;

export type InternalDocumintPlugin = BaseDocumintPlugin<DocumintPluginOptions>;

export type ExternalDocumintPlugin<T extends DocumintPluginOptions> =
	BaseDocumintPlugin<T>;

export function documint<const T extends DocumintPluginOptions>(
	// Safe: every DocumintPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DocumintPluginOptions & T = {} as DocumintPluginOptions & T,
): ExternalDocumintPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'documint',
		schema: DocumintSchema,
		options: options,
		hooks: options.hooks,
		endpoints: documintEndpointsNested,
		webhooks: {},
		authConfig: documintAuthConfig,
		endpointMeta: documintEndpointMeta,
		endpointSchemas: documintEndpointSchemas,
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
		keyBuilder: async (ctx: DocumintKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('documint', 'api_key');
			return storedKey;
		},
	} satisfies InternalDocumintPlugin;
}

export {
	createDocumintOperation,
	DOCUMINT_OPERATION_IDS,
	getDocumintInputSchema,
	getDocumintOutputSchema,
} from './endpoints';
export type {
	DocumintEndpointInputs,
	DocumintEndpointOutputs,
	DocumintJsonValue,
	DocumintOperationId,
} from './endpoints/types';
export {
	DocumintEndpointInputSchemas,
	DocumintEndpointOutputSchemas,
} from './endpoints/types';
