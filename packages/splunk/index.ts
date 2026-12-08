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
import type { SplunkAuthOptions } from './auth';
import {
	checkSplunkStoredPairing,
	resolveSplunkTarget,
	splunkAccountFields,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	splunkEndpointMeta as generatedEndpointMeta,
	splunkEndpointSchemas,
	splunkEndpointsNested,
} from './endpoints/catalog';
import type {
	SplunkEndpointInputs,
	SplunkEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SplunkSchema } from './schema';

export type SplunkPluginOptions = SplunkAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** A Splunk authentication token or session key. */
	key?: string;
	hooks?: InternalSplunkPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof splunkEndpointsNested>;
};

/**
 * One API key per connected account. Set the management HTTPS origin. so the account stores it
 * beside the key (auth.ts reads it).
 */
export const splunkAuthConfig = {
	api_key: {
		account: splunkAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type SplunkContext = CorsairPluginContext<
	typeof SplunkSchema,
	SplunkPluginOptions,
	undefined,
	typeof splunkAuthConfig
>;

export type SplunkKeyBuilderContext = KeyBuilderContext<
	SplunkPluginOptions,
	typeof splunkAuthConfig
>;

export type SplunkBoundEndpoints = BindEndpoints<typeof splunkEndpointsNested>;

export type SplunkEndpoints = {
	[Id in keyof SplunkEndpointOutputs]: CorsairEndpoint<
		SplunkContext,
		SplunkEndpointInputs[Id],
		SplunkEndpointOutputs[Id]
	>;
};

export { splunkEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const splunkEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof splunkEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSplunkPlugin<T extends SplunkPluginOptions> = CorsairPlugin<
	'splunk',
	typeof SplunkSchema,
	typeof splunkEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof splunkAuthConfig
>;

export type InternalSplunkPlugin = BaseSplunkPlugin<SplunkPluginOptions>;

export type ExternalSplunkPlugin<T extends SplunkPluginOptions> =
	BaseSplunkPlugin<T>;

export function splunk<const T extends SplunkPluginOptions>(
	// Safe: every SplunkPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SplunkPluginOptions & T = {} as SplunkPluginOptions & T,
): ExternalSplunkPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'splunk',
		schema: SplunkSchema,
		options: options,
		hooks: options.hooks,
		endpoints: splunkEndpointsNested,
		webhooks: {},
		authConfig: splunkAuthConfig,
		endpointMeta: splunkEndpointMeta,
		endpointSchemas: splunkEndpointSchemas,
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
		keyBuilder: async (ctx: SplunkKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) {
				if (!options.instanceUrl) {
					throw new AuthMissingError(
						'splunk',
						'api_key',
						'Set instanceUrl with the option API key.',
					);
				}
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveSplunkTarget({
					key: options.key,
					options,
					keys: ctx.keys,
				});
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('splunk', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkSplunkStoredPairing(options, ctx.keys);
			await resolveSplunkTarget({ key: storedKey, options, keys: ctx.keys });
			return storedKey;
		},
	} satisfies InternalSplunkPlugin;
}

export {
	createSplunkOperation,
	getSplunkInputSchema,
	getSplunkOutputSchema,
	SPLUNK_OPERATION_IDS,
} from './endpoints';
export type {
	SplunkEndpointInputs,
	SplunkEndpointOutputs,
	SplunkJsonValue,
	SplunkOperationId,
} from './endpoints/types';
export {
	SplunkEndpointInputSchemas,
	SplunkEndpointOutputSchemas,
} from './endpoints/types';
