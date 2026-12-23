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
import { storedValue } from './client';
import {
	blackforestlabsEndpointMeta,
	blackforestlabsEndpointSchemas,
	blackforestlabsEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { BlackForestLabsSchema } from './schema';

export const blackforestlabsAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type BlackForestLabsPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	hooks?: BlackForestLabsPlugin<BlackForestLabsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof blackforestlabsEndpoints>;
};

export type BlackForestLabsContext = CorsairPluginContext<
	typeof BlackForestLabsSchema,
	BlackForestLabsPluginOptions,
	undefined,
	typeof blackforestlabsAuthConfig
>;
export type BlackForestLabsBoundEndpoints = BindEndpoints<
	typeof blackforestlabsEndpoints
>;

export type BlackForestLabsPlugin<T extends BlackForestLabsPluginOptions> =
	CorsairPlugin<
		'blackforestlabs',
		typeof BlackForestLabsSchema,
		typeof blackforestlabsEndpoints,
		{},
		T,
		'api_key',
		typeof blackforestlabsAuthConfig
	>;

export { blackforestlabsEndpointSchemas };

export function blackforestlabs<const T extends BlackForestLabsPluginOptions>(
	incoming: BlackForestLabsPluginOptions &
		T = {} as BlackForestLabsPluginOptions & T,
): BlackForestLabsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'blackforestlabs',
		authConfig: blackforestlabsAuthConfig,
		schema: BlackForestLabsSchema,
		options,
		hooks: options.hooks,
		endpoints: blackforestlabsEndpoints,
		webhooks: {},
		endpointMeta:
			blackforestlabsEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof blackforestlabsEndpoints
			>,
		endpointSchemas: blackforestlabsEndpointSchemas,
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
				BlackForestLabsPluginOptions,
				typeof blackforestlabsAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('blackforestlabs', 'api_key');
			return key;
		},
	};
}
export {
	blackforestlabsEndpointInputSchemas,
	blackforestlabsEndpointOutputSchemas,
} from './endpoints/types';
