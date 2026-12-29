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
import { tryGetStoredKey } from './client';
import {
	buddyworksEndpointSchemas,
	buddyworksEndpointsNested,
	buddyworksEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BuddyworksEndpointInputs,
	BuddyworksEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BuddyworksSchema } from './schema';

export type BuddyworksPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** A scoped Buddy personal access token. */
	key?: string;
	/** Buddy API base for the default tenant. Use /api for a self-hosted installation. */
	baseUrl?: string;
	hooks?: InternalBuddyworksPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof buddyworksEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const buddyworksAuthConfig = {
	api_key: { account: ['api_origin'] },
	oauth_2: { account: ['api_origin'] },
} as const satisfies PluginAuthConfig;

export type BuddyworksContext = CorsairPluginContext<
	typeof BuddyworksSchema,
	BuddyworksPluginOptions,
	undefined,
	typeof buddyworksAuthConfig
>;

export type BuddyworksKeyBuilderContext = KeyBuilderContext<
	BuddyworksPluginOptions,
	typeof buddyworksAuthConfig
>;

export type BuddyworksBoundEndpoints = BindEndpoints<
	typeof buddyworksEndpointsNested
>;

export type BuddyworksEndpoints = {
	[Id in keyof BuddyworksEndpointOutputs]: CorsairEndpoint<
		BuddyworksContext,
		BuddyworksEndpointInputs[Id],
		BuddyworksEndpointOutputs[Id]
	>;
};

export { buddyworksEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const buddyworksEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof buddyworksEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBuddyworksPlugin<T extends BuddyworksPluginOptions> =
	CorsairPlugin<
		'buddyworks',
		typeof BuddyworksSchema,
		typeof buddyworksEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof buddyworksAuthConfig
	>;

export type InternalBuddyworksPlugin =
	BaseBuddyworksPlugin<BuddyworksPluginOptions>;

export type ExternalBuddyworksPlugin<T extends BuddyworksPluginOptions> =
	BaseBuddyworksPlugin<T>;

export function buddyworks<const T extends BuddyworksPluginOptions>(
	// Safe: every BuddyworksPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BuddyworksPluginOptions & T = {} as BuddyworksPluginOptions &
		T,
): ExternalBuddyworksPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'buddyworks',
		schema: BuddyworksSchema,
		options: options,
		hooks: options.hooks,
		endpoints: buddyworksEndpointsNested,
		webhooks: {},
		authConfig: buddyworksAuthConfig,
		oauthConfig: {
			providerName: 'Buddy',
			authUrl: 'https://api.buddy.works/oauth2/authorize',
			tokenUrl: 'https://api.buddy.works/oauth2/token',
			authParams: { type: 'web_server' },
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
			scopes: [
				'PIPELINE_MANAGE',
				'PIPELINE_READ',
				'PIPELINE_RUN',
				'PIPELINE_WRITE',
				'PROJECT_MANAGE',
				'PROJECT_READ',
				'PROJECT_WRITE',
				'REPOSITORY_READ',
				'WEBHOOK_MANAGE',
				'WEBHOOK_READ',
				'WORKSPACE_READ',
			],
		},
		endpointMeta: buddyworksEndpointMeta,
		endpointSchemas: buddyworksEndpointSchemas,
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
		keyBuilder: async (ctx: BuddyworksKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(
					ctx as Parameters<typeof getOAuthAccessToken>[0],
					{
						plugin: 'buddyworks',
						tokenUrl: 'https://api.buddy.works/oauth2/token',
						tokenAuthMethod: 'body',
					},
				);
			}
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('buddyworks', 'api_key');
			return key;
		},
	} satisfies InternalBuddyworksPlugin;
}

export {
	BUDDYWORKS_OPERATION_IDS,
	createBuddyworksOperation,
	getBuddyworksInputSchema,
	getBuddyworksOutputSchema,
} from './endpoints';
export type {
	BuddyworksEndpointInputs,
	BuddyworksEndpointOutputs,
	BuddyworksJsonValue,
	BuddyworksOperationId,
} from './endpoints/types';
export {
	BuddyworksEndpointInputSchemas,
	BuddyworksEndpointOutputSchemas,
} from './endpoints/types';
