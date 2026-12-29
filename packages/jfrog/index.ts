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
import {
	authenticatedHooks,
	match,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const jfrogAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type JFrogPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	base_url?: string;
	webhookHooks?: JFrogPlugin<JFrogPluginOptions>['webhookHooks'];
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
	typeof webhooks,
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
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		endpointMeta: jfrogEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof jfrogEndpoints
		>,
		endpointSchemas: jfrogEndpointSchemas,
		pluginWebhookMatcher: match,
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
			if (source === 'webhook') {
				const secret = await storedValue(() =>
					ctx.keys?.get_webhook_signature?.(),
				);
				if (!secret?.trim())
					throw new AuthMissingError('jfrog', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const [saved, field] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_base_url?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const value = field ?? (fallback ? options.base_url : undefined);
			const key = saved ?? (fallback ? options.key : undefined);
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
