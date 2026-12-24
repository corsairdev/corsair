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
import type { LuluCredentials, LuluEnvironment } from './client';
import { parseEnvironment } from './client';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { LuluSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const luluAuthConfig = {
	api_key: { account: ['client_id', 'environment'] },
} as const satisfies PluginAuthConfig;

export type LuluPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Lulu client secret. A stored account key takes precedence. */
	key?: string;
	/** Lulu client key. A stored client ID takes precedence. */
	clientId?: string;
	/** Leave it out and the plugin asks production first, then the sandbox. */
	environment?: LuluEnvironment;
	webhookHooks?: LuluPlugin<LuluPluginOptions>['webhookHooks'];
	hooks?: LuluPlugin<LuluPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type LuluContext = CorsairPluginContext<
	typeof LuluSchema,
	LuluPluginOptions,
	undefined,
	typeof luluAuthConfig
>;
export type LuluBoundEndpoints = BindEndpoints<typeof endpoints>;
export type LuluPlugin<T extends LuluPluginOptions> = CorsairPlugin<
	'lulu',
	typeof LuluSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof luluAuthConfig
>;

export type { LuluEnvironment } from './client';
export { endpointSchemas as luluEndpointSchemas };
export {
	luluEndpointInputSchemas,
	luluEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function lulu<const T extends LuluPluginOptions>(
	// Every option is optional, so an empty object satisfies T.
	incoming: LuluPluginOptions & T = {} as LuluPluginOptions & T,
): LuluPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'lulu',
		authConfig: luluAuthConfig,
		schema: LuluSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
		webhookHooks: protectHooks(options.webhookHooks),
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
			ctx: KeyBuilderContext<LuluPluginOptions, typeof luluAuthConfig>,
			source,
		) => {
			// Options belong to the default account, never to another tenant.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			// Lulu signs webhooks with the client secret itself.
			if (source === 'webhook')
				return (
					key ??
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					''
				);
			const clientId =
				(await storedValue(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId : undefined);
			if (!clientId || /[^\x21-\x7e]|:/.test(clientId))
				throw new AuthMissingError('lulu', 'client_id');
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('lulu', 'api_key');
			const environment =
				parseEnvironment(
					await storedValue(() => ctx.keys?.get_environment?.()),
				) ?? (fallback ? options.environment : undefined);
			return JSON.stringify({
				clientId,
				key,
				environment,
			} satisfies LuluCredentials);
		},
	};
}
