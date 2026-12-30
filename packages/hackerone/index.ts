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
import { HackerOneSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const hackeroneAuthConfig = {
	api_key: { account: ['username'] },
} as const satisfies PluginAuthConfig;

export type HackerOnePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** HackerOne API key. A stored account key takes precedence. */
	key?: string;
	webhookSecret?: string;
	webhookHooks?: HackerOnePlugin<HackerOnePluginOptions>['webhookHooks'];
	username?: string;
	hooks?: HackerOnePlugin<HackerOnePluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type HackerOneContext = CorsairPluginContext<
	typeof HackerOneSchema,
	HackerOnePluginOptions,
	undefined,
	typeof hackeroneAuthConfig
>;
export type HackerOneBoundEndpoints = BindEndpoints<typeof endpoints>;
export type HackerOnePlugin<T extends HackerOnePluginOptions> = CorsairPlugin<
	'hackerone',
	typeof HackerOneSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof hackeroneAuthConfig
>;

export { endpointSchemas as hackeroneEndpointSchemas };
export {
	hackeroneEndpointInputSchemas,
	hackeroneEndpointOutputSchemas,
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

export function hackerone<const T extends HackerOnePluginOptions>(
	incoming: HackerOnePluginOptions & T = {} as HackerOnePluginOptions & T,
): HackerOnePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'hackerone',
		authConfig: hackeroneAuthConfig,
		schema: HackerOneSchema,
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
			ctx: KeyBuilderContext<
				HackerOnePluginOptions,
				typeof hackeroneAuthConfig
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
					throw new AuthMissingError('hackerone', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('hackerone', 'api_key');
			const username =
				(await storedValue(() => ctx.keys?.get_username?.())) ??
				(fallback ? options.username?.trim() : undefined);
			if (!username) throw new AuthMissingError('hackerone', 'username');
			return JSON.stringify({ key, username });
		},
	};
}
