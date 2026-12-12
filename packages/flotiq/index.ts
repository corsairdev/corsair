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
	flotiqEndpointMeta,
	flotiqEndpointSchemas,
	flotiqEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { FlotiqSchema } from './schema';
import {
	flotiqWebhookSchemas,
	flotiqWebhooks,
	matchFlotiqTenant,
	matchFlotiqWebhook,
} from './webhooks';

export const flotiqAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

type FlotiqWebhookObjects = NonNullable<
	NonNullable<FlotiqPlugin<{}>['webhookHooks']>['objects']
>;
type VerifiedWebhookObjects = {
	[Event in keyof FlotiqWebhookObjects]: Pick<
		NonNullable<FlotiqWebhookObjects[Event]>,
		'after'
	>;
};

export type FlotiqPluginOptions = {
	authType?: 'api_key';
	/** A Flotiq API key. */
	key?: string;
	/** ID of the default tenant webhook configured in Flotiq. */
	webhookId?: string;
	/** Default tenant secret set as the AUTH webhook header. */
	webhookSecret?: string;
	hooks?: FlotiqPlugin<FlotiqPluginOptions>['hooks'];
	webhookHooks?: { objects?: VerifiedWebhookObjects };
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof flotiqEndpoints>;
};

export type FlotiqContext = CorsairPluginContext<
	typeof FlotiqSchema,
	FlotiqPluginOptions,
	undefined,
	typeof flotiqAuthConfig
>;
export type FlotiqBoundEndpoints = BindEndpoints<typeof flotiqEndpoints>;

export type FlotiqPlugin<T extends FlotiqPluginOptions> = CorsairPlugin<
	'flotiq',
	typeof FlotiqSchema,
	typeof flotiqEndpoints,
	typeof flotiqWebhooks,
	T,
	'api_key',
	typeof flotiqAuthConfig
>;

export { flotiqEndpointSchemas };

export function flotiq<const T extends FlotiqPluginOptions>(
	incoming: FlotiqPluginOptions & T = {} as FlotiqPluginOptions & T,
): FlotiqPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'flotiq',
		authConfig: flotiqAuthConfig,
		schema: FlotiqSchema,
		options,
		hooks: options.hooks,
		endpoints: flotiqEndpoints,
		webhooks: flotiqWebhooks,
		webhookSchemas: flotiqWebhookSchemas,
		webhookHooks: options.webhookHooks?.objects && {
			objects: {
				created: { after: options.webhookHooks.objects.created?.after },
				updated: { after: options.webhookHooks.objects.updated?.after },
				deleted: { after: options.webhookHooks.objects.deleted?.after },
				custom: { after: options.webhookHooks.objects.custom?.after },
			},
		},
		endpointMeta: flotiqEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof flotiqEndpoints
		>,
		endpointSchemas: flotiqEndpointSchemas,
		pluginWebhookMatcher: matchFlotiqWebhook,
		pluginTenantWebhookMatcher: matchFlotiqTenant,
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
			ctx: KeyBuilderContext<FlotiqPluginOptions, typeof flotiqAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const saved = await storedValue(() => ctx.keys?.get_webhook_secret?.());
				return (
					saved ||
					((ctx.tenantId ?? 'default') === 'default'
						? options.webhookSecret
						: undefined) ||
					''
				);
			}
			const stored = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('flotiq', 'api_key');
			return key;
		},
	};
}

export {
	flotiqEndpointInputSchemas,
	flotiqEndpointOutputSchemas,
} from './endpoints/types';
