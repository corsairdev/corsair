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
import { SignalWireSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const signalwireAuthConfig = {
	api_key: { account: ['project_id', 'space'] },
} as const satisfies PluginAuthConfig;

export type SignalWirePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	projectId?: string;
	space?: string;
	webhookSecret?: string;
	hooks?: SignalWirePlugin<SignalWirePluginOptions>['hooks'];
	webhookHooks?: SignalWirePlugin<SignalWirePluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SignalWireContext = CorsairPluginContext<
	typeof SignalWireSchema,
	SignalWirePluginOptions,
	undefined,
	typeof signalwireAuthConfig
>;
export type SignalWireBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SignalWirePlugin<T extends SignalWirePluginOptions> = CorsairPlugin<
	'signalwire',
	typeof SignalWireSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof signalwireAuthConfig
>;

export { endpointSchemas as signalwireEndpointSchemas };
export {
	signalwireEndpointInputSchemas,
	signalwireEndpointOutputSchemas,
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

export function signalwire<const T extends SignalWirePluginOptions>(
	incoming: SignalWirePluginOptions & T = {} as SignalWirePluginOptions & T,
): SignalWirePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'signalwire',
		authConfig: signalwireAuthConfig,
		schema: SignalWireSchema,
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
			ctx: KeyBuilderContext<
				SignalWirePluginOptions,
				typeof signalwireAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('signalwire', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('signalwire', 'api_key');
			const projectId =
				(await storedValue(() => ctx.keys?.get_project_id?.())) ??
				(fallback ? options.projectId?.trim() : undefined);
			if (!projectId) throw new AuthMissingError('signalwire', 'project_id');
			const space =
				(await storedValue(() => ctx.keys?.get_space?.())) ??
				(fallback ? options.space?.trim() : undefined);
			if (!space) throw new AuthMissingError('signalwire', 'space');
			return JSON.stringify({ key, projectId, space });
		},
	};
}
