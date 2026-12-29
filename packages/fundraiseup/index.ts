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
import { FundraiseUpSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const fundraiseupAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type FundraiseUpPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	webhookSecret?: string;
	hooks?: FundraiseUpPlugin<FundraiseUpPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type FundraiseUpContext = CorsairPluginContext<
	typeof FundraiseUpSchema,
	FundraiseUpPluginOptions,
	undefined,
	typeof fundraiseupAuthConfig
>;
export type FundraiseUpBoundEndpoints = BindEndpoints<typeof endpoints>;
export type FundraiseUpPlugin<T extends FundraiseUpPluginOptions> =
	CorsairPlugin<
		'fundraiseup',
		typeof FundraiseUpSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof fundraiseupAuthConfig
	>;

export { endpointSchemas as fundraiseupEndpointSchemas };
export {
	fundraiseupEndpointInputSchemas,
	fundraiseupEndpointOutputSchemas,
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

export function fundraiseup<const T extends FundraiseUpPluginOptions>(
	incoming: FundraiseUpPluginOptions & T = {} as FundraiseUpPluginOptions & T,
): FundraiseUpPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'fundraiseup',
		authConfig: fundraiseupAuthConfig,
		schema: FundraiseUpSchema,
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
				FundraiseUpPluginOptions,
				typeof fundraiseupAuthConfig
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
					throw new AuthMissingError('fundraiseup', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('fundraiseup', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
