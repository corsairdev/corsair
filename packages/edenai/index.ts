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
	edenaiEndpointSchemas,
	edenaiEndpointsNested,
	edenaiEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	EdenAIEndpointInputs,
	EdenAIEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { EdenAISchema } from './schema';

export type EdenAIPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An Eden AI key, sent as a Bearer token. Model calls, files, batches, collections and async jobs take an API key (`sk-eden...`, Developers > API Keys); the organization endpoints (API keys, management keys, guardrails, roles, members, groups, usage, billing, whoami) take a management key (`mgmt-eden...`). Routing policies take either: a management key for the organization's, an API key for your own. A tenant holds one key, so give each key its own tenant when an agent needs both. */
	key?: string;
	/**
	 * Eden AI API base URL for the default tenant, such as the EU data
	 * residency endpoint (`https://api.eu.edenai.run`). Other accounts use the
	 * `base_url` stored with their key, else the global endpoint
	 * (`https://api.edenai.run`).
	 */
	baseUrl?: string;
	hooks?: InternalEdenAIPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof edenaiEndpointsNested>;
};

/**
 * One API key per connected account, sent in the `Authorization` header.
 * Declaring `account: ['base_url']` generates `ctx.keys.get_base_url()`: an
 * account that must keep data in Europe stores the EU endpoint there
 * (`https://api.eu.edenai.run`); left empty, calls go to the global endpoint.
 */
export const edenaiAuthConfig = {
	api_key: {
		account: ['base_url'] as const,
	},
} as const satisfies PluginAuthConfig;

export type EdenAIContext = CorsairPluginContext<
	typeof EdenAISchema,
	EdenAIPluginOptions,
	undefined,
	typeof edenaiAuthConfig
>;

export type EdenAIKeyBuilderContext = KeyBuilderContext<
	EdenAIPluginOptions,
	typeof edenaiAuthConfig
>;

export type EdenAIBoundEndpoints = BindEndpoints<typeof edenaiEndpointsNested>;

export type EdenAIEndpoints = {
	[Id in keyof EdenAIEndpointOutputs]: CorsairEndpoint<
		EdenAIContext,
		EdenAIEndpointInputs[Id],
		EdenAIEndpointOutputs[Id]
	>;
};

export { edenaiEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const edenaiEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof edenaiEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseEdenAIPlugin<T extends EdenAIPluginOptions> = CorsairPlugin<
	'edenai',
	typeof EdenAISchema,
	typeof edenaiEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof edenaiAuthConfig
>;

export type InternalEdenAIPlugin = BaseEdenAIPlugin<EdenAIPluginOptions>;

export type ExternalEdenAIPlugin<T extends EdenAIPluginOptions> =
	BaseEdenAIPlugin<T>;

export function edenai<const T extends EdenAIPluginOptions>(
	// Safe: every EdenAIPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: EdenAIPluginOptions & T = {} as EdenAIPluginOptions & T,
): ExternalEdenAIPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'edenai',
		schema: EdenAISchema,
		options: options,
		hooks: options.hooks,
		endpoints: edenaiEndpointsNested,
		webhooks: {},
		authConfig: edenaiAuthConfig,
		endpointMeta: edenaiEndpointMeta,
		endpointSchemas: edenaiEndpointSchemas,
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
		keyBuilder: async (ctx: EdenAIKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('edenai', 'api_key');
			return storedKey;
		},
	} satisfies InternalEdenAIPlugin;
}

export {
	createEdenAIOperation,
	EDENAI_OPERATION_IDS,
	getEdenAIInputSchema,
	getEdenAIOutputSchema,
} from './endpoints';
export type {
	EdenAIEndpointInputs,
	EdenAIEndpointOutputs,
	EdenAIJsonValue,
	EdenAIOperationId,
} from './endpoints/types';
export {
	EdenAIEndpointInputSchemas,
	EdenAIEndpointOutputSchemas,
} from './endpoints/types';
