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
import { QuoSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const quoAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type QuoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Quo API key. A stored account key takes precedence. */
	key?: string;
	/** The Quo signing secret for the default tenant. */
	webhookSecret?: string;
	hooks?: QuoPlugin<QuoPluginOptions>['hooks'];
	webhookHooks?: QuoPlugin<QuoPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type QuoContext = CorsairPluginContext<
	typeof QuoSchema,
	QuoPluginOptions,
	undefined,
	typeof quoAuthConfig
>;
export type QuoBoundEndpoints = BindEndpoints<typeof endpoints>;
export type QuoPlugin<T extends QuoPluginOptions> = CorsairPlugin<
	'quo',
	typeof QuoSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof quoAuthConfig
>;

export { endpointSchemas as quoEndpointSchemas };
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

export function quo<const T extends QuoPluginOptions>(
	incoming: QuoPluginOptions & T = {} as QuoPluginOptions & T,
): QuoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'quo',
		authConfig: quoAuthConfig,
		schema: QuoSchema,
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
			ctx: KeyBuilderContext<QuoPluginOptions, typeof quoAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('quo', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('quo', 'api_key');
			return key;
		},
	};
}

export {
	quoEndpointInputSchemas,
	quoEndpointOutputSchemas,
} from './endpoints/types';
