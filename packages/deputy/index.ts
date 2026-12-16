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
	deputyEndpointSchemas,
	deputyEndpointsNested,
	deputyEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DeputyEndpointInputs,
	DeputyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DeputySchema } from './schema';

export type DeputyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Deputy permanent token (made by an administrator at https://<install>.<geo>.deputy.com/exec/devapp/oauth_clients), sent as a Bearer token. */
	key?: string;
	/** The account's host, such as acme.na.deputy.com (default tenant; a stored `host` wins). */
	host?: string;
	hooks?: InternalDeputyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof deputyEndpointsNested>;
};

/**
 * One token per connected account, with the account's host: Deputy serves each
 * account from https://<install>.<geo>.deputy.com.
 */
export const deputyAuthConfig = {
	api_key: { account: ['host'] as const },
} as const satisfies PluginAuthConfig;

export type DeputyContext = CorsairPluginContext<
	typeof DeputySchema,
	DeputyPluginOptions,
	undefined,
	typeof deputyAuthConfig
>;

export type DeputyKeyBuilderContext = KeyBuilderContext<
	DeputyPluginOptions,
	typeof deputyAuthConfig
>;

export type DeputyBoundEndpoints = BindEndpoints<typeof deputyEndpointsNested>;

export type DeputyEndpoints = {
	[Id in keyof DeputyEndpointOutputs]: CorsairEndpoint<
		DeputyContext,
		DeputyEndpointInputs[Id],
		DeputyEndpointOutputs[Id]
	>;
};

export { deputyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const deputyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof deputyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDeputyPlugin<T extends DeputyPluginOptions> = CorsairPlugin<
	'deputy',
	typeof DeputySchema,
	typeof deputyEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof deputyAuthConfig
>;

export type InternalDeputyPlugin = BaseDeputyPlugin<DeputyPluginOptions>;

export type ExternalDeputyPlugin<T extends DeputyPluginOptions> =
	BaseDeputyPlugin<T>;

export function deputy<const T extends DeputyPluginOptions>(
	// Safe: every DeputyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DeputyPluginOptions & T = {} as DeputyPluginOptions & T,
): ExternalDeputyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'deputy',
		schema: DeputySchema,
		options: options,
		hooks: options.hooks,
		endpoints: deputyEndpointsNested,
		webhooks: {},
		authConfig: deputyAuthConfig,
		endpointMeta: deputyEndpointMeta,
		endpointSchemas: deputyEndpointSchemas,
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
		keyBuilder: async (ctx: DeputyKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source !== 'endpoint') return '';
			if (local?.key) return local.key;

			// No token configured: AuthMissingError makes core ask the tenant to connect.
			// The token and the account's host are read together and bound into one
			// value, so the transport never resolves them separately.
			const [storedKey, host] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key()),
				tryGetStoredKey(() => ctx.keys?.get_host?.()),
			]);
			if (!storedKey) throw new AuthMissingError('deputy', 'api_key');
			if (!host) return storedKey;
			return JSON.stringify({ key: storedKey, host });
		},
	} satisfies InternalDeputyPlugin;
}

export {
	createDeputyOperation,
	DEPUTY_OPERATION_IDS,
	getDeputyInputSchema,
	getDeputyOutputSchema,
} from './endpoints';
export type {
	DeputyEndpointInputs,
	DeputyEndpointOutputs,
	DeputyJsonValue,
	DeputyOperationId,
} from './endpoints/types';
export {
	DeputyEndpointInputSchemas,
	DeputyEndpointOutputSchemas,
} from './endpoints/types';
