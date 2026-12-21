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
import { BugcrowdSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const bugcrowdAuthConfig = {
	api_key: { account: ['username'] },
} as const satisfies PluginAuthConfig;

export type BugcrowdPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Bugcrowd API key. A stored account key takes precedence. */
	key?: string;
	webhookSecret?: string;
	webhookHooks?: BugcrowdPlugin<BugcrowdPluginOptions>['webhookHooks'];
	username?: string;
	hooks?: BugcrowdPlugin<BugcrowdPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type BugcrowdContext = CorsairPluginContext<
	typeof BugcrowdSchema,
	BugcrowdPluginOptions,
	undefined,
	typeof bugcrowdAuthConfig
>;
export type BugcrowdBoundEndpoints = BindEndpoints<typeof endpoints>;
export type BugcrowdPlugin<T extends BugcrowdPluginOptions> = CorsairPlugin<
	'bugcrowd',
	typeof BugcrowdSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof bugcrowdAuthConfig
>;

export { endpointSchemas as bugcrowdEndpointSchemas };
export {
	bugcrowdEndpointInputSchemas,
	bugcrowdEndpointOutputSchemas,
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

export function bugcrowd<const T extends BugcrowdPluginOptions>(
	incoming: BugcrowdPluginOptions & T = {} as BugcrowdPluginOptions & T,
): BugcrowdPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'bugcrowd',
		authConfig: bugcrowdAuthConfig,
		schema: BugcrowdSchema,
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
			ctx: KeyBuilderContext<BugcrowdPluginOptions, typeof bugcrowdAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('bugcrowd', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('bugcrowd', 'api_key');
			const username =
				(await storedValue(() => ctx.keys?.get_username?.())) ??
				(fallback ? options.username?.trim() : undefined);
			if (!username) throw new AuthMissingError('bugcrowd', 'username');
			return JSON.stringify({ key, username });
		},
	};
}
