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
import { serializeIlovepdfKeys, tryGetStoredKey } from './client';
import {
	ilovepdfEndpointMeta as generatedEndpointMeta,
	ilovepdfEndpointSchemas,
	ilovepdfEndpointsNested,
} from './endpoints/catalog';
import type {
	IlovepdfEndpointInputs,
	IlovepdfEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { IlovepdfSchema } from './schema';

export type IlovepdfPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** The project's secret key (`secret_key_...`), with its public key (`project_public_...`) stored as `public_key`; both are on the API keys page of the iLoveAPI console (https://www.iloveapi.com/user/projects). Corsair signs a one-hour JWT with them for every call. */
	key?: string;
	/** The project's public key (`project_public_...`), from the same page. Needed with `key`. */
	publicKey?: string;
	/**
	 * Override the iLovePDF API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalIlovepdfPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ilovepdfEndpointsNested>;
};

/**
 * The project's secret key is the API key, and its public key is stored beside
 * it as `public_key`. Corsair signs a one-hour JWT with the pair for every call
 * and sends it in the `Authorization` header.
 */
export const ilovepdfAuthConfig = {
	api_key: { account: ['public_key'] as const },
} as const satisfies PluginAuthConfig;

export type IlovepdfContext = CorsairPluginContext<
	typeof IlovepdfSchema,
	IlovepdfPluginOptions,
	undefined,
	typeof ilovepdfAuthConfig
>;

export type IlovepdfKeyBuilderContext = KeyBuilderContext<
	IlovepdfPluginOptions,
	typeof ilovepdfAuthConfig
>;

export type IlovepdfBoundEndpoints = BindEndpoints<
	typeof ilovepdfEndpointsNested
>;

export type IlovepdfEndpoints = {
	[Id in keyof IlovepdfEndpointOutputs]: CorsairEndpoint<
		IlovepdfContext,
		IlovepdfEndpointInputs[Id],
		IlovepdfEndpointOutputs[Id]
	>;
};

export { ilovepdfEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const ilovepdfEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof ilovepdfEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseIlovepdfPlugin<T extends IlovepdfPluginOptions> = CorsairPlugin<
	'ilovepdf',
	typeof IlovepdfSchema,
	typeof ilovepdfEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof ilovepdfAuthConfig
>;

export type InternalIlovepdfPlugin = BaseIlovepdfPlugin<IlovepdfPluginOptions>;

export type ExternalIlovepdfPlugin<T extends IlovepdfPluginOptions> =
	BaseIlovepdfPlugin<T>;

export function ilovepdf<const T extends IlovepdfPluginOptions>(
	// Safe: every IlovepdfPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: IlovepdfPluginOptions & T = {} as IlovepdfPluginOptions & T,
): ExternalIlovepdfPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'ilovepdf',
		schema: IlovepdfSchema,
		options: options,
		hooks: options.hooks,
		endpoints: ilovepdfEndpointsNested,
		webhooks: {},
		authConfig: ilovepdfAuthConfig,
		endpointMeta: ilovepdfEndpointMeta,
		endpointSchemas: ilovepdfEndpointSchemas,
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
		keyBuilder: async (ctx: IlovepdfKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// Keys in options belong to the default tenant; any other tenant uses
			// the pair it stored when it connected.
			if (ctx.tenantId === 'default' && (options.key || options.publicKey)) {
				if (!options.key || !options.publicKey) {
					throw new Error(
						'iLovePDF needs both `key` (the secret key) and `publicKey` in the plugin options',
					);
				}
				return serializeIlovepdfKeys({
					secretKey: options.key,
					publicKey: options.publicKey,
				});
			}

			// No pair stored: AuthMissingError makes core ask the tenant to connect.
			const [secretKey, publicKey] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key()),
				tryGetStoredKey(() => ctx.keys?.get_public_key()),
			]);
			if (!secretKey || !publicKey) {
				throw new AuthMissingError('ilovepdf', 'api_key');
			}
			return serializeIlovepdfKeys({ secretKey, publicKey });
		},
	} satisfies InternalIlovepdfPlugin;
}

export {
	createIlovepdfOperation,
	getIlovepdfInputSchema,
	getIlovepdfOutputSchema,
	ILOVEPDF_OPERATION_IDS,
} from './endpoints';
export type {
	IlovepdfEndpointInputs,
	IlovepdfEndpointOutputs,
	IlovepdfJsonValue,
	IlovepdfOperationId,
} from './endpoints/types';
export {
	IlovepdfEndpointInputSchemas,
	IlovepdfEndpointOutputSchemas,
} from './endpoints/types';
