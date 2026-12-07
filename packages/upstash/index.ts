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
import { endpoints, metadata } from './endpoints';
import { upstashEndpointSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { UpstashSchema } from './schema';

export const upstashAuthConfig = {
	api_key: { account: ['email'] },
} as const satisfies PluginAuthConfig;

export type UpstashPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Email shown in Upstash Account. */
	email?: string;
	/** Developer API key for that account. */
	key?: string;
	hooks?: InternalUpstashPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type UpstashContext = CorsairPluginContext<
	typeof UpstashSchema,
	UpstashPluginOptions,
	undefined,
	typeof upstashAuthConfig
>;
export type UpstashKeyBuilderContext = KeyBuilderContext<
	UpstashPluginOptions,
	typeof upstashAuthConfig
>;
export type UpstashBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ExternalUpstashPlugin<T extends UpstashPluginOptions> =
	CorsairPlugin<
		'upstash',
		typeof UpstashSchema,
		typeof endpoints,
		{},
		T,
		'api_key',
		typeof upstashAuthConfig
	>;
type InternalUpstashPlugin = ExternalUpstashPlugin<UpstashPluginOptions>;

export function upstash<const T extends UpstashPluginOptions>(
	incomingOptions: UpstashPluginOptions & T = {} as UpstashPluginOptions & T,
): ExternalUpstashPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? 'api_key',
	};
	return {
		id: 'upstash',
		options,
		authConfig: upstashAuthConfig,
		schema: UpstashSchema,
		endpoints,
		endpointMeta: metadata satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas:
			upstashEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof endpoints
			>,
		webhooks: {},
		pluginWebhookMatcher: () => false,
		hooks: options.hooks,
		errorHandlers: errorHandlers(options.errorHandlers),
		keyBuilder: async (ctx: UpstashKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// An incomplete connection must never borrow credentials from another account.
			const [email, key] = ctx.keys
				? await Promise.all([ctx.keys.get_email(), ctx.keys.get_api_key()])
				: [options.email, options.key];
			if (!email || !key) throw new AuthMissingError('upstash', 'api_key');
			return Buffer.from(`${email}:${key}`, 'utf8').toString('base64');
		},
	} satisfies InternalUpstashPlugin;
}

export type {
	UpstashEndpointInputs,
	UpstashEndpointOutputs,
} from './endpoints/types';
export {
	UpstashEndpointInputSchemas,
	UpstashEndpointOutputSchemas,
	upstashEndpointSchemas,
} from './endpoints/types';
