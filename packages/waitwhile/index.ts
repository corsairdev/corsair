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
import { WaitwhileSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const waitwhileAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type WaitwhilePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: WaitwhilePlugin<WaitwhilePluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type WaitwhileContext = CorsairPluginContext<
	typeof WaitwhileSchema,
	WaitwhilePluginOptions,
	undefined,
	typeof waitwhileAuthConfig
>;
export type WaitwhileBoundEndpoints = BindEndpoints<typeof endpoints>;
export type WaitwhilePlugin<T extends WaitwhilePluginOptions> = CorsairPlugin<
	'waitwhile',
	typeof WaitwhileSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof waitwhileAuthConfig
>;

export { endpointSchemas as waitwhileEndpointSchemas };
export {
	waitwhileEndpointInputSchemas,
	waitwhileEndpointOutputSchemas,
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

export function waitwhile<const T extends WaitwhilePluginOptions>(
	incoming: WaitwhilePluginOptions & T = {} as WaitwhilePluginOptions & T,
): WaitwhilePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'waitwhile',
		authConfig: waitwhileAuthConfig,
		schema: WaitwhileSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as WaitwhilePlugin<T>['webhookHooks'],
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
				WaitwhilePluginOptions,
				typeof waitwhileAuthConfig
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
					throw new AuthMissingError('waitwhile', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('waitwhile', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
