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
import { InfobipSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const infobipAuthConfig = {
	api_key: { account: ['base_url'] },
} as const satisfies PluginAuthConfig;

export type InfobipPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	baseUrl?: string;
	webhookSecret?: string;
	hooks?: InfobipPlugin<InfobipPluginOptions>['hooks'];
	webhookHooks?: InfobipPlugin<InfobipPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type InfobipContext = CorsairPluginContext<
	typeof InfobipSchema,
	InfobipPluginOptions,
	undefined,
	typeof infobipAuthConfig
>;
export type InfobipBoundEndpoints = BindEndpoints<typeof endpoints>;
export type InfobipPlugin<T extends InfobipPluginOptions> = CorsairPlugin<
	'infobip',
	typeof InfobipSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof infobipAuthConfig
>;

export { endpointSchemas as infobipEndpointSchemas };
export {
	infobipEndpointInputSchemas,
	infobipEndpointOutputSchemas,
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

export function infobip<const T extends InfobipPluginOptions>(
	incoming: InfobipPluginOptions & T = {} as InfobipPluginOptions & T,
): InfobipPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'infobip',
		authConfig: infobipAuthConfig,
		schema: InfobipSchema,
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
			ctx: KeyBuilderContext<InfobipPluginOptions, typeof infobipAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('infobip', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('infobip', 'api_key');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl?.trim() : undefined);
			if (!baseUrl) throw new AuthMissingError('infobip', 'base_url');
			return JSON.stringify({ key, baseUrl });
		},
	};
}
