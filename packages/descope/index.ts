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
	descopeEndpointMeta,
	descopeEndpointSchemas,
	descopeEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { DescopeSchema } from './schema';
import {
	authenticatedHooks,
	match,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const descopeAuthConfig = {
	api_key: { account: ['project_id'] as const },
} as const satisfies PluginAuthConfig;

export type DescopePluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	project_id?: string;
	webhookHooks?: DescopePlugin<DescopePluginOptions>['webhookHooks'];
	hooks?: DescopePlugin<DescopePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof descopeEndpoints>;
};

export type DescopeContext = CorsairPluginContext<
	typeof DescopeSchema,
	DescopePluginOptions,
	undefined,
	typeof descopeAuthConfig
>;
export type DescopeBoundEndpoints = BindEndpoints<typeof descopeEndpoints>;

export type DescopePlugin<T extends DescopePluginOptions> = CorsairPlugin<
	'descope',
	typeof DescopeSchema,
	typeof descopeEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof descopeAuthConfig
>;

export { descopeEndpointSchemas };

export function descope<const T extends DescopePluginOptions>(
	incoming: DescopePluginOptions & T = {} as DescopePluginOptions & T,
): DescopePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'descope',
		authConfig: descopeAuthConfig,
		schema: DescopeSchema,
		options,
		hooks: options.hooks,
		endpoints: descopeEndpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		endpointMeta: descopeEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof descopeEndpoints
		>,
		endpointSchemas: descopeEndpointSchemas,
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
			ctx: KeyBuilderContext<DescopePluginOptions, typeof descopeAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await storedValue(() =>
					ctx.keys?.get_webhook_signature?.(),
				);
				if (!secret?.trim())
					throw new AuthMissingError('descope', 'webhook_signature');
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
				throw new AuthMissingError('descope', 'api_key');
			if (!value || !/^[!-~]+$/.test(value))
				throw new AuthMissingError('descope', 'api_key');
			return value + '\n' + key;
		},
	};
}
export {
	descopeEndpointInputSchemas,
	descopeEndpointOutputSchemas,
} from './endpoints/types';
