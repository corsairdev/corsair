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
	screenshotbaseEndpointMeta,
	screenshotbaseEndpointSchemas,
	screenshotbaseEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ScreenshotbaseSchema } from './schema';
import { matches, webhookContract, webhookSchemas, webhooks } from './webhooks';

export const screenshotbaseAuthConfig = {
	api_key: { account: ['webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

type EventHooks = NonNullable<
	NonNullable<ScreenshotbasePlugin<{}>['webhookHooks']>['screenshot']
>;
export type ScreenshotbasePluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	webhookHooks?: {
		screenshot?: {
			[K in keyof EventHooks]: Pick<NonNullable<EventHooks[K]>, 'after'>;
		};
	};
	hooks?: ScreenshotbasePlugin<ScreenshotbasePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof screenshotbaseEndpoints>;
};

export type ScreenshotbaseContext = CorsairPluginContext<
	typeof ScreenshotbaseSchema,
	ScreenshotbasePluginOptions,
	undefined,
	typeof screenshotbaseAuthConfig
>;
export type ScreenshotbaseBoundEndpoints = BindEndpoints<
	typeof screenshotbaseEndpoints
>;

export type ScreenshotbasePlugin<T extends ScreenshotbasePluginOptions> =
	CorsairPlugin<
		'screenshotbase',
		typeof ScreenshotbaseSchema,
		typeof screenshotbaseEndpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof screenshotbaseAuthConfig
	>;

export { screenshotbaseEndpointSchemas };

export function screenshotbase<const T extends ScreenshotbasePluginOptions>(
	incoming: ScreenshotbasePluginOptions &
		T = {} as ScreenshotbasePluginOptions & T,
): ScreenshotbasePlugin<T> {
	const options = {
		...incoming,
		authType: 'api_key' as const,
		permissions: {
			...incoming.permissions,
			mode: incoming.permissions?.mode ?? 'cautious',
		},
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'screenshotbase',
		authConfig: screenshotbaseAuthConfig,
		schema: ScreenshotbaseSchema,
		options,
		hooks: options.hooks,
		endpoints: screenshotbaseEndpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: {
			screenshot: {
				completed: {
					after: options.webhookHooks?.screenshot?.completed?.after,
				},
				failed: { after: options.webhookHooks?.screenshot?.failed?.after },
			},
		},
		endpointMeta:
			screenshotbaseEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof screenshotbaseEndpoints
			>,
		endpointSchemas: screenshotbaseEndpointSchemas,
		pluginWebhookMatcher: matches,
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
				ScreenshotbasePluginOptions,
				typeof screenshotbaseAuthConfig
			>,
			source,
		) => {
			if (source === 'webhook')
				return (
					(await storedValue(() => ctx.keys?.get_webhook_secret?.())) ?? ''
				);
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			// A partially configured account must never inherit the factory API key.
			if (!saved && (await storedValue(() => ctx.keys?.get_webhook_secret?.())))
				throw new AuthMissingError('screenshotbase', 'api_key');
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key || !key.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('screenshotbase', 'api_key');
			return key;
		},
	};
}
export {
	screenshotbaseEndpointInputSchemas,
	screenshotbaseEndpointOutputSchemas,
} from './endpoints/types';
