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
	meistertaskEndpointMeta as generatedEndpointMeta,
	meistertaskEndpointSchemas,
	meistertaskEndpointsNested,
} from './endpoints/catalog';
import type {
	MeisterTaskEndpointInputs,
	MeisterTaskEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MeisterTaskSchema } from './schema';

export type MeisterTaskPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** A MeisterTask personal access token. */
	key?: string;
	hooks?: InternalMeisterTaskPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof meistertaskEndpointsNested>;
};

/** A personal access token or OAuth authorization code connection per account. */
export const meistertaskAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type MeisterTaskContext = CorsairPluginContext<
	typeof MeisterTaskSchema,
	MeisterTaskPluginOptions,
	undefined,
	typeof meistertaskAuthConfig
>;

export type MeisterTaskKeyBuilderContext = KeyBuilderContext<
	MeisterTaskPluginOptions,
	typeof meistertaskAuthConfig
>;

export type MeisterTaskBoundEndpoints = BindEndpoints<
	typeof meistertaskEndpointsNested
>;

export type MeisterTaskEndpoints = {
	[Id in keyof MeisterTaskEndpointOutputs]: CorsairEndpoint<
		MeisterTaskContext,
		MeisterTaskEndpointInputs[Id],
		MeisterTaskEndpointOutputs[Id]
	>;
};

export { meistertaskEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const meistertaskEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof meistertaskEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMeisterTaskPlugin<T extends MeisterTaskPluginOptions> =
	CorsairPlugin<
		'meistertask',
		typeof MeisterTaskSchema,
		typeof meistertaskEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof meistertaskAuthConfig
	>;

export type InternalMeisterTaskPlugin =
	BaseMeisterTaskPlugin<MeisterTaskPluginOptions>;

export type ExternalMeisterTaskPlugin<T extends MeisterTaskPluginOptions> =
	BaseMeisterTaskPlugin<T>;

export function meistertask<const T extends MeisterTaskPluginOptions>(
	// Safe: every MeisterTaskPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MeisterTaskPluginOptions &
		T = {} as MeisterTaskPluginOptions & T,
): ExternalMeisterTaskPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'meistertask',
		schema: MeisterTaskSchema,
		options: options,
		hooks: options.hooks,
		endpoints: meistertaskEndpointsNested,
		webhooks: {},
		authConfig: meistertaskAuthConfig,
		oauthConfig: {
			providerName: 'MeisterTask',
			authUrl: 'https://www.mindmeister.com/oauth2/authorize',
			tokenUrl: 'https://www.mindmeister.com/oauth2/token',
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			scopes: ['userinfo.profile', 'userinfo.email', 'meistertask'],
		},
		endpointMeta: meistertaskEndpointMeta,
		endpointSchemas: meistertaskEndpointSchemas,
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
		keyBuilder: async (ctx: MeisterTaskKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2') {
				const token = await tryGetStoredKey(() => ctx.keys.get_access_token());
				const expiresAt = await tryGetStoredKey(() =>
					ctx.keys.get_expires_at(),
				);
				// MindMeister documents authorization_code and client_credentials only.
				const expiresMs =
					expiresAt && /^\d+$/.test(expiresAt)
						? Number(expiresAt) * 1000
						: expiresAt
							? Date.parse(expiresAt)
							: undefined;
				if (
					!token ||
					(expiresMs !== undefined &&
						Number.isFinite(expiresMs) &&
						expiresMs <= Date.now())
				) {
					throw new AuthMissingError('meistertask', 'oauth_2');
				}
				return token;
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			if (storedKey) return storedKey;
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;
			throw new AuthMissingError('meistertask', 'api_key');
		},
	} satisfies InternalMeisterTaskPlugin;
}

export {
	createMeisterTaskOperation,
	getMeisterTaskInputSchema,
	getMeisterTaskOutputSchema,
	MEISTERTASK_OPERATION_IDS,
} from './endpoints';
export type {
	MeisterTaskEndpointInputs,
	MeisterTaskEndpointOutputs,
	MeisterTaskJsonValue,
	MeisterTaskOperationId,
} from './endpoints/types';
export {
	MeisterTaskEndpointInputSchemas,
	MeisterTaskEndpointOutputSchemas,
} from './endpoints/types';
