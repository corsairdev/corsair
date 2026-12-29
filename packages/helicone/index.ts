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
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';

import { errorHandlers } from './error-handlers';
import { HeliconeSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const heliconeAuthConfig = {
	api_key: { account: ['region'] },
} as const satisfies PluginAuthConfig;

export type HeliconePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Helicone API key. A stored account key takes precedence. */
	key?: string;
	webhookSecret?: string;
	webhookHooks?: HeliconePlugin<HeliconePluginOptions>['webhookHooks'];
	region?: string;
	hooks?: HeliconePlugin<HeliconePluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type HeliconeContext = CorsairPluginContext<
	typeof HeliconeSchema,
	HeliconePluginOptions,
	undefined,
	typeof heliconeAuthConfig
>;
export type HeliconeBoundEndpoints = BindEndpoints<typeof endpoints>;
export type HeliconePlugin<T extends HeliconePluginOptions> = CorsairPlugin<
	'helicone',
	typeof HeliconeSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof heliconeAuthConfig
>;

export { endpointSchemas as heliconeEndpointSchemas };
export {
	heliconeEndpointInputSchemas,
	heliconeEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function helicone<const T extends HeliconePluginOptions>(
	incoming: HeliconePluginOptions & T = {} as HeliconePluginOptions & T,
): HeliconePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'helicone',
		authConfig: heliconeAuthConfig,
		schema: HeliconeSchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectHooks(options.webhookHooks),

		endpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		pluginWebhookMatcher: match,

		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,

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
			ctx: KeyBuilderContext<HeliconePluginOptions, typeof heliconeAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('helicone', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('helicone', 'api_key');
			const region =
				(await storedValue(() => ctx.keys?.get_region?.())) ??
				(fallback ? options.region?.trim() : undefined);
			return JSON.stringify({ key, region });
		},
	};
}
