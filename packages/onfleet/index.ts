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
import { OnfleetSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const onfleetAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type OnfleetPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: OnfleetPlugin<OnfleetPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type OnfleetContext = CorsairPluginContext<
	typeof OnfleetSchema,
	OnfleetPluginOptions,
	undefined,
	typeof onfleetAuthConfig
>;
export type OnfleetBoundEndpoints = BindEndpoints<typeof endpoints>;
export type OnfleetPlugin<T extends OnfleetPluginOptions> = CorsairPlugin<
	'onfleet',
	typeof OnfleetSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof onfleetAuthConfig
>;

export { endpointSchemas as onfleetEndpointSchemas };
export {
	onfleetEndpointInputSchemas,
	onfleetEndpointOutputSchemas,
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

export function onfleet<const T extends OnfleetPluginOptions>(
	incoming: OnfleetPluginOptions & T = {} as OnfleetPluginOptions & T,
): OnfleetPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'onfleet',
		authConfig: onfleetAuthConfig,
		schema: OnfleetSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as OnfleetPlugin<T>['webhookHooks'],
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
			ctx: KeyBuilderContext<OnfleetPluginOptions, typeof onfleetAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('onfleet', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('onfleet', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
