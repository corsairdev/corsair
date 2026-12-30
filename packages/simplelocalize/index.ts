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
import type { SimpleLocalizeAuthOptions } from './auth';
import {
	resolveSimpleLocalizeTarget,
	simplelocalizeAccountFields,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	simplelocalizeEndpointMeta as generatedEndpointMeta,
	simplelocalizeEndpointSchemas,
	simplelocalizeEndpointsNested,
} from './endpoints/catalog';
import type {
	SimpleLocalizeEndpointInputs,
	SimpleLocalizeEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SimpleLocalizeSchema } from './schema';

export type SimpleLocalizePluginOptions = SimpleLocalizeAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** The project's API key (Settings > Credentials > API Key). */
	key?: string;
	hooks?: InternalSimpleLocalizePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof simplelocalizeEndpointsNested>;
};

/**
 * One project API key per connected account (Settings > Credentials > API Key).
 * The account can also store a personal token (personal_access_token) for the
 * routes that need one; auth.ts picks the header per route.
 */
export const simplelocalizeAuthConfig = {
	api_key: {
		account: simplelocalizeAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type SimpleLocalizeContext = CorsairPluginContext<
	typeof SimpleLocalizeSchema,
	SimpleLocalizePluginOptions,
	undefined,
	typeof simplelocalizeAuthConfig
>;

export type SimpleLocalizeKeyBuilderContext = KeyBuilderContext<
	SimpleLocalizePluginOptions,
	typeof simplelocalizeAuthConfig
>;

export type SimpleLocalizeBoundEndpoints = BindEndpoints<
	typeof simplelocalizeEndpointsNested
>;

export type SimpleLocalizeEndpoints = {
	[Id in keyof SimpleLocalizeEndpointOutputs]: CorsairEndpoint<
		SimpleLocalizeContext,
		SimpleLocalizeEndpointInputs[Id],
		SimpleLocalizeEndpointOutputs[Id]
	>;
};

export { simplelocalizeEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const simplelocalizeEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof simplelocalizeEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSimpleLocalizePlugin<T extends SimpleLocalizePluginOptions> =
	CorsairPlugin<
		'simplelocalize',
		typeof SimpleLocalizeSchema,
		typeof simplelocalizeEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof simplelocalizeAuthConfig
	>;

export type InternalSimpleLocalizePlugin =
	BaseSimpleLocalizePlugin<SimpleLocalizePluginOptions>;

export type ExternalSimpleLocalizePlugin<
	T extends SimpleLocalizePluginOptions,
> = BaseSimpleLocalizePlugin<T>;

export function simplelocalize<const T extends SimpleLocalizePluginOptions>(
	// Safe: every SimpleLocalizePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SimpleLocalizePluginOptions &
		T = {} as SimpleLocalizePluginOptions & T,
): ExternalSimpleLocalizePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'simplelocalize',
		schema: SimpleLocalizeSchema,
		options: options,
		hooks: options.hooks,
		endpoints: simplelocalizeEndpointsNested,
		webhooks: {},
		authConfig: simplelocalizeAuthConfig,
		endpointMeta: simplelocalizeEndpointMeta,
		endpointSchemas: simplelocalizeEndpointSchemas,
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
		keyBuilder: async (ctx: SimpleLocalizeKeyBuilderContext, source) => {
			const tenantOptions: SimpleLocalizePluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source !== 'endpoint') return '';
			if (tenantOptions.key) {
				// Fails fast (AuthMissingError) when the key cannot be used as configured.
				await resolveSimpleLocalizeTarget({
					key: tenantOptions.key,
					options: tenantOptions,
					keys: ctx.keys,
				});
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('simplelocalize', 'api_key');
			await resolveSimpleLocalizeTarget({
				key: storedKey,
				options: tenantOptions,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalSimpleLocalizePlugin;
}

export {
	createSimpleLocalizeOperation,
	getSimpleLocalizeInputSchema,
	getSimpleLocalizeOutputSchema,
	SIMPLELOCALIZE_OPERATION_IDS,
} from './endpoints';
export type {
	SimpleLocalizeEndpointInputs,
	SimpleLocalizeEndpointOutputs,
	SimpleLocalizeJsonValue,
	SimpleLocalizeOperationId,
} from './endpoints/types';
export {
	SimpleLocalizeEndpointInputSchemas,
	SimpleLocalizeEndpointOutputSchemas,
} from './endpoints/types';
