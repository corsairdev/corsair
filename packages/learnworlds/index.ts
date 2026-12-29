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
import { LearnWorldsSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const learnworldsAuthConfig = {
	api_key: { account: ['client_id', 'school'] as const },
} as const satisfies PluginAuthConfig;

export type LearnWorldsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	clientId?: string;
	school?: string;
	webhookSecret?: string;
	hooks?: LearnWorldsPlugin<LearnWorldsPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type LearnWorldsContext = CorsairPluginContext<
	typeof LearnWorldsSchema,
	LearnWorldsPluginOptions,
	undefined,
	typeof learnworldsAuthConfig
>;
export type LearnWorldsBoundEndpoints = BindEndpoints<typeof endpoints>;
export type LearnWorldsPlugin<T extends LearnWorldsPluginOptions> =
	CorsairPlugin<
		'learnworlds',
		typeof LearnWorldsSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof learnworldsAuthConfig
	>;

export { endpointSchemas as learnworldsEndpointSchemas };
export {
	learnworldsEndpointInputSchemas,
	learnworldsEndpointOutputSchemas,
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

export function learnworlds<const T extends LearnWorldsPluginOptions>(
	incoming: LearnWorldsPluginOptions & T = {} as LearnWorldsPluginOptions & T,
): LearnWorldsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'learnworlds',
		authConfig: learnworldsAuthConfig,
		schema: LearnWorldsSchema,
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
				LearnWorldsPluginOptions,
				typeof learnworldsAuthConfig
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
					throw new AuthMissingError('learnworlds', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('learnworlds', 'api_key');
			const clientId =
				(await storedValue(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId : undefined);
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('learnworlds', 'client_id');
			const school =
				(await storedValue(() => ctx.keys?.get_school?.())) ??
				(fallback ? options.school : undefined);
			if (!school || /[^!-~]/.test(school))
				throw new AuthMissingError('learnworlds', 'school');
			return JSON.stringify({ key, clientId, school });
		},
	};
}
