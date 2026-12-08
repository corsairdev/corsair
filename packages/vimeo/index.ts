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
	vimeoEndpointMeta as generatedEndpointMeta,
	vimeoEndpointSchemas,
	vimeoEndpointsNested,
} from './endpoints/catalog';
import type {
	VimeoEndpointInputs,
	VimeoEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { VimeoSchema } from './schema';
import {
	matchesVimeoWebhook,
	vimeoWebhookSchemas,
	vimeoWebhooks,
} from './webhooks';

export type VimeoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Secret configured on the Vimeo app webhook. */
	webhookSecret?: string;
	webhookHooks?: InternalVimeoPlugin['webhookHooks'];
	/** A Vimeo personal access token with the scopes required by your API calls. */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://api.vimeo.com.
	 */
	baseUrl?: string;
	hooks?: InternalVimeoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof vimeoEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const vimeoAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type VimeoContext = CorsairPluginContext<
	typeof VimeoSchema,
	VimeoPluginOptions,
	undefined,
	typeof vimeoAuthConfig
>;

export type VimeoKeyBuilderContext = KeyBuilderContext<
	VimeoPluginOptions,
	typeof vimeoAuthConfig
>;

export type VimeoBoundEndpoints = BindEndpoints<typeof vimeoEndpointsNested>;

export type VimeoEndpoints = {
	[Id in keyof VimeoEndpointOutputs]: CorsairEndpoint<
		VimeoContext,
		VimeoEndpointInputs[Id],
		VimeoEndpointOutputs[Id]
	>;
};

export { vimeoEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const vimeoEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof vimeoEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseVimeoPlugin<T extends VimeoPluginOptions> = CorsairPlugin<
	'vimeo',
	typeof VimeoSchema,
	typeof vimeoEndpointsNested,
	typeof vimeoWebhooks,
	T,
	typeof defaultAuthType,
	typeof vimeoAuthConfig
>;

export type InternalVimeoPlugin = BaseVimeoPlugin<VimeoPluginOptions>;

export type ExternalVimeoPlugin<T extends VimeoPluginOptions> =
	BaseVimeoPlugin<T>;

export function vimeo<const T extends VimeoPluginOptions>(
	// Safe: every VimeoPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: VimeoPluginOptions & T = {} as VimeoPluginOptions & T,
): ExternalVimeoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'vimeo',
		schema: VimeoSchema,
		options: options,
		hooks: options.hooks,
		endpoints: vimeoEndpointsNested,
		webhooks: vimeoWebhooks,
		webhookSchemas: vimeoWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: vimeoAuthConfig,
		endpointMeta: vimeoEndpointMeta,
		endpointSchemas: vimeoEndpointSchemas,
		pluginWebhookMatcher: matchesVimeoWebhook,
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
		keyBuilder: async (ctx: VimeoKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const secret =
					(isDefaultTenant ? options.webhookSecret?.trim() : undefined) ||
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature()));
				if (!secret) throw new AuthMissingError('vimeo', 'webhook_signature');
				return secret;
			}
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('vimeo', 'api_key');
			return storedKey;
		},
	} satisfies InternalVimeoPlugin;
}

export {
	createVimeoOperation,
	getVimeoInputSchema,
	getVimeoOutputSchema,
	VIMEO_OPERATION_IDS,
} from './endpoints';
export type {
	VimeoEndpointInputs,
	VimeoEndpointOutputs,
	VimeoJsonValue,
	VimeoOperationId,
} from './endpoints/types';
export {
	VimeoEndpointInputSchemas,
	VimeoEndpointOutputSchemas,
} from './endpoints/types';
