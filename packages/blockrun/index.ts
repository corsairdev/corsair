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
	blockrunEndpointSchemas,
	blockrunEndpointsNested,
	blockrunEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BlockRunEndpointInputs,
	BlockRunEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BlockRunSchema } from './schema';

export type BlockRunPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use the Enterprise API key issued in the BlockRun dashboard. Model, media and search calls are charged to its account. */
	key?: string;
	/**
	 * Override the BlockRun API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalBlockRunPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof blockrunEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const blockrunAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BlockRunContext = CorsairPluginContext<
	typeof BlockRunSchema,
	BlockRunPluginOptions,
	undefined,
	typeof blockrunAuthConfig
>;

export type BlockRunKeyBuilderContext = KeyBuilderContext<
	BlockRunPluginOptions,
	typeof blockrunAuthConfig
>;

export type BlockRunBoundEndpoints = BindEndpoints<
	typeof blockrunEndpointsNested
>;

export type BlockRunEndpoints = {
	[Id in keyof BlockRunEndpointOutputs]: CorsairEndpoint<
		BlockRunContext,
		BlockRunEndpointInputs[Id],
		BlockRunEndpointOutputs[Id]
	>;
};

export { blockrunEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const blockrunEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof blockrunEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBlockRunPlugin<T extends BlockRunPluginOptions> = CorsairPlugin<
	'blockrun',
	typeof BlockRunSchema,
	typeof blockrunEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof blockrunAuthConfig
>;

export type InternalBlockRunPlugin = BaseBlockRunPlugin<BlockRunPluginOptions>;

export type ExternalBlockRunPlugin<T extends BlockRunPluginOptions> =
	BaseBlockRunPlugin<T>;

export function blockrun<const T extends BlockRunPluginOptions>(
	// Safe: every BlockRunPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BlockRunPluginOptions & T = {} as BlockRunPluginOptions & T,
): ExternalBlockRunPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'blockrun',
		schema: BlockRunSchema,
		options: options,
		hooks: options.hooks,
		endpoints: blockrunEndpointsNested,
		webhooks: {},
		authConfig: blockrunAuthConfig,
		endpointMeta: blockrunEndpointMeta,
		endpointSchemas: blockrunEndpointSchemas,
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
		keyBuilder: async (ctx: BlockRunKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const storedKey = (
				await tryGetStoredKey(() => ctx.keys?.get_api_key?.())
			)?.trim();
			if (storedKey) return storedKey;
			const optionKey = options.key?.trim();
			if (
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				optionKey
			)
				return optionKey;
			throw new AuthMissingError('blockrun', 'api_key');
		},
	} satisfies InternalBlockRunPlugin;
}

export {
	BLOCKRUN_OPERATION_IDS,
	createBlockRunOperation,
	getBlockRunInputSchema,
	getBlockRunOutputSchema,
} from './endpoints';
export type {
	BlockRunEndpointInputs,
	BlockRunEndpointOutputs,
	BlockRunJsonValue,
	BlockRunOperationId,
} from './endpoints/types';
export {
	BlockRunEndpointInputSchemas,
	BlockRunEndpointOutputSchemas,
} from './endpoints/types';
