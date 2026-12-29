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
	docupilotEndpointSchemas,
	docupilotEndpointsNested,
	docupilotEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DocupilotEndpointInputs,
	DocupilotEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DocupilotSchema } from './schema';

export type DocupilotPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use the base64-encoded API key and secret pair from the API Settings page. */
	key?: string;
	/**
	 * Override the Docupilot API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	/** Workspace ID for the default tenant. Named accounts use their stored workspace_id. */
	workspaceId?: string;
	hooks?: InternalDocupilotPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof docupilotEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const docupilotAuthConfig = {
	api_key: { account: ['workspace_id'] },
} as const satisfies PluginAuthConfig;

export type DocupilotContext = CorsairPluginContext<
	typeof DocupilotSchema,
	DocupilotPluginOptions,
	undefined,
	typeof docupilotAuthConfig
>;

export type DocupilotKeyBuilderContext = KeyBuilderContext<
	DocupilotPluginOptions,
	typeof docupilotAuthConfig
>;

export type DocupilotBoundEndpoints = BindEndpoints<
	typeof docupilotEndpointsNested
>;

export type DocupilotEndpoints = {
	[Id in keyof DocupilotEndpointOutputs]: CorsairEndpoint<
		DocupilotContext,
		DocupilotEndpointInputs[Id],
		DocupilotEndpointOutputs[Id]
	>;
};

export { docupilotEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const docupilotEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof docupilotEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDocupilotPlugin<T extends DocupilotPluginOptions> =
	CorsairPlugin<
		'docupilot',
		typeof DocupilotSchema,
		typeof docupilotEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof docupilotAuthConfig
	>;

export type InternalDocupilotPlugin =
	BaseDocupilotPlugin<DocupilotPluginOptions>;

export type ExternalDocupilotPlugin<T extends DocupilotPluginOptions> =
	BaseDocupilotPlugin<T>;

export function docupilot<const T extends DocupilotPluginOptions>(
	// Safe: every DocupilotPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DocupilotPluginOptions & T = {} as DocupilotPluginOptions &
		T,
): ExternalDocupilotPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'docupilot',
		schema: DocupilotSchema,
		options: options,
		hooks: options.hooks,
		endpoints: docupilotEndpointsNested,
		webhooks: {},
		authConfig: docupilotAuthConfig,
		endpointMeta: docupilotEndpointMeta,
		endpointSchemas: docupilotEndpointSchemas,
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
		keyBuilder: async (ctx: DocupilotKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('docupilot', 'api_key');
			return storedKey;
		},
	} satisfies InternalDocupilotPlugin;
}

export {
	createDocupilotOperation,
	DOCUPILOT_OPERATION_IDS,
	getDocupilotInputSchema,
	getDocupilotOutputSchema,
} from './endpoints';
export type {
	DocupilotEndpointInputs,
	DocupilotEndpointOutputs,
	DocupilotJsonValue,
	DocupilotOperationId,
} from './endpoints/types';
export {
	DocupilotEndpointInputSchemas,
	DocupilotEndpointOutputSchemas,
} from './endpoints/types';
