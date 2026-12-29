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
import { canUseDefaults, storedValue } from './client';
import {
	matterportEndpointMeta,
	matterportEndpointSchemas,
	matterportEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MatterportSchema } from './schema';
import {
	matchMatterportTenant,
	matchMatterportWebhook,
	matterportWebhookSchemas,
	matterportWebhooks,
} from './webhooks';

export const matterportAuthConfig = {
	api_key: {
		account: [
			'api_secret',
			'webhook_id',
			'callback_user',
			'callback_secret',
		] as const,
	},
} as const satisfies PluginAuthConfig;

type MatterportHooks = NonNullable<
	MatterportPlugin<MatterportPluginOptions>['webhookHooks']
>;
type MatterportAfterHooks = {
	[Group in keyof MatterportHooks]?: {
		[Event in keyof NonNullable<MatterportHooks[Group]>]?: Pick<
			NonNullable<NonNullable<MatterportHooks[Group]>[Event]>,
			Extract<
				'after',
				keyof NonNullable<NonNullable<MatterportHooks[Group]>[Event]>
			>
		>;
	};
};

export type MatterportPluginOptions = {
	authType?: 'api_key';
	/** An Matterport administrator API key. */
	key?: string;
	/** Matterport Token Secret for the default tenant. */
	apiSecret?: string;
	callbackUser?: string;
	callbackSecret?: string;
	webhookId?: string;
	webhookHooks?: MatterportAfterHooks;
	hooks?: MatterportPlugin<MatterportPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof matterportEndpoints>;
};

export type MatterportContext = CorsairPluginContext<
	typeof MatterportSchema,
	MatterportPluginOptions,
	undefined,
	typeof matterportAuthConfig
>;
export type MatterportBoundEndpoints = BindEndpoints<
	typeof matterportEndpoints
>;

export type MatterportPlugin<T extends MatterportPluginOptions> = CorsairPlugin<
	'matterport',
	typeof MatterportSchema,
	typeof matterportEndpoints,
	typeof matterportWebhooks,
	T,
	'api_key',
	typeof matterportAuthConfig
>;

export { matterportEndpointSchemas };

export function matterport<const T extends MatterportPluginOptions>(
	incoming: MatterportPluginOptions & T = {} as MatterportPluginOptions & T,
): MatterportPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'matterport',
		authConfig: matterportAuthConfig,
		schema: MatterportSchema,
		options,
		hooks: options.hooks,
		endpoints: matterportEndpoints,
		webhooks: matterportWebhooks,
		webhookSchemas: matterportWebhookSchemas,
		webhookHooks: options.webhookHooks,
		pluginTenantWebhookMatcher: matchMatterportTenant,
		endpointMeta: matterportEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof matterportEndpoints
		>,
		endpointSchemas: matterportEndpointSchemas,
		pluginWebhookMatcher: matchMatterportWebhook,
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
				MatterportPluginOptions,
				typeof matterportAuthConfig
			>,
			source,
		) => {
			if (source === 'webhook') {
				let user = await storedValue(() => ctx.keys?.get_callback_user?.());
				let secret = await storedValue(() => ctx.keys?.get_callback_secret?.());
				if (!user && !secret && canUseDefaults(ctx)) {
					user = options.callbackUser;
					secret = options.callbackSecret;
				}
				return user && secret && !user.includes(':')
					? Buffer.from(`${user}:${secret}`).toString('base64')
					: '';
			}
			let key = await storedValue(() => ctx.keys?.get_api_key?.());
			let secret = await storedValue(() => ctx.keys?.get_api_secret?.());
			if (!key && !secret && canUseDefaults(ctx)) {
				key = options.key;
				secret = options.apiSecret;
			}
			if (!key || !secret || /[^!-~]|:/.test(key) || /[^!-~]/.test(secret))
				throw new AuthMissingError('matterport', 'api_key');
			return key + '\n' + secret;
		},
	};
}

export {
	matterportEndpointInputSchemas,
	matterportEndpointOutputSchemas,
} from './endpoints/types';
