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
import { SaleorSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const saleorAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type SaleorPluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	key?: string;
	hooks?: SaleorPlugin<SaleorPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SaleorContext = CorsairPluginContext<
	typeof SaleorSchema,
	SaleorPluginOptions,
	undefined,
	typeof saleorAuthConfig
>;
export type SaleorBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SaleorPlugin<T extends SaleorPluginOptions> = CorsairPlugin<
	'saleor',
	typeof SaleorSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof saleorAuthConfig
>;

export { endpointSchemas as saleorEndpointSchemas };
export {
	saleorEndpointInputSchemas,
	saleorEndpointOutputSchemas,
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

export function saleor<const T extends SaleorPluginOptions>(
	incoming: SaleorPluginOptions & T = {} as SaleorPluginOptions & T,
): SaleorPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'saleor',
		authConfig: saleorAuthConfig,
		schema: SaleorSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as SaleorPlugin<T>['webhookHooks'],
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
			ctx: KeyBuilderContext<SaleorPluginOptions, typeof saleorAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('saleor', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const stored = {
				baseUrl: await storedValue(() => ctx.keys?.get_base_url?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
			};
			// A key belongs to one server, so options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { baseUrl, key } = inline ? options : stored;
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('saleor', 'base_url');
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('saleor', 'api_key');
			return JSON.stringify({ baseUrl, key });
		},
	};
}
