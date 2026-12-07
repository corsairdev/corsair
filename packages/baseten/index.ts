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
import type { BasetenAuthOptions } from './auth';
import {
	basetenAccountFields,
	checkBasetenStoredPairing,
	resolveBasetenTarget,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	basetenEndpointMeta as generatedEndpointMeta,
	basetenEndpointSchemas as generatedEndpointSchemas,
	basetenEndpointsNested as generatedEndpointsNested,
} from './endpoints/catalog';
import {
	deployedEndpointMeta,
	deployedEndpointSchemas,
	deployedEndpoints,
} from './endpoints/deployed';
import type {
	BasetenEndpointInputs,
	BasetenEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BasetenSchema } from './schema';

/**
 * The generated management and Model APIs operations, plus the hand-written
 * calls to deployed models and chains (endpoints/deployed.ts) under `inference`.
 */
export const basetenEndpointsNested = {
	...generatedEndpointsNested,
	inference: { ...generatedEndpointsNested.inference, ...deployedEndpoints },
} as const;

export const basetenEndpointSchemas = {
	...generatedEndpointSchemas,
	...deployedEndpointSchemas,
} as const;

export type BasetenPluginOptions = BasetenAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** A Baseten API key (Settings > API keys). A workspace key reaches every team; a team key only its team. */
	key?: string;
	hooks?: InternalBasetenPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof basetenEndpointsNested>;
};

/** One Baseten API key per connected account. */
export const basetenAuthConfig = {
	api_key: {
		account: basetenAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type BasetenContext = CorsairPluginContext<
	typeof BasetenSchema,
	BasetenPluginOptions,
	undefined,
	typeof basetenAuthConfig
>;

export type BasetenKeyBuilderContext = KeyBuilderContext<
	BasetenPluginOptions,
	typeof basetenAuthConfig
>;

export type BasetenBoundEndpoints = BindEndpoints<
	typeof basetenEndpointsNested
>;

export type BasetenEndpoints = {
	[Id in keyof BasetenEndpointOutputs]: CorsairEndpoint<
		BasetenContext,
		BasetenEndpointInputs[Id],
		BasetenEndpointOutputs[Id]
	>;
};

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const basetenEndpointMeta = {
	...generatedEndpointMeta,
	...deployedEndpointMeta,
} satisfies RequiredPluginEndpointMeta<typeof basetenEndpointsNested>;

const defaultAuthType = 'api_key' as const;

export type BaseBasetenPlugin<T extends BasetenPluginOptions> = CorsairPlugin<
	'baseten',
	typeof BasetenSchema,
	typeof basetenEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof basetenAuthConfig
>;

export type InternalBasetenPlugin = BaseBasetenPlugin<BasetenPluginOptions>;

export type ExternalBasetenPlugin<T extends BasetenPluginOptions> =
	BaseBasetenPlugin<T>;

export function baseten<const T extends BasetenPluginOptions>(
	// Safe: every BasetenPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BasetenPluginOptions & T = {} as BasetenPluginOptions & T,
): ExternalBasetenPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'baseten',
		schema: BasetenSchema,
		options: options,
		hooks: options.hooks,
		endpoints: basetenEndpointsNested,
		webhooks: {},
		authConfig: basetenAuthConfig,
		endpointMeta: basetenEndpointMeta,
		endpointSchemas: basetenEndpointSchemas,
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
		keyBuilder: async (ctx: BasetenKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveBasetenTarget({
					key: options.key,
					options,
					keys: ctx.keys,
				});
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('baseten', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkBasetenStoredPairing(options, ctx.keys);
			await resolveBasetenTarget({ key: storedKey, options, keys: ctx.keys });
			return storedKey;
		},
	} satisfies InternalBasetenPlugin;
}

export {
	BASETEN_OPERATION_IDS,
	createBasetenOperation,
	getBasetenInputSchema,
	getBasetenOutputSchema,
} from './endpoints';
export type {
	BasetenEndpointInputs,
	BasetenEndpointOutputs,
	BasetenJsonValue,
	BasetenOperationId,
} from './endpoints/types';
export {
	BasetenEndpointInputSchemas,
	BasetenEndpointOutputSchemas,
} from './endpoints/types';
