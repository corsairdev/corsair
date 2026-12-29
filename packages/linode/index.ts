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
import { resolveManagedAccessToken } from 'corsair/hub';
import {
	linodeEndpointMeta as generatedEndpointMeta,
	linodeEndpointSchemas,
	linodeEndpointsNested,
} from './endpoints/catalog';
import type {
	LinodeEndpointInputs,
	LinodeEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LinodeSchema } from './schema';

export type LinodePluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** A Linode Cloud Manager personal access token. `managed` ignores it. */
	key?: string;
	hooks?: InternalLinodePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof linodeEndpointsNested>;
};

/**
 * `api_key`: a personal access token. `oauth_2`: a sign-in through your own
 * OAuth app. `managed`: a sign-in through Corsair Hub, which holds the app and
 * renews the token. All are sent in the `Authorization` header.
 */
export const linodeAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type LinodeContext = CorsairPluginContext<
	typeof LinodeSchema,
	LinodePluginOptions,
	undefined,
	typeof linodeAuthConfig
>;

export type LinodeKeyBuilderContext = KeyBuilderContext<
	LinodePluginOptions,
	typeof linodeAuthConfig
>;

export type LinodeBoundEndpoints = BindEndpoints<typeof linodeEndpointsNested>;

export type LinodeEndpoints = {
	[Id in keyof LinodeEndpointOutputs]: CorsairEndpoint<
		LinodeContext,
		LinodeEndpointInputs[Id],
		LinodeEndpointOutputs[Id]
	>;
};

export { linodeEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const linodeEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof linodeEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

/** Reads a stored value. An account nobody connected yet has no encryption key, which counts as nothing stored. */
async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export type BaseLinodePlugin<T extends LinodePluginOptions> = CorsairPlugin<
	'linode',
	typeof LinodeSchema,
	typeof linodeEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof linodeAuthConfig
>;

export type InternalLinodePlugin = BaseLinodePlugin<LinodePluginOptions>;

export type ExternalLinodePlugin<T extends LinodePluginOptions> =
	BaseLinodePlugin<T>;

export function linode<const T extends LinodePluginOptions>(
	// Safe: every LinodePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LinodePluginOptions & T = {} as LinodePluginOptions & T,
): ExternalLinodePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'linode',
		schema: LinodeSchema,
		options: options,
		hooks: options.hooks,
		endpoints: linodeEndpointsNested,
		webhooks: {},
		authConfig: linodeAuthConfig,
		oauthConfig: {
			providerName: 'Akamai Cloud Computing',
			authUrl: 'https://login.linode.com/oauth/authorize',
			tokenUrl: 'https://login.linode.com/oauth/token',
			scopes: [
				'linodes:read_write',
				'volumes:read_write',
				'images:read_only',
				'account:read_write',
				'events:read_only',
			],
			tokenAuthMethod: 'body',
		},
		endpointMeta: linodeEndpointMeta,
		endpointSchemas: linodeEndpointSchemas,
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
		keyBuilder: async (ctx: LinodeKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// Corsair's Linode app issued the token. A missing connection never
			// falls back to the key option, which is someone's own account.
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('linode', 'managed');
				const token = await storedValue(() =>
					resolveManagedAccessToken(ctx, 'linode'),
				);
				if (!token) throw new AuthMissingError('linode', 'managed');
				return token;
			}
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(
					ctx as Parameters<typeof getOAuthAccessToken>[0],
					{
						plugin: 'linode',
						tokenUrl: 'https://login.linode.com/oauth/token',
						tokenAuthMethod: 'body',
					},
				);
			}
			const stored = await storedValue(() => ctx.keys?.get_api_key());
			const token =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!token) throw new AuthMissingError('linode', 'api_key');
			return token;
		},
	} satisfies InternalLinodePlugin;
}

export {
	createLinodeOperation,
	getLinodeInputSchema,
	getLinodeOutputSchema,
	LINODE_OPERATION_IDS,
} from './endpoints';
export type {
	LinodeEndpointInputs,
	LinodeEndpointOutputs,
	LinodeJsonValue,
	LinodeOperationId,
} from './endpoints/types';
export {
	LinodeEndpointInputSchemas,
	LinodeEndpointOutputSchemas,
} from './endpoints/types';
