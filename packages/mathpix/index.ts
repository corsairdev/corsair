import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	mathpixEndpointMeta,
	mathpixEndpointSchemas,
	mathpixEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MathpixSchema } from './schema';
import {
	matchesMathpix,
	mathpixWebhookContract,
	mathpixWebhookSchemas,
	mathpixWebhooks,
	verifiedHooks,
} from './webhooks';

export const mathpixAuthConfig = {
	api_key: { account: ['app_id', 'region'] as const },
} as const satisfies PluginAuthConfig;
export type MathpixPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Your Mathpix app_key. */
	key?: string;
	appId?: string;
	region?: 'global' | 'eu';
	webhookSecret?: string;
	webhookHooks?: MathpixPlugin<MathpixPluginOptions>['webhookHooks'];
	hooks?: MathpixPlugin<MathpixPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mathpixEndpoints>;
};

export type MathpixContext = CorsairPluginContext<
	typeof MathpixSchema,
	MathpixPluginOptions,
	undefined,
	typeof mathpixAuthConfig
>;
export type MathpixBoundEndpoints = BindEndpoints<typeof mathpixEndpoints>;

export type MathpixPlugin<T extends MathpixPluginOptions> = CorsairPlugin<
	'mathpix',
	typeof MathpixSchema,
	typeof mathpixEndpoints,
	typeof mathpixWebhooks,
	T,
	'api_key',
	typeof mathpixAuthConfig
>;

export { mathpixEndpointSchemas };

export function mathpix<const T extends MathpixPluginOptions>(
	incoming: MathpixPluginOptions & T = {} as MathpixPluginOptions & T,
): MathpixPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mathpix',
		authConfig: mathpixAuthConfig,

		schema: MathpixSchema,
		options,
		hooks: options.hooks,
		endpoints: mathpixEndpoints,
		webhooks: mathpixWebhooks,
		webhookContract: mathpixWebhookContract,
		webhookSchemas: mathpixWebhookSchemas,
		webhookHooks: verifiedHooks(options.webhookHooks),
		endpointMeta: mathpixEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof mathpixEndpoints
		>,
		endpointSchemas: mathpixEndpointSchemas,
		pluginWebhookMatcher: matchesMathpix,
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
			ctx: KeyBuilderContext<MathpixPluginOptions, typeof mathpixAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;

			const stored = async (
				get: () => Promise<string | null | undefined> | undefined,
			) => {
				try {
					return await get();
				} catch (error) {
					if (!(error instanceof Error && /no dek found/i.test(error.message)))
						throw error;
				}
			};
			if (source === 'webhook') {
				const secret =
					(await stored(() => ctx.keys?.get_webhook_signature())) ??
					(fallback ? options.webhookSecret : undefined);
				if (!secret) throw new AuthMissingError('mathpix', 'webhook_signature');
				return secret;
			}
			const [id, key, storedRegion] = await Promise.all([
				stored(() => ctx.keys?.get_app_id()),
				stored(() => ctx.keys?.get_api_key()),
				stored(() => ctx.keys?.get_region()),
			]);
			const appId = id ?? (fallback ? options.appId : undefined),
				appKey = key ?? (fallback ? options.key : undefined);
			if (!appId || /[^!-~]/.test(appId))
				throw new AuthMissingError('mathpix', 'app_id');
			if (!appKey || /[^!-~]/.test(appKey))
				throw new AuthMissingError('mathpix', 'api_key');
			const region =
				storedRegion?.trim().toLowerCase() || options.region || 'global';
			if (region !== 'global' && region !== 'eu')
				throw new Error('Invalid Mathpix region. Use global or eu.');
			return JSON.stringify({ appId, appKey, region });
		},
	};
}
export {
	mathpixEndpointInputSchemas,
	mathpixEndpointOutputSchemas,
} from './endpoints/types';
