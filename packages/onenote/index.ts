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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { attachManagedRefreshAuth, getManagedAccessToken } from 'corsair/hub';
import {
	onenoteEndpointMeta as generatedEndpointMeta,
	onenoteEndpointSchemas,
	onenoteEndpointsNested,
} from './endpoints/catalog';
import type {
	OneNoteEndpointInputs,
	OneNoteEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OneNoteSchema } from './schema';

export type OneNotePluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Optional access token for a short-lived run. */
	key?: string;
	/**
	 * Use a trusted API proxy for the default tenant.
	 */
	baseUrl?: string;
	hooks?: InternalOneNotePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof onenoteEndpointsNested>;
};

export const onenoteAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type OneNoteContext = CorsairPluginContext<
	typeof OneNoteSchema,
	OneNotePluginOptions,
	undefined,
	typeof onenoteAuthConfig
>;

export type OneNoteKeyBuilderContext = KeyBuilderContext<
	OneNotePluginOptions,
	typeof onenoteAuthConfig
>;

export type OneNoteBoundEndpoints = BindEndpoints<
	typeof onenoteEndpointsNested
>;

export type OneNoteEndpoints = {
	[Id in keyof OneNoteEndpointOutputs]: CorsairEndpoint<
		OneNoteContext,
		OneNoteEndpointInputs[Id],
		OneNoteEndpointOutputs[Id]
	>;
};

export { onenoteEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const onenoteEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof onenoteEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://login.microsoftonline.com/common/oauth2/v2.0/token';

export type BaseOneNotePlugin<T extends OneNotePluginOptions> = CorsairPlugin<
	'onenote',
	typeof OneNoteSchema,
	typeof onenoteEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof onenoteAuthConfig
>;

export type InternalOneNotePlugin = BaseOneNotePlugin<OneNotePluginOptions>;

export type ExternalOneNotePlugin<T extends OneNotePluginOptions> =
	BaseOneNotePlugin<T>;

export function onenote<const T extends OneNotePluginOptions>(
	// Safe: every OneNotePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: OneNotePluginOptions & T = {} as OneNotePluginOptions & T,
): ExternalOneNotePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'onenote',
		schema: OneNoteSchema,
		options: options,
		hooks: options.hooks,
		endpoints: onenoteEndpointsNested,
		webhooks: {},
		authConfig: onenoteAuthConfig,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
			tokenUrl,
			scopes: ['offline_access', 'Notes.ReadWrite.All'],
		},
		endpointMeta: onenoteEndpointMeta,
		endpointSchemas: onenoteEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: OneNoteKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, { plugin: 'onenote', tokenUrl });
			}
			if (ctx.authType === 'managed' && ctx.hub) {
				const managed = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'onenote',
					tenantId: ctx.tenantId,
				};
				const result = await getManagedAccessToken(managed);
				await attachManagedRefreshAuth(ctx, managed);
				return result.accessToken;
			}
			throw new AuthMissingError('onenote', ctx.authType);
		},
	} satisfies InternalOneNotePlugin;
}

export {
	createOneNoteOperation,
	getOneNoteInputSchema,
	getOneNoteOutputSchema,
	ONENOTE_OPERATION_IDS,
} from './endpoints';
export type {
	OneNoteEndpointInputs,
	OneNoteEndpointOutputs,
	OneNoteJsonValue,
	OneNoteOperationId,
} from './endpoints/types';
export {
	OneNoteEndpointInputSchemas,
	OneNoteEndpointOutputSchemas,
} from './endpoints/types';
