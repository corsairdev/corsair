import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { connection, storedValue } from './client';
import {
	document360EndpointMeta,
	document360EndpointSchemas,
	document360Endpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { Document360Schema } from './schema';

export const document360AuthConfig = {
	api_key: { account: ['region'] as const },
} as const satisfies PluginAuthConfig;

export type Document360PluginOptions = {
	authType?: 'api_key';
	key?: string;
	region?: string;
	hooks?: Document360Plugin<Document360PluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof document360Endpoints>;
};

export type Document360Context = CorsairPluginContext<
	typeof Document360Schema,
	Document360PluginOptions,
	undefined,
	typeof document360AuthConfig
>;
export type Document360BoundEndpoints = BindEndpoints<
	typeof document360Endpoints
>;

export type Document360Plugin<T extends Document360PluginOptions> =
	CorsairPlugin<
		'document360',
		typeof Document360Schema,
		typeof document360Endpoints,
		{},
		T,
		'api_key',
		typeof document360AuthConfig
	>;

export { document360EndpointSchemas };

export function document360<const T extends Document360PluginOptions>(
	incoming: Document360PluginOptions & T = {} as Document360PluginOptions & T,
): Document360Plugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'document360',
		authConfig: document360AuthConfig,
		schema: Document360Schema,
		options,
		hooks: options.hooks,
		endpoints: document360Endpoints,
		webhooks: {},
		endpointMeta: document360EndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof document360Endpoints
		>,
		endpointSchemas: document360EndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				Document360PluginOptions,
				typeof document360AuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const [key, region] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_region?.()),
			]);
			const useDefaults =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const parsed = connection.safeParse({
				key: key ?? (useDefaults ? options.key : undefined),
				region: region ?? (useDefaults ? options.region : undefined),
			});
			if (!parsed.success) throw new AuthMissingError('document360', 'api_key');
			return JSON.stringify(parsed.data);
		},
	};
}
export {
	document360EndpointInputSchemas,
	document360EndpointOutputSchemas,
} from './endpoints/types';
