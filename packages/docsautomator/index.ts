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
	docsautomatorEndpointSchemas,
	docsautomatorEndpointsNested,
	docsautomatorEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DocsAutomatorEndpointInputs,
	DocsAutomatorEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DocsAutomatorSchema } from './schema';
import {
	docsautomatorWebhookSchemas,
	docsautomatorWebhooks,
	matchDocsAutomatorTenant,
	matchDocsAutomatorWebhook,
} from './webhooks';

export type DocsAutomatorPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create a workspace API key under Settings → API keys. */
	key?: string;
	/**
	 * Override the DocsAutomator API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	/** Shared webhook credential for the default account. Use at least 16 characters. */
	webhookSecret?: string;
	webhookHooks?: InternalDocsAutomatorPlugin['webhookHooks'];
	hooks?: InternalDocsAutomatorPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof docsautomatorEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const docsautomatorAuthConfig = {
	api_key: { account: ['webhook_workspace_id', 'webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

export type DocsAutomatorContext = CorsairPluginContext<
	typeof DocsAutomatorSchema,
	DocsAutomatorPluginOptions,
	undefined,
	typeof docsautomatorAuthConfig
>;

export type DocsAutomatorKeyBuilderContext = KeyBuilderContext<
	DocsAutomatorPluginOptions,
	typeof docsautomatorAuthConfig
>;

export type DocsAutomatorBoundEndpoints = BindEndpoints<
	typeof docsautomatorEndpointsNested
>;

export type DocsAutomatorEndpoints = {
	[Id in keyof DocsAutomatorEndpointOutputs]: CorsairEndpoint<
		DocsAutomatorContext,
		DocsAutomatorEndpointInputs[Id],
		DocsAutomatorEndpointOutputs[Id]
	>;
};

export { docsautomatorEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const docsautomatorEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof docsautomatorEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDocsAutomatorPlugin<T extends DocsAutomatorPluginOptions> =
	CorsairPlugin<
		'docsautomator',
		typeof DocsAutomatorSchema,
		typeof docsautomatorEndpointsNested,
		typeof docsautomatorWebhooks,
		T,
		typeof defaultAuthType,
		typeof docsautomatorAuthConfig
	>;

export type InternalDocsAutomatorPlugin =
	BaseDocsAutomatorPlugin<DocsAutomatorPluginOptions>;

export type ExternalDocsAutomatorPlugin<T extends DocsAutomatorPluginOptions> =
	BaseDocsAutomatorPlugin<T>;

export function docsautomator<const T extends DocsAutomatorPluginOptions>(
	// Safe: every DocsAutomatorPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DocsAutomatorPluginOptions &
		T = {} as DocsAutomatorPluginOptions & T,
): ExternalDocsAutomatorPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'docsautomator',
		schema: DocsAutomatorSchema,
		options: options,
		hooks: options.hooks,
		endpoints: docsautomatorEndpointsNested,
		webhooks: docsautomatorWebhooks,
		webhookSchemas: docsautomatorWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: docsautomatorAuthConfig,
		endpointMeta: docsautomatorEndpointMeta,
		endpointSchemas: docsautomatorEndpointSchemas,
		pluginWebhookMatcher: matchDocsAutomatorWebhook,
		pluginTenantWebhookMatcher: matchDocsAutomatorTenant,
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
		keyBuilder: async (ctx: DocsAutomatorKeyBuilderContext, source) => {
			const isDefault = ctx.tenantId === 'default';
			if (source === 'webhook') {
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_secret(),
				);
				return stored || (isDefault ? options.webhookSecret : undefined) || '';
			}
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const key = stored || (isDefault ? options.key : undefined);
			if (!key) throw new AuthMissingError('docsautomator', 'api_key');
			return key;
		},
	} satisfies InternalDocsAutomatorPlugin;
}

export {
	createDocsAutomatorOperation,
	DOCSAUTOMATOR_OPERATION_IDS,
	getDocsAutomatorInputSchema,
	getDocsAutomatorOutputSchema,
} from './endpoints';
export type {
	DocsAutomatorEndpointInputs,
	DocsAutomatorEndpointOutputs,
	DocsAutomatorJsonValue,
	DocsAutomatorOperationId,
} from './endpoints/types';
export {
	DocsAutomatorEndpointInputSchemas,
	DocsAutomatorEndpointOutputSchemas,
} from './endpoints/types';
