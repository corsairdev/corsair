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
import {
	tomorrowioEndpointMeta,
	tomorrowioEndpointSchemas,
	tomorrowioEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TomorrowIOSchema } from './schema';
import { matches, webhookSchemas, webhooks } from './webhooks';

export const tomorrowioAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type TomorrowIOPluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: {
		alerts?: Partial<
			Record<
				keyof typeof webhooks.alerts,
				Pick<
					NonNullable<
						NonNullable<
							NonNullable<
								TomorrowIOPlugin<TomorrowIOPluginOptions>['webhookHooks']
							>['alerts']
						>['received']
					>,
					'after'
				>
			>
		>;
	};
	hooks?: TomorrowIOPlugin<TomorrowIOPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof tomorrowioEndpoints>;
};

export type TomorrowIOContext = CorsairPluginContext<
	typeof TomorrowIOSchema,
	TomorrowIOPluginOptions,
	undefined,
	typeof tomorrowioAuthConfig
>;
export type TomorrowIOBoundEndpoints = BindEndpoints<
	typeof tomorrowioEndpoints
>;

export type TomorrowIOPlugin<T extends TomorrowIOPluginOptions> = CorsairPlugin<
	'tomorrowio',
	typeof TomorrowIOSchema,
	typeof tomorrowioEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof tomorrowioAuthConfig
>;

export { tomorrowioEndpointSchemas };

export function tomorrowio<const T extends TomorrowIOPluginOptions>(
	incoming: TomorrowIOPluginOptions & T = {} as TomorrowIOPluginOptions & T,
): TomorrowIOPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'tomorrowio',
		authConfig: tomorrowioAuthConfig,
		schema: TomorrowIOSchema,
		options,
		hooks: options.hooks,
		endpoints: tomorrowioEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: {
			alerts: {
				received: { after: options.webhookHooks?.alerts?.received?.after },
			},
		},
		endpointMeta: tomorrowioEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof tomorrowioEndpoints
		>,
		endpointSchemas: tomorrowioEndpointSchemas,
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
				TomorrowIOPluginOptions,
				typeof tomorrowioAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
				if (
					!saved &&
					((await ctx.keys?.get_webhook_id?.()) ||
						(await ctx.keys?.get_webhook_secret?.()))
				)
					throw new AuthMissingError('tomorrowio', 'api_key');
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot distinguish an unnamed selection from default scope.
			const key =
				saved ||
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key?.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('tomorrowio', 'api_key');
			return key;
		},
	};
}

export {
	tomorrowioEndpointInputSchemas,
	tomorrowioEndpointOutputSchemas,
} from './endpoints/types';
