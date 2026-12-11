import type {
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
import { storedApiKey } from './client';
import { apiFlashEndpoints } from './endpoints';
import { apiFlashEndpointSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ApiFlashSchema } from './schema';

const defaultAuthType = 'api_key' as const;
export const apiFlashAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

const endpointMeta = {
	'screenshots.capture': {
		riskLevel: 'destructive',
		description:
			'Capture a website screenshot. ApiFlash can reuse a cached screenshot without spending quota. A fresh request loads the target URL with the supplied scripts, headers and cookies, publishes a cache object, and spends one screenshot from the billing quota. Set response_type to json to get cache references for screenshots.download. Captures are attempted once.',
	},
	'screenshots.download': {
		riskLevel: 'read',
		description:
			'Download a cached screenshot or extracted HTML or text using the cache URL returned by capture.',
	},
	'quota.get': {
		riskLevel: 'read',
		description:
			'Read the account’s screenshot limit, remaining captures and reset time for the current billing period.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof apiFlashEndpoints>;

export type ApiFlashPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalApiFlashPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof apiFlashEndpoints>;
};

export type ApiFlashContext = CorsairPluginContext<
	typeof ApiFlashSchema,
	ApiFlashPluginOptions,
	undefined,
	typeof apiFlashAuthConfig
>;
export type ApiFlashKeyBuilderContext = KeyBuilderContext<
	ApiFlashPluginOptions,
	typeof apiFlashAuthConfig
>;
export type InternalApiFlashPlugin = CorsairPlugin<
	'apiflash',
	typeof ApiFlashSchema,
	typeof apiFlashEndpoints,
	{},
	ApiFlashPluginOptions,
	typeof defaultAuthType,
	typeof apiFlashAuthConfig
>;

export function apiflash(
	options: ApiFlashPluginOptions = {},
): InternalApiFlashPlugin {
	const { DEFAULT: overrideDefault, ...overrides } =
		options.errorHandlers ?? {};
	const { DEFAULT, ...handlers } = errorHandlers;
	return {
		id: 'apiflash',
		schema: ApiFlashSchema,
		options: { ...options, authType: options.authType ?? defaultAuthType },
		hooks: options.hooks,
		webhooks: {},
		authConfig: apiFlashAuthConfig,
		endpoints: apiFlashEndpoints,
		endpointMeta,
		endpointSchemas:
			apiFlashEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof apiFlashEndpoints
			>,
		errorHandlers: {
			...overrides,
			...Object.fromEntries(
				Object.entries(handlers).filter(
					([key]) => !Object.hasOwn(overrides, key),
				),
			),
			DEFAULT: overrideDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: ApiFlashKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;
			const key = await storedApiKey(() => ctx.keys?.get_api_key());
			if (!key) throw new AuthMissingError('apiflash', 'api_key');
			return key;
		},
	};
}

export { apiFlashEndpointSchemas };
export type {
	ApiFlashEndpointInputs,
	ApiFlashEndpointOutputs,
} from './endpoints/types';
