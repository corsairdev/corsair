import type {
	AuthTypes,
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { maintainxEndpoints } from './endpoints';
import { MaintainxEndpointMeta } from './endpoints/meta';
import { MaintainxEndpointSchemas } from './endpoints/schemas';
import type {
	MaintainxEndpointInputs,
	MaintainxEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MaintainxSchema } from './schema';

export type MaintainxPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalMaintainxPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof maintainxEndpoints>;
};

export type MaintainxContext = CorsairPluginContext<
	typeof MaintainxSchema,
	MaintainxPluginOptions
>;

export type MaintainxKeyBuilderContext =
	KeyBuilderContext<MaintainxPluginOptions>;
export type MaintainxEndpoints = typeof maintainxEndpoints;
export type MaintainxBoundEndpoints = BindEndpoints<typeof maintainxEndpoints>;

const defaultAuthType: AuthTypes = 'api_key';
const KEYLESS_OPERATIONS = new Set(['versions.list', 'workPermits.sign']);

const maintainxEndpointSchemas =
	MaintainxEndpointSchemas satisfies RequiredPluginEndpointSchemas<
		typeof maintainxEndpoints
	>;
const maintainxEndpointMeta =
	MaintainxEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof maintainxEndpoints
	>;

export const maintainxAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseMaintainxPlugin<T extends MaintainxPluginOptions> =
	CorsairPlugin<
		'maintainx',
		typeof MaintainxSchema,
		typeof maintainxEndpoints,
		Record<string, never>,
		T,
		typeof defaultAuthType
	>;

export type InternalMaintainxPlugin =
	BaseMaintainxPlugin<MaintainxPluginOptions>;
export type ExternalMaintainxPlugin<T extends MaintainxPluginOptions> =
	BaseMaintainxPlugin<T>;

export function maintainx<const T extends MaintainxPluginOptions>(
	incomingOptions: MaintainxPluginOptions & T = {} as MaintainxPluginOptions &
		T,
): ExternalMaintainxPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'maintainx',
		authConfig: maintainxAuthConfig,
		schema: MaintainxSchema,
		options,
		hooks: options.hooks,
		endpoints: maintainxEndpoints,
		webhooks: {},
		endpointMeta: maintainxEndpointMeta,
		endpointSchemas: maintainxEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...builtIns } = errorHandlers;
			const { DEFAULT: callerDefault, ...callers } =
				options.errorHandlers ?? {};
			return {
				...callers,
				...builtIns,
				...callers,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: MaintainxKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (KEYLESS_OPERATIONS.has(ctx.meteredOperationId ?? '')) return '';
			if (options.key !== undefined) return options.key;
			if (!ctx.keys) throw new AuthMissingError('maintainx', 'api_key');
			const key = await ctx.keys.get_api_key();
			if (!key) throw new AuthMissingError('maintainx', 'api_key');
			return key;
		},
	} satisfies InternalMaintainxPlugin;
}

export { MaintainxOperations, maintainxEndpoints } from './endpoints';
export type {
	MaintainxEndpointInputs,
	MaintainxEndpointOutputs,
	MaintainxRouteKey,
} from './endpoints/types';
