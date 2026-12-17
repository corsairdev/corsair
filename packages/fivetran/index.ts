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
	fivetranEndpointMeta,
	fivetranEndpointSchemas,
	fivetranEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { FivetranSchema } from './schema';
import {
	authenticatedHooks,
	match,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const fivetranAuthConfig = {
	api_key: { account: ['api_key_id'] as const },
} as const satisfies PluginAuthConfig;

export type FivetranPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	api_key_id?: string;
	webhookHooks?: FivetranPlugin<FivetranPluginOptions>['webhookHooks'];
	hooks?: FivetranPlugin<FivetranPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof fivetranEndpoints>;
};

export type FivetranContext = CorsairPluginContext<
	typeof FivetranSchema,
	FivetranPluginOptions,
	undefined,
	typeof fivetranAuthConfig
>;
export type FivetranBoundEndpoints = BindEndpoints<typeof fivetranEndpoints>;

export type FivetranPlugin<T extends FivetranPluginOptions> = CorsairPlugin<
	'fivetran',
	typeof FivetranSchema,
	typeof fivetranEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof fivetranAuthConfig
>;

export { fivetranEndpointSchemas };

export function fivetran<const T extends FivetranPluginOptions>(
	incoming: FivetranPluginOptions & T = {} as FivetranPluginOptions & T,
): FivetranPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'fivetran',
		authConfig: fivetranAuthConfig,
		schema: FivetranSchema,
		options,
		hooks: options.hooks,
		endpoints: fivetranEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookContract,
		endpointMeta: fivetranEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof fivetranEndpoints
		>,
		endpointSchemas: fivetranEndpointSchemas,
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
			ctx: KeyBuilderContext<FivetranPluginOptions, typeof fivetranAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await storedValue(() =>
					ctx.keys?.get_webhook_signature?.(),
				);
				if (!secret?.trim())
					throw new AuthMissingError('fivetran', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const [saved, field] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_api_key_id?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const value = field ?? (fallback ? options.api_key_id : undefined);
			const key = saved ?? (fallback ? options.key : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('fivetran', 'api_key');
			if (!value || !/^[!-~]+$/.test(value))
				throw new AuthMissingError('fivetran', 'api_key');
			return value + '\n' + key;
		},
	};
}
export {
	fivetranEndpointInputSchemas,
	fivetranEndpointOutputSchemas,
} from './endpoints/types';
