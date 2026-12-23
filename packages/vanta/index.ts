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
import { VantaSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const vantaAuthConfig = {
	api_key: { account: ['client_id', 'environment', 'scope', 'access'] },
} as const satisfies PluginAuthConfig;

export type VantaPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Vanta API key. A stored account key takes precedence. */
	key?: string;
	webhookSecret?: string;
	webhookHooks?: VantaPlugin<VantaPluginOptions>['webhookHooks'];
	clientId?: string;
	environment?: string;
	scope?: string;
	access?: string;
	hooks?: VantaPlugin<VantaPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type VantaContext = CorsairPluginContext<
	typeof VantaSchema,
	VantaPluginOptions,
	undefined,
	typeof vantaAuthConfig
>;
export type VantaBoundEndpoints = BindEndpoints<typeof endpoints>;
export type VantaPlugin<T extends VantaPluginOptions> = CorsairPlugin<
	'vanta',
	typeof VantaSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof vantaAuthConfig
>;

export { endpointSchemas as vantaEndpointSchemas };
export {
	vantaEndpointInputSchemas,
	vantaEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function vanta<const T extends VantaPluginOptions>(
	incoming: VantaPluginOptions & T = {} as VantaPluginOptions & T,
): VantaPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'vanta',
		authConfig: vantaAuthConfig,
		schema: VantaSchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectHooks(options.webhookHooks),

		endpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		pluginWebhookMatcher: match,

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
			ctx: KeyBuilderContext<VantaPluginOptions, typeof vantaAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('vanta', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('vanta', 'api_key');
			const clientId =
				(await storedValue(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId?.trim() : undefined);
			if (!clientId) throw new AuthMissingError('vanta', 'client_id');
			const environment =
				(await storedValue(() => ctx.keys?.get_environment?.())) ??
				(fallback ? options.environment?.trim() : undefined);
			const scope =
				(await storedValue(() => ctx.keys?.get_scope?.())) ??
				(fallback ? options.scope?.trim() : undefined);
			const access =
				(await storedValue(() => ctx.keys?.get_access?.())) ??
				(fallback ? options.access?.trim() : undefined);
			return JSON.stringify({ key, clientId, environment, scope, access });
		},
	};
}
