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
	synthesiaEndpointMeta,
	synthesiaEndpointSchemas,
	synthesiaEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SynthesiaSchema } from './schema';
import { matches, webhookContract, webhookSchemas, webhooks } from './webhooks';

export const synthesiaAuthConfig = {
	api_key: { account: ['webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

type EventHooks = NonNullable<
	NonNullable<SynthesiaPlugin<{}>['webhookHooks']>['video']
>;
export type SynthesiaPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	webhookHooks?: {
		video?: {
			[K in keyof EventHooks]: Pick<NonNullable<EventHooks[K]>, 'after'>;
		};
	};
	hooks?: SynthesiaPlugin<SynthesiaPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof synthesiaEndpoints>;
};

export type SynthesiaContext = CorsairPluginContext<
	typeof SynthesiaSchema,
	SynthesiaPluginOptions,
	undefined,
	typeof synthesiaAuthConfig
>;
export type SynthesiaBoundEndpoints = BindEndpoints<typeof synthesiaEndpoints>;

export type SynthesiaPlugin<T extends SynthesiaPluginOptions> = CorsairPlugin<
	'synthesia',
	typeof SynthesiaSchema,
	typeof synthesiaEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof synthesiaAuthConfig
>;

export { synthesiaEndpointSchemas };

export function synthesia<const T extends SynthesiaPluginOptions>(
	incoming: SynthesiaPluginOptions & T = {} as SynthesiaPluginOptions & T,
): SynthesiaPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'synthesia',
		authConfig: synthesiaAuthConfig,
		schema: SynthesiaSchema,
		options,
		hooks: options.hooks,
		endpoints: synthesiaEndpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: {
			video: {
				completed: { after: options.webhookHooks?.video?.completed?.after },
				failed: { after: options.webhookHooks?.video?.failed?.after },
			},
		},
		endpointMeta: synthesiaEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof synthesiaEndpoints
		>,
		endpointSchemas: synthesiaEndpointSchemas,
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
				SynthesiaPluginOptions,
				typeof synthesiaAuthConfig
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
				throw new AuthMissingError('synthesia', 'api_key');
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('synthesia', 'api_key');
			return key;
		},
	};
}
export {
	synthesiaEndpointInputSchemas,
	synthesiaEndpointOutputSchemas,
} from './endpoints/types';
