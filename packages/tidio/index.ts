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
import { TidioSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const tidioAuthConfig = {
	api_key: { account: ['client_id'] as const },
} as const satisfies PluginAuthConfig;

export type TidioPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Client ID. Starts with ci_. */
	clientId?: string;
	/** Client secret. Starts with cs_. */
	key?: string;
	/** Webhook secret from Settings > Developer > Webhooks. */
	webhookSecret?: string;
	hooks?: TidioPlugin<TidioPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TidioContext = CorsairPluginContext<
	typeof TidioSchema,
	TidioPluginOptions,
	undefined,
	typeof tidioAuthConfig
>;
export type TidioBoundEndpoints = BindEndpoints<typeof endpoints>;
export type TidioPlugin<T extends TidioPluginOptions> = CorsairPlugin<
	'tidio',
	typeof TidioSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof tidioAuthConfig
>;

export { endpointSchemas as tidioEndpointSchemas };
export {
	tidioEndpointInputSchemas,
	tidioEndpointOutputSchemas,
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

export function tidio<const T extends TidioPluginOptions>(
	incoming: TidioPluginOptions & T = {} as TidioPluginOptions & T,
): TidioPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'tidio',
		authConfig: tidioAuthConfig,
		schema: TidioSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(options.webhookHooks),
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
			ctx: KeyBuilderContext<TidioPluginOptions, typeof tidioAuthConfig>,
			source,
		) => {
			// Options belong to the default connection only, never to another account.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('tidio', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			// Stored credentials are used together or not at all. Half of them is never completed from the options.
			const stored = {
				clientId: await storedValue(() => ctx.keys?.get_client_id?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
			};
			const given: Partial<Record<keyof typeof stored, string>> = Object.values(
				stored,
			).some(Boolean)
				? stored
				: fallback
					? options
					: {};
			const { clientId } = given;
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('tidio', 'client_id');
			const { key } = given;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('tidio', 'api_key');
			return JSON.stringify({ clientId, key });
		},
	};
}
