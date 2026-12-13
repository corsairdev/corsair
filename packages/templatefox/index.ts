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
	templatefoxEndpointMeta,
	templatefoxEndpointSchemas,
	templatefoxEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TemplateFoxSchema } from './schema';

export const templatefoxAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type TemplateFoxPluginOptions = {
	authType?: 'api_key';
	/** TemplateFox API key for the default tenant. */
	key?: string;
	hooks?: TemplateFoxPlugin<TemplateFoxPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof templatefoxEndpoints>;
};

export type TemplateFoxContext = CorsairPluginContext<
	typeof TemplateFoxSchema,
	TemplateFoxPluginOptions,
	undefined,
	typeof templatefoxAuthConfig
>;
export type TemplateFoxBoundEndpoints = BindEndpoints<
	typeof templatefoxEndpoints
>;

export type TemplateFoxPlugin<T extends TemplateFoxPluginOptions> =
	CorsairPlugin<
		'templatefox',
		typeof TemplateFoxSchema,
		typeof templatefoxEndpoints,
		{},
		T,
		'api_key',
		typeof templatefoxAuthConfig
	>;

export { templatefoxEndpointSchemas };

export function templatefox<const T extends TemplateFoxPluginOptions>(
	incoming: TemplateFoxPluginOptions & T = {} as TemplateFoxPluginOptions & T,
): TemplateFoxPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'templatefox',
		authConfig: templatefoxAuthConfig,
		schema: TemplateFoxSchema,
		options,
		hooks: options.hooks,
		endpoints: templatefoxEndpoints,
		webhooks: {},
		endpointMeta: templatefoxEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof templatefoxEndpoints
		>,
		endpointSchemas: templatefoxEndpointSchemas,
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
				TemplateFoxPluginOptions,
				typeof templatefoxAuthConfig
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
				throw new AuthMissingError('templatefox', 'api_key');
			return key;
		},
	};
}

export {
	templatefoxEndpointInputSchemas,
	templatefoxEndpointOutputSchemas,
} from './endpoints/types';
