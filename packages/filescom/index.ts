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
import { AuthMissingError, getHeader } from 'corsair/core';
import type { FilesComAuthOptions } from './auth';
import {
	checkFilesComStoredPairing,
	filescomAccountFields,
	resolveFilesComTarget,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	filescomEndpointSchemas,
	filescomEndpointsNested,
	filescomEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FilesComEndpointInputs,
	FilesComEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FilesComSchema } from './schema';
import {
	filescomWebhookSchemas,
	filescomWebhooks,
	matchFilesComTenant,
} from './webhooks';

export type FilesComPluginOptions = FilesComAuthOptions & {
	authType?: PickAuth<'api_key'>;
	webhookHooks?: InternalFilesComPlugin['webhookHooks'];
	/** A Files.com API key issued for the configured site and workspace. */
	key?: string;
	hooks?: InternalFilesComPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof filescomEndpointsNested>;
};

/**
 * One API key per connected account. The site subdomain is stored with the Files.com API key so the account stores it
 * beside the key (auth.ts reads it).
 */
export const filescomAuthConfig = {
	api_key: {
		account: filescomAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type FilesComContext = CorsairPluginContext<
	typeof FilesComSchema,
	FilesComPluginOptions,
	undefined,
	typeof filescomAuthConfig
>;

export type FilesComKeyBuilderContext = KeyBuilderContext<
	FilesComPluginOptions,
	typeof filescomAuthConfig
>;

export type FilesComBoundEndpoints = BindEndpoints<
	typeof filescomEndpointsNested
>;

export type FilesComEndpoints = {
	[Id in keyof FilesComEndpointOutputs]: CorsairEndpoint<
		FilesComContext,
		FilesComEndpointInputs[Id],
		FilesComEndpointOutputs[Id]
	>;
};

export { filescomEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const filescomEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof filescomEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFilesComPlugin<T extends FilesComPluginOptions> = CorsairPlugin<
	'filescom',
	typeof FilesComSchema,
	typeof filescomEndpointsNested,
	typeof filescomWebhooks,
	T,
	typeof defaultAuthType,
	typeof filescomAuthConfig
>;

export type InternalFilesComPlugin = BaseFilesComPlugin<FilesComPluginOptions>;

export type ExternalFilesComPlugin<T extends FilesComPluginOptions> =
	BaseFilesComPlugin<T>;

export function filescom<const T extends FilesComPluginOptions>(
	// Safe: every FilesComPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FilesComPluginOptions & T = {} as FilesComPluginOptions & T,
): ExternalFilesComPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'filescom',
		schema: FilesComSchema,
		options: options,
		hooks: options.hooks,
		endpoints: filescomEndpointsNested,
		webhooks: filescomWebhooks,
		webhookHooks: options.webhookHooks,
		webhookSchemas: filescomWebhookSchemas,
		authConfig: filescomAuthConfig,
		endpointMeta: filescomEndpointMeta,
		endpointSchemas: filescomEndpointSchemas,
		pluginWebhookMatcher: (request) =>
			Boolean(getHeader(request.headers, 'x-files-signature-v2')) &&
			matchFilesComTenant(request) !== null,
		pluginTenantWebhookMatcher: matchFilesComTenant,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: FilesComKeyBuilderContext, source) => {
			if (source === 'webhook') {
				return (
					(ctx.tenantId === 'default' ? options.webhookSecret : undefined) ??
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ??
					''
				);
			}
			if (ctx.tenantId === 'default' && options.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveFilesComTarget({ key: options.key, options });
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('filescom', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			if (ctx.tenantId === 'default')
				await checkFilesComStoredPairing(options, ctx.keys);
			await resolveFilesComTarget({ key: storedKey, options, keys: ctx.keys });
			return storedKey;
		},
	} satisfies InternalFilesComPlugin;
}

export {
	createFilesComOperation,
	FILESCOM_OPERATION_IDS,
	getFilesComInputSchema,
	getFilesComOutputSchema,
} from './endpoints';
export type {
	FilesComEndpointInputs,
	FilesComEndpointOutputs,
	FilesComJsonValue,
	FilesComOperationId,
} from './endpoints/types';
export {
	FilesComEndpointInputSchemas,
	FilesComEndpointOutputSchemas,
} from './endpoints/types';
