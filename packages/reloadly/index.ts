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
import type { ReloadlyCredentials } from './credentials';
import {
	reloadlyEndpointMeta as generatedEndpointMeta,
	reloadlyEndpointSchemas,
	reloadlyEndpointsNested,
} from './endpoints/catalog';
import type {
	ReloadlyEndpointInputs,
	ReloadlyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ReloadlySchema } from './schema';

export type ReloadlyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Reloadly client secret for the default account. */
	key?: string;
	/** Reloadly client ID for the default account. */
	clientId?: string;
	/** Select the environment that issued the credentials. Defaults to sandbox. */
	environment?: 'sandbox' | 'production';
	hooks?: InternalReloadlyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof reloadlyEndpointsNested>;
};

/** Each account stores client credentials and its Reloadly environment. */
export const reloadlyAuthConfig = {
	api_key: { account: ['client_id', 'environment'] },
} as const satisfies PluginAuthConfig;

export type ReloadlyContext = CorsairPluginContext<
	typeof ReloadlySchema,
	ReloadlyPluginOptions,
	undefined,
	typeof reloadlyAuthConfig
>;

export type ReloadlyKeyBuilderContext = KeyBuilderContext<
	ReloadlyPluginOptions,
	typeof reloadlyAuthConfig
>;

export type ReloadlyBoundEndpoints = BindEndpoints<
	typeof reloadlyEndpointsNested
>;

export type ReloadlyEndpoints = {
	[Id in keyof ReloadlyEndpointOutputs]: CorsairEndpoint<
		ReloadlyContext,
		ReloadlyEndpointInputs[Id],
		ReloadlyEndpointOutputs[Id]
	>;
};

export { reloadlyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const reloadlyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof reloadlyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseReloadlyPlugin<T extends ReloadlyPluginOptions> = CorsairPlugin<
	'reloadly',
	typeof ReloadlySchema,
	typeof reloadlyEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof reloadlyAuthConfig
>;

export type InternalReloadlyPlugin = BaseReloadlyPlugin<ReloadlyPluginOptions>;

export type ExternalReloadlyPlugin<T extends ReloadlyPluginOptions> =
	BaseReloadlyPlugin<T>;

export function reloadly<const T extends ReloadlyPluginOptions>(
	// Safe: every ReloadlyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ReloadlyPluginOptions & T = {} as ReloadlyPluginOptions & T,
): ExternalReloadlyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'reloadly',
		schema: ReloadlySchema,
		options: options,
		hooks: options.hooks,
		endpoints: reloadlyEndpointsNested,
		webhooks: {},
		authConfig: reloadlyAuthConfig,
		endpointMeta: reloadlyEndpointMeta,
		endpointSchemas: reloadlyEndpointSchemas,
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
		keyBuilder: async (ctx: ReloadlyKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const [storedId, storedSecret, storedEnvironment] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_client_id?.()),
				tryGetStoredKey(() => ctx.keys?.get_api_key?.()),
				tryGetStoredKey(() => ctx.keys?.get_environment?.()),
			]);
			const isDefault = (ctx.tenantId ?? 'default') === 'default';
			const clientId = storedId || (isDefault ? options.clientId : undefined);
			const clientSecret =
				storedSecret || (isDefault ? options.key : undefined);
			if (!clientId || !clientSecret)
				throw new AuthMissingError('reloadly', 'api_key');
			const environment =
				storedEnvironment ||
				(isDefault ? options.environment : undefined) ||
				'sandbox';
			if (environment !== 'sandbox' && environment !== 'production') {
				throw new Error('Reloadly environment must be sandbox or production');
			}
			return JSON.stringify({
				clientId,
				clientSecret,
				sandbox: environment === 'sandbox',
			} satisfies ReloadlyCredentials);
		},
	} satisfies InternalReloadlyPlugin;
}

export {
	createReloadlyOperation,
	getReloadlyInputSchema,
	getReloadlyOutputSchema,
	RELOADLY_OPERATION_IDS,
} from './endpoints';
export type {
	ReloadlyEndpointInputs,
	ReloadlyEndpointOutputs,
	ReloadlyJsonValue,
	ReloadlyOperationId,
} from './endpoints/types';
export {
	ReloadlyEndpointInputSchemas,
	ReloadlyEndpointOutputSchemas,
} from './endpoints/types';
