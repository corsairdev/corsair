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
	pigmentEndpointMeta as generatedEndpointMeta,
	pigmentEndpointSchemas,
	pigmentEndpointsNested,
} from './endpoints/catalog';
import type {
	PigmentEndpointInputs,
	PigmentEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PigmentSchema } from './schema';

export type PigmentPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Workspace Admins can create scoped API keys at Workspace Settings > API Keys. Use the Modeling Metadata key for metadata routes. */
	key?: string;
	/** Key for the public Data Flows API. */
	dataFlowsKey?: string;
	/** Key for CSV exports. */
	exportKey?: string;
	/** Key with Files scope and Application permissions. */
	filesKey?: string;
	/** Key for configured imports. */
	importKey?: string;
	/**
	 * Override the Pigment API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalPigmentPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pigmentEndpointsNested>;
};

/** Each API group uses its own scoped key. */
export const pigmentAuthConfig = {
	api_key: {
		account: ['data_flows_key', 'export_key', 'files_key', 'import_key'],
	},
} as const satisfies PluginAuthConfig;

export type PigmentContext = CorsairPluginContext<
	typeof PigmentSchema,
	PigmentPluginOptions,
	undefined,
	typeof pigmentAuthConfig
>;

export type PigmentKeyBuilderContext = KeyBuilderContext<
	PigmentPluginOptions,
	typeof pigmentAuthConfig
>;

export type PigmentBoundEndpoints = BindEndpoints<
	typeof pigmentEndpointsNested
>;

export type PigmentEndpoints = {
	[Id in keyof PigmentEndpointOutputs]: CorsairEndpoint<
		PigmentContext,
		PigmentEndpointInputs[Id],
		PigmentEndpointOutputs[Id]
	>;
};

export { pigmentEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const pigmentEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof pigmentEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePigmentPlugin<T extends PigmentPluginOptions> = CorsairPlugin<
	'pigment',
	typeof PigmentSchema,
	typeof pigmentEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof pigmentAuthConfig
>;

export type InternalPigmentPlugin = BasePigmentPlugin<PigmentPluginOptions>;

export type ExternalPigmentPlugin<T extends PigmentPluginOptions> =
	BasePigmentPlugin<T>;

export function pigment<const T extends PigmentPluginOptions>(
	// Safe: every PigmentPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PigmentPluginOptions & T = {} as PigmentPluginOptions & T,
): ExternalPigmentPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'pigment',
		schema: PigmentSchema,
		options: options,
		hooks: options.hooks,
		endpoints: pigmentEndpointsNested,
		webhooks: {},
		authConfig: pigmentAuthConfig,
		endpointMeta: pigmentEndpointMeta,
		endpointSchemas: pigmentEndpointSchemas,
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
		keyBuilder: async (ctx: PigmentKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const scopedKeys = {
				dataFlows: [
					options.dataFlowsKey,
					() => ctx.keys?.get_data_flows_key?.(),
				],
				exports: [options.exportKey, () => ctx.keys?.get_export_key?.()],
				files: [options.filesKey, () => ctx.keys?.get_files_key?.()],
				imports: [options.importKey, () => ctx.keys?.get_import_key?.()],
				metadata: [options.key, () => ctx.keys?.get_api_key?.()],
			} as const;
			const group = ctx.meteredOperationId?.split('.')[0] ?? 'metadata';
			if (!Object.hasOwn(scopedKeys, group))
				throw new AuthMissingError('pigment', 'api_key');
			const [configuredKey, getStoredKey] =
				scopedKeys[group as keyof typeof scopedKeys];
			const storedKey = await tryGetStoredKey(getStoredKey);
			const key =
				storedKey ||
				((ctx.tenantId ?? 'default') === 'default' ? configuredKey : undefined);
			if (!key) throw new AuthMissingError('pigment', 'api_key');
			return key;
		},
	} satisfies InternalPigmentPlugin;
}

export {
	createPigmentOperation,
	getPigmentInputSchema,
	getPigmentOutputSchema,
	PIGMENT_OPERATION_IDS,
} from './endpoints';
export type {
	PigmentEndpointInputs,
	PigmentEndpointOutputs,
	PigmentJsonValue,
	PigmentOperationId,
} from './endpoints/types';
export {
	PigmentEndpointInputSchemas,
	PigmentEndpointOutputSchemas,
} from './endpoints/types';
