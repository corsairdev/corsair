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
	pumbleEndpointMeta as generatedEndpointMeta,
	pumbleEndpointSchemas,
	pumbleEndpointsNested,
} from './endpoints/catalog';
import type {
	PumbleEndpointInputs,
	PumbleEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PumbleSchema } from './schema';

export type PumblePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Pumble API key from the API Keys addon (`/api-keys generate` in Pumble), sent in the ApiKey header. It acts as the user who generated it. */
	key?: string;
	hooks?: InternalPumblePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pumbleEndpointsNested>;
};

/** One API key per connected account, sent in the `ApiKey` header. */
export const pumbleAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type PumbleContext = CorsairPluginContext<
	typeof PumbleSchema,
	PumblePluginOptions,
	undefined,
	typeof pumbleAuthConfig
>;

export type PumbleKeyBuilderContext = KeyBuilderContext<
	PumblePluginOptions,
	typeof pumbleAuthConfig
>;

export type PumbleBoundEndpoints = BindEndpoints<typeof pumbleEndpointsNested>;

export type PumbleEndpoints = {
	[Id in keyof PumbleEndpointOutputs]: CorsairEndpoint<
		PumbleContext,
		PumbleEndpointInputs[Id],
		PumbleEndpointOutputs[Id]
	>;
};

export { pumbleEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const pumbleEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof pumbleEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePumblePlugin<T extends PumblePluginOptions> = CorsairPlugin<
	'pumble',
	typeof PumbleSchema,
	typeof pumbleEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof pumbleAuthConfig
>;

export type InternalPumblePlugin = BasePumblePlugin<PumblePluginOptions>;

export type ExternalPumblePlugin<T extends PumblePluginOptions> =
	BasePumblePlugin<T>;

export function pumble<const T extends PumblePluginOptions>(
	// Safe: every PumblePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PumblePluginOptions & T = {} as PumblePluginOptions & T,
): ExternalPumblePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'pumble',
		schema: PumbleSchema,
		options: options,
		hooks: options.hooks,
		endpoints: pumbleEndpointsNested,
		webhooks: {},
		authConfig: pumbleAuthConfig,
		endpointMeta: pumbleEndpointMeta,
		endpointSchemas: pumbleEndpointSchemas,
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
		keyBuilder: async (ctx: PumbleKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source !== 'endpoint') return '';
			if (local?.key) return local?.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('pumble', 'api_key');
			return storedKey;
		},
	} satisfies InternalPumblePlugin;
}

export {
	createPumbleOperation,
	getPumbleInputSchema,
	getPumbleOutputSchema,
	PUMBLE_OPERATION_IDS,
} from './endpoints';
export type {
	PumbleEndpointInputs,
	PumbleEndpointOutputs,
	PumbleJsonValue,
	PumbleOperationId,
} from './endpoints/types';
export {
	PumbleEndpointInputSchemas,
	PumbleEndpointOutputSchemas,
} from './endpoints/types';
