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
import { HyrosSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const hyrosAuthConfig = {
	api_key: { account: ['account_id'] as const },
} as const satisfies PluginAuthConfig;

export type HyrosPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	accountId?: string;
	hooks?: HyrosPlugin<HyrosPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type HyrosContext = CorsairPluginContext<
	typeof HyrosSchema,
	HyrosPluginOptions,
	undefined,
	typeof hyrosAuthConfig
>;
export type HyrosBoundEndpoints = BindEndpoints<typeof endpoints>;
export type HyrosPlugin<T extends HyrosPluginOptions> = CorsairPlugin<
	'hyros',
	typeof HyrosSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof hyrosAuthConfig
>;

export { endpointSchemas as hyrosEndpointSchemas };
export {
	hyrosEndpointInputSchemas,
	hyrosEndpointOutputSchemas,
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

export function hyros<const T extends HyrosPluginOptions>(
	incoming: HyrosPluginOptions & T = {} as HyrosPluginOptions & T,
): HyrosPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'hyros',
		authConfig: hyrosAuthConfig,
		schema: HyrosSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as HyrosPlugin<T>['webhookHooks'],
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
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
			ctx: KeyBuilderContext<HyrosPluginOptions, typeof hyrosAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('hyros', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const stored = {
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
				accountId: await storedValue(() => ctx.keys?.get_account_id?.()),
			};
			// Stored values and options are never mixed: options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { key, accountId } = inline ? options : stored;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('hyros', 'api_key');
			if (accountId && /[^!-~]/.test(accountId))
				throw new AuthMissingError('hyros', 'account_id');
			return JSON.stringify({ key, accountId });
		},
	};
}
