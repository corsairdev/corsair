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
import { TavusSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const tavusAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type TavusPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: TavusPlugin<TavusPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TavusContext = CorsairPluginContext<
	typeof TavusSchema,
	TavusPluginOptions,
	undefined,
	typeof tavusAuthConfig
>;
export type TavusBoundEndpoints = BindEndpoints<typeof endpoints>;
export type TavusPlugin<T extends TavusPluginOptions> = CorsairPlugin<
	'tavus',
	typeof TavusSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof tavusAuthConfig
>;

export { endpointSchemas as tavusEndpointSchemas };
export {
	tavusEndpointInputSchemas,
	tavusEndpointOutputSchemas,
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

export function tavus<const T extends TavusPluginOptions>(
	incoming: TavusPluginOptions & T = {} as TavusPluginOptions & T,
): TavusPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'tavus',
		authConfig: tavusAuthConfig,
		schema: TavusSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as TavusPlugin<T>['webhookHooks'],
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
			ctx: KeyBuilderContext<TavusPluginOptions, typeof tavusAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('tavus', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('tavus', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
