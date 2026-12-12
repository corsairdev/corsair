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
	opointEndpointMeta as generatedEndpointMeta,
	opointEndpointSchemas,
	opointEndpointsNested,
} from './endpoints/catalog';
import type {
	OpointEndpointInputs,
	OpointEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OpointSchema } from './schema';

export type OpointPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use the Opoint API token provisioned for the subscribed feed products. */
	key?: string;
	/**
	 * Override the Opoint API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalOpointPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof opointEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const opointAuthConfig = {
	api_key: { account: ['api_origin'] as const },
} as const satisfies PluginAuthConfig;

export type OpointContext = CorsairPluginContext<
	typeof OpointSchema,
	OpointPluginOptions,
	undefined,
	typeof opointAuthConfig
>;

export type OpointKeyBuilderContext = KeyBuilderContext<
	OpointPluginOptions,
	typeof opointAuthConfig
>;

export type OpointBoundEndpoints = BindEndpoints<typeof opointEndpointsNested>;

export type OpointEndpoints = {
	[Id in keyof OpointEndpointOutputs]: CorsairEndpoint<
		OpointContext,
		OpointEndpointInputs[Id],
		OpointEndpointOutputs[Id]
	>;
};

export { opointEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const opointEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof opointEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseOpointPlugin<T extends OpointPluginOptions> = CorsairPlugin<
	'opoint',
	typeof OpointSchema,
	typeof opointEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof opointAuthConfig
>;

export type InternalOpointPlugin = BaseOpointPlugin<OpointPluginOptions>;

export type ExternalOpointPlugin<T extends OpointPluginOptions> =
	BaseOpointPlugin<T>;

export function opoint<const T extends OpointPluginOptions>(
	// Safe: every OpointPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: OpointPluginOptions & T = {} as OpointPluginOptions & T,
): ExternalOpointPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'opoint',
		schema: OpointSchema,
		options: options,
		hooks: options.hooks,
		endpoints: opointEndpointsNested,
		webhooks: {},
		authConfig: opointAuthConfig,
		endpointMeta: opointEndpointMeta,
		endpointSchemas: opointEndpointSchemas,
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
		keyBuilder: async (ctx: OpointKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				stored?.trim() ||
				(ctx.tenantId === 'default' ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('opoint', 'api_key');
			return key;
		},
	} satisfies InternalOpointPlugin;
}

export {
	createOpointOperation,
	getOpointInputSchema,
	getOpointOutputSchema,
	OPOINT_OPERATION_IDS,
} from './endpoints';
export type {
	OpointEndpointInputs,
	OpointEndpointOutputs,
	OpointJsonValue,
	OpointOperationId,
} from './endpoints/types';
export {
	OpointEndpointInputSchemas,
	OpointEndpointOutputSchemas,
} from './endpoints/types';
