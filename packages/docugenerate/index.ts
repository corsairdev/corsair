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
import type { DocuGenerateRegion } from './client';
import { tryGetStoredKey } from './client';
import {
	docugenerateEndpointSchemas,
	docugenerateEndpointsNested,
	docugenerateEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DocuGenerateEndpointInputs,
	DocuGenerateEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DocuGenerateSchema } from './schema';

export type DocuGeneratePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use the API key from Settings → Developers. */
	key?: string;
	/**
	 * Override the DocuGenerate API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	/** Region for the default account when no region is stored. */
	region?: DocuGenerateRegion;
	hooks?: InternalDocuGeneratePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof docugenerateEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const docugenerateAuthConfig = {
	api_key: { account: ['region'] as const },
} as const satisfies PluginAuthConfig;

export type DocuGenerateContext = CorsairPluginContext<
	typeof DocuGenerateSchema,
	DocuGeneratePluginOptions,
	undefined,
	typeof docugenerateAuthConfig
>;

export type DocuGenerateKeyBuilderContext = KeyBuilderContext<
	DocuGeneratePluginOptions,
	typeof docugenerateAuthConfig
>;

export type DocuGenerateBoundEndpoints = BindEndpoints<
	typeof docugenerateEndpointsNested
>;

export type DocuGenerateEndpoints = {
	[Id in keyof DocuGenerateEndpointOutputs]: CorsairEndpoint<
		DocuGenerateContext,
		DocuGenerateEndpointInputs[Id],
		DocuGenerateEndpointOutputs[Id]
	>;
};

export { docugenerateEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const docugenerateEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof docugenerateEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDocuGeneratePlugin<T extends DocuGeneratePluginOptions> =
	CorsairPlugin<
		'docugenerate',
		typeof DocuGenerateSchema,
		typeof docugenerateEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof docugenerateAuthConfig
	>;

export type InternalDocuGeneratePlugin =
	BaseDocuGeneratePlugin<DocuGeneratePluginOptions>;

export type ExternalDocuGeneratePlugin<T extends DocuGeneratePluginOptions> =
	BaseDocuGeneratePlugin<T>;

export function docugenerate<const T extends DocuGeneratePluginOptions>(
	// Safe: every DocuGeneratePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DocuGeneratePluginOptions &
		T = {} as DocuGeneratePluginOptions & T,
): ExternalDocuGeneratePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'docugenerate',
		schema: DocuGenerateSchema,
		options: options,
		hooks: options.hooks,
		endpoints: docugenerateEndpointsNested,
		webhooks: {},
		authConfig: docugenerateAuthConfig,
		endpointMeta: docugenerateEndpointMeta,
		endpointSchemas: docugenerateEndpointSchemas,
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
		keyBuilder: async (ctx: DocuGenerateKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const storedKey =
				stored || (ctx.tenantId === 'default' ? options.key : undefined);
			if (!storedKey) throw new AuthMissingError('docugenerate', 'api_key');
			return storedKey;
		},
	} satisfies InternalDocuGeneratePlugin;
}

export {
	createDocuGenerateOperation,
	DOCUGENERATE_OPERATION_IDS,
	getDocuGenerateInputSchema,
	getDocuGenerateOutputSchema,
} from './endpoints';
export type {
	DocuGenerateEndpointInputs,
	DocuGenerateEndpointOutputs,
	DocuGenerateJsonValue,
	DocuGenerateOperationId,
} from './endpoints/types';
export {
	DocuGenerateEndpointInputSchemas,
	DocuGenerateEndpointOutputSchemas,
} from './endpoints/types';
