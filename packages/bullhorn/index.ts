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
import { bullhornOauthOrigin, makeBullhornSessionCache } from './auth';
import { tryGetStoredKey } from './client';
import {
	bullhornEndpointSchemas,
	bullhornEndpointsNested,
	bullhornEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BullhornEndpointInputs,
	BullhornEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BullhornSchema } from './schema';

export type BullhornPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/** Use a Bullhorn OAuth client and a Bullhorn user authorized for the REST API. */
	key?: string;
	/**
	 * Data-center identifier from Bullhorn loginInfo. Use an account field for named tenants.
	 */
	dataCenter?: string;
	hooks?: InternalBullhornPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof bullhornEndpointsNested>;
};

/** One API key per connected account, sent in the `BhRestToken` header. */
export const bullhornAuthConfig = {
	oauth_2: { account: ['data_center'] as const },
} as const satisfies PluginAuthConfig;

export type BullhornContext = CorsairPluginContext<
	typeof BullhornSchema,
	BullhornPluginOptions,
	undefined,
	typeof bullhornAuthConfig
>;

export type BullhornKeyBuilderContext = KeyBuilderContext<
	BullhornPluginOptions,
	typeof bullhornAuthConfig
>;

export type BullhornBoundEndpoints = BindEndpoints<
	typeof bullhornEndpointsNested
>;

export type BullhornEndpoints = {
	[Id in keyof BullhornEndpointOutputs]: CorsairEndpoint<
		BullhornContext,
		BullhornEndpointInputs[Id],
		BullhornEndpointOutputs[Id]
	>;
};

export { bullhornEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const bullhornEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof bullhornEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseBullhornPlugin<T extends BullhornPluginOptions> = CorsairPlugin<
	'bullhorn',
	typeof BullhornSchema,
	typeof bullhornEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof bullhornAuthConfig
>;

export type InternalBullhornPlugin = BaseBullhornPlugin<BullhornPluginOptions>;

export type ExternalBullhornPlugin<T extends BullhornPluginOptions> =
	BaseBullhornPlugin<T>;

export function bullhorn<const T extends BullhornPluginOptions>(
	// Safe: every BullhornPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BullhornPluginOptions & T = {} as BullhornPluginOptions & T,
): ExternalBullhornPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const session = makeBullhornSessionCache();
	return {
		id: 'bullhorn',
		schema: BullhornSchema,
		options: options,
		hooks: options.hooks,
		endpoints: bullhornEndpointsNested,
		webhooks: {},
		authConfig: bullhornAuthConfig,
		oauthConfig: {
			providerName: 'Bullhorn',
			authUrl: bullhornOauthOrigin(options.dataCenter) + '/oauth/authorize',
			tokenUrl: bullhornOauthOrigin(options.dataCenter) + '/oauth/token',
			scopes: [],
			requiresRegisteredRedirect: true,
		},
		endpointMeta: bullhornEndpointMeta,
		endpointSchemas: bullhornEndpointSchemas,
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
		keyBuilder: async (ctx: BullhornKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const tenantId = ctx.tenantId ?? 'default';
			const dataCenter =
				(await tryGetStoredKey(() => ctx.keys?.get_data_center())) ??
				(tenantId === 'default' ? options.dataCenter : undefined);
			let inlineAccess: string | undefined;
			if (tenantId === 'default' && options.key) {
				const [access, refresh] = await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_access_token()),
					tryGetStoredKey(() => ctx.keys?.get_refresh_token()),
				]);
				if (!access && !refresh) inlineAccess = options.key;
			}
			if (!inlineAccess && !ctx.keys)
				throw new AuthMissingError('bullhorn', 'oauth_2');
			const access =
				inlineAccess ??
				(await getOAuthAccessToken(ctx, {
					plugin: 'bullhorn',
					tokenUrl: bullhornOauthOrigin(dataCenter) + '/oauth/token',
				}));
			if (!access) throw new AuthMissingError('bullhorn', 'oauth_2');
			const refreshable = ctx as typeof ctx & {
				_refreshAuth?: () => Promise<string>;
				_invalidateSession?: (token: string) => Promise<void>;
				$getAccountId?: () => Promise<string>;
			};
			const cacheKey =
				ctx.keys && refreshable.$getAccountId
					? await refreshable.$getAccountId()
					: tenantId;
			refreshable._invalidateSession = (token) =>
				session.invalidate(cacheKey, token);
			const refresh = refreshable._refreshAuth;
			refreshable._refreshAuth = async () =>
				JSON.stringify(
					await session.get(
						cacheKey,
						refresh ? await refresh() : access,
						dataCenter,
					),
				);
			return JSON.stringify(await session.get(cacheKey, access, dataCenter));
		},
	} satisfies InternalBullhornPlugin;
}

export {
	BULLHORN_OPERATION_IDS,
	createBullhornOperation,
	getBullhornInputSchema,
	getBullhornOutputSchema,
} from './endpoints';
export type {
	BullhornEndpointInputs,
	BullhornEndpointOutputs,
	BullhornJsonValue,
	BullhornOperationId,
} from './endpoints/types';
export {
	BullhornEndpointInputSchemas,
	BullhornEndpointOutputSchemas,
} from './endpoints/types';
