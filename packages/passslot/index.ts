import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { PassslotContext } from './context';
import {
	passslotEndpointMeta,
	passslotEndpointSchemas,
	passslotEndpointsNested,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { PassslotSchema } from './schema';
import {
	isPassslotWebhook,
	passslotWebhookSchemas,
	passslotWebhooks,
} from './webhooks';

export type { PassslotContext };
export { passslotEndpointSchemas };

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const passslotAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type PassslotPluginOptions = {
	authType?: PickAuth<'api_key'>;
	webhookHooks?: InternalPassslotPlugin['webhookHooks'];
	hooks?: InternalPassslotPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof passslotEndpointsNested>;
};

export type PassslotKeyBuilderContext =
	KeyBuilderContext<PassslotPluginOptions>;

export type BasePassslotPlugin<T extends PassslotPluginOptions> = CorsairPlugin<
	'passslot',
	typeof PassslotSchema,
	typeof passslotEndpointsNested,
	typeof passslotWebhooks,
	T,
	typeof defaultAuthType
>;

export type InternalPassslotPlugin = BasePassslotPlugin<PassslotPluginOptions>;
export type ExternalPassslotPlugin<T extends PassslotPluginOptions> =
	BasePassslotPlugin<T>;

export function passslot<const T extends PassslotPluginOptions>(
	incomingOptions: PassslotPluginOptions & T = {} as PassslotPluginOptions & T,
): ExternalPassslotPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'passslot',
		authConfig: passslotAuthConfig,
		schema: PassslotSchema,
		options,
		hooks: options.hooks,
		endpoints: passslotEndpointsNested,
		webhooks: passslotWebhooks,
		webhookHooks: options.webhookHooks,
		webhookSchemas: passslotWebhookSchemas,
		pluginWebhookMatcher: isPassslotWebhook,
		endpointMeta: passslotEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof passslotEndpointsNested
		>,
		endpointSchemas:
			passslotEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof passslotEndpointsNested
			>,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: PassslotKeyBuilderContext, source) => {
			if (source === 'webhook')
				return (await ctx.keys.get_webhook_signature()) ?? '';
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('passslot', 'api_key');
				return key;
			}
			if (source === 'endpoint')
				throw new AuthMissingError('passslot', 'api_key');
			return '';
		},
	} satisfies InternalPassslotPlugin;
}
