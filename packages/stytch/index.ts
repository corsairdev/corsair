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
	stytchEndpointMeta,
	stytchEndpointSchemas,
	stytchEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { StytchSchema } from './schema';
import {
	authenticatedHooks,
	match,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const stytchAuthConfig = {
	api_key: { account: ['project_id'] as const },
} as const satisfies PluginAuthConfig;

export type StytchPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	project_id?: string;
	webhookHooks?: StytchPlugin<StytchPluginOptions>['webhookHooks'];
	hooks?: StytchPlugin<StytchPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof stytchEndpoints>;
};

export type StytchContext = CorsairPluginContext<
	typeof StytchSchema,
	StytchPluginOptions,
	undefined,
	typeof stytchAuthConfig
>;
export type StytchBoundEndpoints = BindEndpoints<typeof stytchEndpoints>;

export type StytchPlugin<T extends StytchPluginOptions> = CorsairPlugin<
	'stytch',
	typeof StytchSchema,
	typeof stytchEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof stytchAuthConfig
>;

export { stytchEndpointSchemas };

export function stytch<const T extends StytchPluginOptions>(
	incoming: StytchPluginOptions & T = {} as StytchPluginOptions & T,
): StytchPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'stytch',
		authConfig: stytchAuthConfig,
		schema: StytchSchema,
		options,
		hooks: options.hooks,
		endpoints: stytchEndpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		endpointMeta: stytchEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof stytchEndpoints
		>,
		endpointSchemas: stytchEndpointSchemas,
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
			ctx: KeyBuilderContext<StytchPluginOptions, typeof stytchAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await storedValue(() =>
					ctx.keys?.get_webhook_signature?.(),
				);
				if (!secret?.trim())
					throw new AuthMissingError('stytch', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const [saved, field] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_project_id?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const value = field ?? (fallback ? options.project_id : undefined);
			const key = saved ?? (fallback ? options.key : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('stytch', 'api_key');
			if (!value || !/^[!-~]+$/.test(value))
				throw new AuthMissingError('stytch', 'api_key');
			return value + '\n' + key;
		},
	};
}
export {
	stytchEndpointInputSchemas,
	stytchEndpointOutputSchemas,
} from './endpoints/types';
