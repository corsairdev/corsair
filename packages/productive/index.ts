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
import { ProductiveSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const productiveAuthConfig = {
	api_key: { account: ['organization_id'] as const },
} as const satisfies PluginAuthConfig;

export type ProductivePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	organizationId?: string;
	webhookSecret?: string;
	hooks?: ProductivePlugin<ProductivePluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ProductiveContext = CorsairPluginContext<
	typeof ProductiveSchema,
	ProductivePluginOptions,
	undefined,
	typeof productiveAuthConfig
>;
export type ProductiveBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ProductivePlugin<T extends ProductivePluginOptions> = CorsairPlugin<
	'productive',
	typeof ProductiveSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof productiveAuthConfig
>;

export { endpointSchemas as productiveEndpointSchemas };
export {
	productiveEndpointInputSchemas,
	productiveEndpointOutputSchemas,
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

export function productive<const T extends ProductivePluginOptions>(
	incoming: ProductivePluginOptions & T = {} as ProductivePluginOptions & T,
): ProductivePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'productive',
		authConfig: productiveAuthConfig,
		schema: ProductiveSchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectHooks(options.webhookHooks),
		endpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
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
				ProductivePluginOptions,
				typeof productiveAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('productive', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('productive', 'api_key');
			const organizationId =
				(await storedValue(() => ctx.keys?.get_organization_id?.())) ??
				(fallback ? options.organizationId : undefined);
			if (!organizationId || /[^!-~]/.test(organizationId))
				throw new AuthMissingError('productive', 'organization_id');
			return JSON.stringify({ key, organizationId });
		},
	};
}
