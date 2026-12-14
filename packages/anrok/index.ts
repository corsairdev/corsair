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
	anrokEndpointSchemas,
	anrokEndpointsNested,
	anrokEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AnrokEndpointInputs,
	AnrokEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AnrokSchema } from './schema';

export type AnrokPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Anrok seller API key. */
	key?: string;
	hooks?: InternalAnrokPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof anrokEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const anrokAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AnrokContext = CorsairPluginContext<
	typeof AnrokSchema,
	AnrokPluginOptions,
	undefined,
	typeof anrokAuthConfig
>;

export type AnrokKeyBuilderContext = KeyBuilderContext<
	AnrokPluginOptions,
	typeof anrokAuthConfig
>;

export type AnrokBoundEndpoints = BindEndpoints<typeof anrokEndpointsNested>;

export type AnrokEndpoints = {
	[Id in keyof AnrokEndpointOutputs]: CorsairEndpoint<
		AnrokContext,
		AnrokEndpointInputs[Id],
		AnrokEndpointOutputs[Id]
	>;
};

export { anrokEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const anrokEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof anrokEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAnrokPlugin<T extends AnrokPluginOptions> = CorsairPlugin<
	'anrok',
	typeof AnrokSchema,
	typeof anrokEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof anrokAuthConfig
>;

export type InternalAnrokPlugin = BaseAnrokPlugin<AnrokPluginOptions>;

export type ExternalAnrokPlugin<T extends AnrokPluginOptions> =
	BaseAnrokPlugin<T>;

export function anrok<const T extends AnrokPluginOptions>(
	// Safe: every AnrokPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AnrokPluginOptions & T = {} as AnrokPluginOptions & T,
): ExternalAnrokPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'anrok',
		schema: AnrokSchema,
		options: options,
		hooks: options.hooks,
		endpoints: anrokEndpointsNested,
		webhooks: {},
		authConfig: anrokAuthConfig,
		endpointMeta: anrokEndpointMeta,
		endpointSchemas: anrokEndpointSchemas,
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
		keyBuilder: async (ctx: AnrokKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('anrok', 'api_key');
			return key;
		},
	} satisfies InternalAnrokPlugin;
}

export {
	ANROK_OPERATION_IDS,
	createAnrokOperation,
	getAnrokInputSchema,
	getAnrokOutputSchema,
} from './endpoints';
export type {
	AnrokEndpointInputs,
	AnrokEndpointOutputs,
	AnrokJsonValue,
	AnrokOperationId,
} from './endpoints/types';
export {
	AnrokEndpointInputSchemas,
	AnrokEndpointOutputSchemas,
} from './endpoints/types';
