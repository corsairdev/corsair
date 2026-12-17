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
	jfrogEndpointMeta,
	jfrogEndpointSchemas,
	jfrogEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { JFrogSchema } from './schema';

export const jfrogAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type JFrogPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	base_url?: string;
	hooks?: JFrogPlugin<JFrogPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof jfrogEndpoints>;
};

export type JFrogContext = CorsairPluginContext<
	typeof JFrogSchema,
	JFrogPluginOptions,
	undefined,
	typeof jfrogAuthConfig
>;
export type JFrogBoundEndpoints = BindEndpoints<typeof jfrogEndpoints>;

export type JFrogPlugin<T extends JFrogPluginOptions> = CorsairPlugin<
	'jfrog',
	typeof JFrogSchema,
	typeof jfrogEndpoints,
	{},
	T,
	'api_key',
	typeof jfrogAuthConfig
>;

export { jfrogEndpointSchemas };

export function jfrog<const T extends JFrogPluginOptions>(
	incoming: JFrogPluginOptions & T = {} as JFrogPluginOptions & T,
): JFrogPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'jfrog',
		authConfig: jfrogAuthConfig,
		schema: JFrogSchema,
		options,
		hooks: options.hooks,
		endpoints: jfrogEndpoints,
		webhooks: {},
		endpointMeta: jfrogEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof jfrogEndpoints
		>,
		endpointSchemas: jfrogEndpointSchemas,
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
			ctx: KeyBuilderContext<JFrogPluginOptions, typeof jfrogAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const [saved, field] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_base_url?.()),
			]);
			const fallback =
				!saved &&
				!field &&
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const value = fallback ? options.base_url : field;
			const key = fallback ? options.key : saved;
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('jfrog', 'api_key');
			if (!value || !/^[!-~]+$/.test(value))
				throw new AuthMissingError('jfrog', 'api_key');
			return value + '\n' + key;
		},
	};
}
export {
	jfrogEndpointInputSchemas,
	jfrogEndpointOutputSchemas,
} from './endpoints/types';
