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
import { PushPressSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const pushpressAuthConfig = {
	api_key: { account: ['company_id'] as const },
} as const satisfies PluginAuthConfig;

export type PushPressPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	companyId?: string;
	hooks?: PushPressPlugin<PushPressPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PushPressContext = CorsairPluginContext<
	typeof PushPressSchema,
	PushPressPluginOptions,
	undefined,
	typeof pushpressAuthConfig
>;
export type PushPressBoundEndpoints = BindEndpoints<typeof endpoints>;
export type PushPressPlugin<T extends PushPressPluginOptions> = CorsairPlugin<
	'pushpress',
	typeof PushPressSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof pushpressAuthConfig
>;

export { endpointSchemas as pushpressEndpointSchemas };
export {
	pushpressEndpointInputSchemas,
	pushpressEndpointOutputSchemas,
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

export function pushpress<const T extends PushPressPluginOptions>(
	incoming: PushPressPluginOptions & T = {} as PushPressPluginOptions & T,
): PushPressPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'pushpress',
		authConfig: pushpressAuthConfig,
		schema: PushPressSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as PushPressPlugin<T>['webhookHooks'],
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
				PushPressPluginOptions,
				typeof pushpressAuthConfig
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
					throw new AuthMissingError('pushpress', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('pushpress', 'api_key');
			const companyId =
				(await storedValue(() => ctx.keys?.get_company_id?.())) ??
				(fallback ? options.companyId : undefined);
			if (companyId && /[^!-~]/.test(companyId))
				throw new AuthMissingError('pushpress', 'company_id');
			return JSON.stringify({ key, companyId });
		},
	};
}
