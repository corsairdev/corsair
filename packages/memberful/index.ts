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
import { MemberfulSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const memberfulAuthConfig = {
	api_key: { account: ['account'] as const },
} as const satisfies PluginAuthConfig;

export type MemberfulPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	account?: string;
	webhookSecret?: string;
	hooks?: MemberfulPlugin<MemberfulPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type MemberfulContext = CorsairPluginContext<
	typeof MemberfulSchema,
	MemberfulPluginOptions,
	undefined,
	typeof memberfulAuthConfig
>;
export type MemberfulBoundEndpoints = BindEndpoints<typeof endpoints>;
export type MemberfulPlugin<T extends MemberfulPluginOptions> = CorsairPlugin<
	'memberful',
	typeof MemberfulSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof memberfulAuthConfig
>;

export { endpointSchemas as memberfulEndpointSchemas };
export {
	memberfulEndpointInputSchemas,
	memberfulEndpointOutputSchemas,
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

export function memberful<const T extends MemberfulPluginOptions>(
	incoming: MemberfulPluginOptions & T = {} as MemberfulPluginOptions & T,
): MemberfulPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'memberful',
		authConfig: memberfulAuthConfig,
		schema: MemberfulSchema,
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
				MemberfulPluginOptions,
				typeof memberfulAuthConfig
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
					throw new AuthMissingError('memberful', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('memberful', 'api_key');
			const account =
				(await storedValue(() => ctx.keys?.get_account?.())) ??
				(fallback ? options.account : undefined);
			if (!account || /[^!-~]/.test(account))
				throw new AuthMissingError('memberful', 'account');
			return JSON.stringify({ key, account });
		},
	};
}
