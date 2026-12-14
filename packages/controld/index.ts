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
	controldEndpointSchemas,
	controldEndpointsNested,
	controldEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	ControlDEndpointInputs,
	ControlDEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ControlDSchema } from './schema';

export type ControlDPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Control D API token. Read scope covers reads. Write scope is required for mutations. */
	key?: string;
	/** Sub-organization for the default tenant when no ID is stored. */
	organizationId?: string;
	hooks?: InternalControlDPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof controldEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const controldAuthConfig = {
	api_key: { account: ['organization_id'] as const },
} as const satisfies PluginAuthConfig;

export type ControlDContext = CorsairPluginContext<
	typeof ControlDSchema,
	ControlDPluginOptions,
	undefined,
	typeof controldAuthConfig
>;

export type ControlDKeyBuilderContext = KeyBuilderContext<
	ControlDPluginOptions,
	typeof controldAuthConfig
>;

export type ControlDBoundEndpoints = BindEndpoints<
	typeof controldEndpointsNested
>;

export type ControlDEndpoints = {
	[Id in keyof ControlDEndpointOutputs]: CorsairEndpoint<
		ControlDContext,
		ControlDEndpointInputs[Id],
		ControlDEndpointOutputs[Id]
	>;
};

export { controldEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const controldEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof controldEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseControlDPlugin<T extends ControlDPluginOptions> = CorsairPlugin<
	'controld',
	typeof ControlDSchema,
	typeof controldEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof controldAuthConfig
>;

export type InternalControlDPlugin = BaseControlDPlugin<ControlDPluginOptions>;

export type ExternalControlDPlugin<T extends ControlDPluginOptions> =
	BaseControlDPlugin<T>;

export function controld<const T extends ControlDPluginOptions>(
	// Safe: every ControlDPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ControlDPluginOptions & T = {} as ControlDPluginOptions & T,
): ExternalControlDPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'controld',
		schema: ControlDSchema,
		options: options,
		hooks: options.hooks,
		endpoints: controldEndpointsNested,
		webhooks: {},
		authConfig: controldAuthConfig,
		endpointMeta: controldEndpointMeta,
		endpointSchemas: controldEndpointSchemas,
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
		keyBuilder: async (ctx: ControlDKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const storedKey =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!storedKey) throw new AuthMissingError('controld', 'api_key');
			return storedKey;
		},
	} satisfies InternalControlDPlugin;
}

export {
	CONTROLD_OPERATION_IDS,
	createControlDOperation,
	getControlDInputSchema,
	getControlDOutputSchema,
} from './endpoints';
export type {
	ControlDEndpointInputs,
	ControlDEndpointOutputs,
	ControlDJsonValue,
	ControlDOperationId,
} from './endpoints/types';
export {
	ControlDEndpointInputSchemas,
	ControlDEndpointOutputSchemas,
} from './endpoints/types';
