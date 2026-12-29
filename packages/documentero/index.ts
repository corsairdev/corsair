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
	documenteroEndpointSchemas,
	documenteroEndpointsNested,
	documenteroEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DocumenteroEndpointInputs,
	DocumenteroEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DocumenteroSchema } from './schema';

export type DocumenteroPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use the API key displayed in Documentero account settings. */
	key?: string;

	hooks?: InternalDocumenteroPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof documenteroEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const documenteroAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DocumenteroContext = CorsairPluginContext<
	typeof DocumenteroSchema,
	DocumenteroPluginOptions,
	undefined,
	typeof documenteroAuthConfig
>;

export type DocumenteroKeyBuilderContext = KeyBuilderContext<
	DocumenteroPluginOptions,
	typeof documenteroAuthConfig
>;

export type DocumenteroBoundEndpoints = BindEndpoints<
	typeof documenteroEndpointsNested
>;

export type DocumenteroEndpoints = {
	[Id in keyof DocumenteroEndpointOutputs]: CorsairEndpoint<
		DocumenteroContext,
		DocumenteroEndpointInputs[Id],
		DocumenteroEndpointOutputs[Id]
	>;
};

export { documenteroEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const documenteroEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof documenteroEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDocumenteroPlugin<T extends DocumenteroPluginOptions> =
	CorsairPlugin<
		'documentero',
		typeof DocumenteroSchema,
		typeof documenteroEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof documenteroAuthConfig
	>;

export type InternalDocumenteroPlugin =
	BaseDocumenteroPlugin<DocumenteroPluginOptions>;

export type ExternalDocumenteroPlugin<T extends DocumenteroPluginOptions> =
	BaseDocumenteroPlugin<T>;

export function documentero<const T extends DocumenteroPluginOptions>(
	// Safe: every DocumenteroPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DocumenteroPluginOptions &
		T = {} as DocumenteroPluginOptions & T,
): ExternalDocumenteroPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'documentero',
		schema: DocumenteroSchema,
		options: options,
		hooks: options.hooks,
		endpoints: documenteroEndpointsNested,
		webhooks: {},
		authConfig: documenteroAuthConfig,
		endpointMeta: documenteroEndpointMeta,
		endpointSchemas: documenteroEndpointSchemas,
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
		keyBuilder: async (ctx: DocumenteroKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const storedKey =
				stored || (ctx.tenantId === 'default' ? options.key : undefined);
			if (!storedKey) throw new AuthMissingError('documentero', 'api_key');
			return storedKey;
		},
	} satisfies InternalDocumenteroPlugin;
}

export {
	createDocumenteroOperation,
	DOCUMENTERO_OPERATION_IDS,
	getDocumenteroInputSchema,
	getDocumenteroOutputSchema,
} from './endpoints';
export type {
	DocumenteroEndpointInputs,
	DocumenteroEndpointOutputs,
	DocumenteroJsonValue,
	DocumenteroOperationId,
} from './endpoints/types';
export {
	DocumenteroEndpointInputSchemas,
	DocumenteroEndpointOutputSchemas,
} from './endpoints/types';
