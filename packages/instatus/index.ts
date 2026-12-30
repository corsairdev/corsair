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
	instatusEndpointMeta,
	instatusEndpointSchemas,
	instatusEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { InstatusSchema } from './schema';
import {
	matchTenant,
	matchWebhook,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const instatusAuthConfig = {
	api_key: { account: ['hook_secret', 'page_id'] as const },
} as const satisfies PluginAuthConfig;

export type InstatusPluginOptions = {
	authType?: 'api_key';
	key?: string;
	// Before hooks run before signature verification, so expose only authenticated results.
	webhookHooks?: {
		pages?: {
			changed?: Pick<
				NonNullable<
					NonNullable<
						NonNullable<InstatusPlugin<{}>['webhookHooks']>['pages']
					>['changed']
				>,
				'after'
			>;
		};
	};
	hooks?: InstatusPlugin<InstatusPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof instatusEndpoints>;
};

export type InstatusContext = CorsairPluginContext<
	typeof InstatusSchema,
	InstatusPluginOptions,
	undefined,
	typeof instatusAuthConfig
>;
export type InstatusBoundEndpoints = BindEndpoints<typeof instatusEndpoints>;

export type InstatusPlugin<T extends InstatusPluginOptions> = CorsairPlugin<
	'instatus',
	typeof InstatusSchema,
	typeof instatusEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof instatusAuthConfig
>;

export { instatusEndpointSchemas };

export function instatus<const T extends InstatusPluginOptions>(
	incoming: InstatusPluginOptions & T = {} as InstatusPluginOptions & T,
): InstatusPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'instatus',
		authConfig: instatusAuthConfig,
		schema: InstatusSchema,
		options,
		hooks: options.hooks,
		webhookHooks: {
			pages: {
				changed: { after: options.webhookHooks?.pages?.changed?.after },
			},
		},
		endpoints: instatusEndpoints,
		webhooks,
		webhookSchemas,
		pluginTenantWebhookMatcher: matchTenant,
		endpointMeta: instatusEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof instatusEndpoints
		>,
		endpointSchemas: instatusEndpointSchemas,
		pluginWebhookMatcher: matchWebhook,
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
			ctx: KeyBuilderContext<InstatusPluginOptions, typeof instatusAuthConfig>,
			source,
		) => {
			const local =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			const secret = await storedValue(() => ctx.keys?.get_hook_secret?.());
			const page = await storedValue(() => ctx.keys?.get_page_id?.());
			if (source !== 'endpoint') return secret && page ? secret : '';
			if (!saved && (secret || page))
				throw new AuthMissingError('instatus', 'api_key');
			const key = saved || (local ? options.key : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('instatus', 'api_key');
			return key;
		},
	};
}

export {
	instatusEndpointInputSchemas,
	instatusEndpointOutputSchemas,
} from './endpoints/types';
