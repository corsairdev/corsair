import type {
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
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { DatabuddySchema } from './schema';

const authType = 'api_key' as const;

export const databuddyAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

const webhooks = {} as const;

export type DatabuddyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: BaseDatabuddyPlugin<DatabuddyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type DatabuddyContext = CorsairPluginContext<
	typeof DatabuddySchema,
	DatabuddyPluginOptions,
	undefined,
	typeof databuddyAuthConfig
>;

export type DatabuddyBoundEndpoints = BindEndpoints<typeof endpoints>;

export type BaseDatabuddyPlugin<T extends DatabuddyPluginOptions> =
	CorsairPlugin<
		'databuddy',
		typeof DatabuddySchema,
		typeof endpoints,
		typeof webhooks,
		T,
		typeof authType,
		typeof databuddyAuthConfig
	>;

export const databuddyEndpointSchemas =
	endpointSchemas satisfies RequiredPluginEndpointSchemas<typeof endpoints>;

export function databuddy<const T extends DatabuddyPluginOptions>(
	incomingOptions: DatabuddyPluginOptions & T = {} as DatabuddyPluginOptions &
		T,
): BaseDatabuddyPlugin<T> {
	const options = { ...incomingOptions, authType };
	return {
		id: 'databuddy',
		authConfig: databuddyAuthConfig,
		schema: DatabuddySchema,
		options,
		hooks: options.hooks,
		endpoints,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: databuddyEndpointSchemas,
		webhooks,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (
			ctx: KeyBuilderContext<
				DatabuddyPluginOptions,
				typeof databuddyAuthConfig
			>,
			source,
		) => {
			if (
				source !== 'endpoint' ||
				ctx.meteredOperationId === 'analytics.listQueryTypes'
			) {
				return '';
			}
			if (options.key) return options.key;
			const key = await ctx.keys.get_api_key();
			if (!key) throw new AuthMissingError('databuddy', authType);
			return key;
		},
	} satisfies BaseDatabuddyPlugin<DatabuddyPluginOptions>;
}

export * from './endpoints/types';
