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
import { nationOrigin, tryGetStoredKey } from './client';
import {
	nationbuilderEndpointMeta as generatedEndpointMeta,
	nationbuilderEndpointSchemas,
	nationbuilderEndpointsNested,
} from './endpoints/catalog';
import type {
	NationBuilderEndpointInputs,
	NationBuilderEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { NationBuilderSchema } from './schema';

export type NationBuilderPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Use a v2 test token for a smoke test or connect a registered v2 OAuth application. */
	key?: string;
	/**
	 * Nation slug for default-tenant API calls and interactive OAuth consent.
	 */
	nationSlug?: string;
	hooks?: InternalNationBuilderPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof nationbuilderEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const nationbuilderAuthConfig = {
	api_key: { account: ['nation_slug'] as const },
	oauth_2: { account: ['nation_slug'] as const },
} as const satisfies PluginAuthConfig;

export type NationBuilderContext = CorsairPluginContext<
	typeof NationBuilderSchema,
	NationBuilderPluginOptions,
	undefined,
	typeof nationbuilderAuthConfig
>;

export type NationBuilderKeyBuilderContext = KeyBuilderContext<
	NationBuilderPluginOptions,
	typeof nationbuilderAuthConfig
>;

export type NationBuilderBoundEndpoints = BindEndpoints<
	typeof nationbuilderEndpointsNested
>;

export type NationBuilderEndpoints = {
	[Id in keyof NationBuilderEndpointOutputs]: CorsairEndpoint<
		NationBuilderContext,
		NationBuilderEndpointInputs[Id],
		NationBuilderEndpointOutputs[Id]
	>;
};

export { nationbuilderEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const nationbuilderEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof nationbuilderEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseNationBuilderPlugin<T extends NationBuilderPluginOptions> =
	CorsairPlugin<
		'nationbuilder',
		typeof NationBuilderSchema,
		typeof nationbuilderEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof nationbuilderAuthConfig
	>;

export type InternalNationBuilderPlugin =
	BaseNationBuilderPlugin<NationBuilderPluginOptions>;

export type ExternalNationBuilderPlugin<T extends NationBuilderPluginOptions> =
	BaseNationBuilderPlugin<T>;

export function nationbuilder<const T extends NationBuilderPluginOptions>(
	// Safe: every NationBuilderPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: NationBuilderPluginOptions &
		T = {} as NationBuilderPluginOptions & T,
): ExternalNationBuilderPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'nationbuilder',
		schema: NationBuilderSchema,
		options: options,
		hooks: options.hooks,
		endpoints: nationbuilderEndpointsNested,
		webhooks: {},
		authConfig: nationbuilderAuthConfig,
		...(options.nationSlug
			? {
					oauthConfig: {
						providerName: 'NationBuilder',
						authUrl: nationOrigin(options.nationSlug) + '/oauth/authorize',
						tokenUrl: nationOrigin(options.nationSlug) + '/oauth/token',
						scopes: ['default'],
						requiresRegisteredRedirect: true,
					},
				}
			: {}),
		endpointMeta: nationbuilderEndpointMeta,
		endpointSchemas: nationbuilderEndpointSchemas,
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
		keyBuilder: async (ctx: NationBuilderKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const isDefault = (ctx.tenantId ?? 'default') === 'default';
			const slug =
				(await tryGetStoredKey(() => ctx.keys?.get_nation_slug())) ??
				(isDefault ? options.nationSlug : undefined);
			if (!slug) throw new AuthMissingError('nationbuilder', ctx.authType);
			const baseUrl = nationOrigin(slug);
			const encode = (token: string) => JSON.stringify({ token, baseUrl });
			if (ctx.authType === 'oauth_2') {
				const access = await getOAuthAccessToken(ctx, {
					plugin: 'nationbuilder',
					tokenUrl: baseUrl + '/oauth/token',
					bodyFormat: 'json',
				});
				const refreshable = ctx as typeof ctx & {
					_refreshAuth?: () => Promise<string>;
				};
				const refresh = refreshable._refreshAuth;
				if (refresh)
					refreshable._refreshAuth = async () => encode(await refresh());
				return encode(access);
			}
			if (isDefault && options.key) return encode(options.key);

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('nationbuilder', 'api_key');
			return encode(storedKey);
		},
	} satisfies InternalNationBuilderPlugin;
}

export {
	createNationBuilderOperation,
	getNationBuilderInputSchema,
	getNationBuilderOutputSchema,
	NATIONBUILDER_OPERATION_IDS,
} from './endpoints';
export type {
	NationBuilderEndpointInputs,
	NationBuilderEndpointOutputs,
	NationBuilderJsonValue,
	NationBuilderOperationId,
} from './endpoints/types';
export {
	NationBuilderEndpointInputSchemas,
	NationBuilderEndpointOutputSchemas,
} from './endpoints/types';
