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
import { PropertyRadarSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const propertyradarAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type PropertyRadarPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: PropertyRadarPlugin<PropertyRadarPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PropertyRadarContext = CorsairPluginContext<
	typeof PropertyRadarSchema,
	PropertyRadarPluginOptions,
	undefined,
	typeof propertyradarAuthConfig
>;
export type PropertyRadarBoundEndpoints = BindEndpoints<typeof endpoints>;
export type PropertyRadarPlugin<T extends PropertyRadarPluginOptions> =
	CorsairPlugin<
		'propertyradar',
		typeof PropertyRadarSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof propertyradarAuthConfig
	>;

export { endpointSchemas as propertyradarEndpointSchemas };
export {
	propertyradarEndpointInputSchemas,
	propertyradarEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function propertyradar<const T extends PropertyRadarPluginOptions>(
	incoming: PropertyRadarPluginOptions & T = {} as PropertyRadarPluginOptions &
		T,
): PropertyRadarPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'propertyradar',
		authConfig: propertyradarAuthConfig,
		schema: PropertyRadarSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as PropertyRadarPlugin<T>['webhookHooks'],
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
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
			ctx: KeyBuilderContext<
				PropertyRadarPluginOptions,
				typeof propertyradarAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('propertyradar', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('propertyradar', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
