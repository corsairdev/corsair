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
	joggaiEndpointMeta,
	joggaiEndpointSchemas,
	joggaiEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { JoggAISchema } from './schema';
import { matches, webhookContract, webhookSchemas, webhooks } from './webhooks';

export const joggaiAuthConfig = {
	api_key: { account: ['webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

type EventHooks = NonNullable<
	NonNullable<JoggAIPlugin<{}>['webhookHooks']>['video']
>;
export type JoggAIPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	webhookHooks?: {
		video?: {
			[K in keyof EventHooks]: Pick<NonNullable<EventHooks[K]>, 'after'>;
		};
	};
	hooks?: JoggAIPlugin<JoggAIPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof joggaiEndpoints>;
};

export type JoggAIContext = CorsairPluginContext<
	typeof JoggAISchema,
	JoggAIPluginOptions,
	undefined,
	typeof joggaiAuthConfig
>;
export type JoggAIBoundEndpoints = BindEndpoints<typeof joggaiEndpoints>;

export type JoggAIPlugin<T extends JoggAIPluginOptions> = CorsairPlugin<
	'joggai',
	typeof JoggAISchema,
	typeof joggaiEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof joggaiAuthConfig
>;

export { joggaiEndpointSchemas };

export function joggai<const T extends JoggAIPluginOptions>(
	incoming: JoggAIPluginOptions & T = {} as JoggAIPluginOptions & T,
): JoggAIPlugin<T> {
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
		id: 'joggai',
		authConfig: joggaiAuthConfig,
		schema: JoggAISchema,
		options,
		hooks: options.hooks,
		endpoints: joggaiEndpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: {
			video: {
				completed: { after: options.webhookHooks?.video?.completed?.after },
				failed: { after: options.webhookHooks?.video?.failed?.after },
			},
		},
		endpointMeta: joggaiEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof joggaiEndpoints
		>,
		endpointSchemas: joggaiEndpointSchemas,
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
			ctx: KeyBuilderContext<JoggAIPluginOptions, typeof joggaiAuthConfig>,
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
				throw new AuthMissingError('joggai', 'api_key');
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key || !key.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('joggai', 'api_key');
			return key;
		},
	};
}
export {
	joggaiEndpointInputSchemas,
	joggaiEndpointOutputSchemas,
} from './endpoints/types';
