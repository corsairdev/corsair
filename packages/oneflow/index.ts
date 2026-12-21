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
import { z } from 'zod';

import { endpointMeta, endpointSchemas, endpoints } from './endpoints';

import { errorHandlers } from './error-handlers';
import { OneflowSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

const memberEmail = z.email();
export const oneflowAuthConfig = {
	api_key: { account: ['user_email'] as const },
} as const satisfies PluginAuthConfig;

export type OneflowPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Oneflow API key. A stored account key takes precedence. */
	key?: string;
	/** The Oneflow member whose permissions apply to contract operations. */
	userEmail?: string;
	/** The Oneflow signing secret for the default tenant. */
	webhookSecret?: string;
	hooks?: OneflowPlugin<OneflowPluginOptions>['hooks'];
	webhookHooks?: OneflowPlugin<OneflowPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type OneflowContext = CorsairPluginContext<
	typeof OneflowSchema,
	OneflowPluginOptions,
	undefined,
	typeof oneflowAuthConfig
>;
export type OneflowBoundEndpoints = BindEndpoints<typeof endpoints>;
export type OneflowPlugin<T extends OneflowPluginOptions> = CorsairPlugin<
	'oneflow',
	typeof OneflowSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof oneflowAuthConfig
>;

export { endpointSchemas as oneflowEndpointSchemas };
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

export function oneflow<const T extends OneflowPluginOptions>(
	incoming: OneflowPluginOptions & T = {} as OneflowPluginOptions & T,
): OneflowPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'oneflow',
		authConfig: oneflowAuthConfig,
		schema: OneflowSchema,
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
			ctx: KeyBuilderContext<OneflowPluginOptions, typeof oneflowAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('oneflow', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const [storedKey, storedUser] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_user_email?.()),
			]);
			const useOptions = fallback && !storedKey && !storedUser;
			const key = useOptions ? options.key?.trim() : storedKey;
			const email = useOptions ? options.userEmail?.trim() : storedUser;
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('oneflow', 'api_key');
			if (!email || email.length > 254 || !memberEmail.safeParse(email).success)
				throw new AuthMissingError('oneflow', 'user_email');
			return JSON.stringify({ key, email });
		},
	};
}

export {
	oneflowEndpointInputSchemas,
	oneflowEndpointOutputSchemas,
} from './endpoints/types';
