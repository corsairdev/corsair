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
import { VonageSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const vonageAuthConfig = {
	api_key: { account: ['api_id', 'application_id', 'private_key'] },
} as const satisfies PluginAuthConfig;

export type VonagePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	apiId?: string;
	applicationId?: string;
	privateKey?: string;
	webhookSecret?: string;
	hooks?: VonagePlugin<VonagePluginOptions>['hooks'];
	webhookHooks?: VonagePlugin<VonagePluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type VonageContext = CorsairPluginContext<
	typeof VonageSchema,
	VonagePluginOptions,
	undefined,
	typeof vonageAuthConfig
>;
export type VonageBoundEndpoints = BindEndpoints<typeof endpoints>;
export type VonagePlugin<T extends VonagePluginOptions> = CorsairPlugin<
	'vonage',
	typeof VonageSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof vonageAuthConfig
>;

export { endpointSchemas as vonageEndpointSchemas };
export {
	vonageEndpointInputSchemas,
	vonageEndpointOutputSchemas,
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

export function vonage<const T extends VonagePluginOptions>(
	incoming: VonagePluginOptions & T = {} as VonagePluginOptions & T,
): VonagePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'vonage',
		authConfig: vonageAuthConfig,
		schema: VonageSchema,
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
			ctx: KeyBuilderContext<VonagePluginOptions, typeof vonageAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('vonage', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('vonage', 'api_key');
			const apiId =
				(await storedValue(() => ctx.keys?.get_api_id?.())) ??
				(fallback ? options.apiId?.trim() : undefined);
			if (!apiId) throw new AuthMissingError('vonage', 'api_id');
			const applicationId =
				(await storedValue(() => ctx.keys?.get_application_id?.())) ??
				(fallback ? options.applicationId?.trim() : undefined);
			const privateKey =
				(await storedValue(() => ctx.keys?.get_private_key?.())) ??
				(fallback ? options.privateKey?.trim() : undefined);
			return JSON.stringify({ key, apiId, applicationId, privateKey });
		},
	};
}
