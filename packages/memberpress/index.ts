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
import { MemberPressSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const memberpressAuthConfig = {
	api_key: { account: ['site_url'] as const },
} as const satisfies PluginAuthConfig;

export type MemberPressPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	siteUrl?: string;
	webhookSecret?: string;
	hooks?: MemberPressPlugin<MemberPressPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type MemberPressContext = CorsairPluginContext<
	typeof MemberPressSchema,
	MemberPressPluginOptions,
	undefined,
	typeof memberpressAuthConfig
>;
export type MemberPressBoundEndpoints = BindEndpoints<typeof endpoints>;
export type MemberPressPlugin<T extends MemberPressPluginOptions> =
	CorsairPlugin<
		'memberpress',
		typeof MemberPressSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof memberpressAuthConfig
	>;

export { endpointSchemas as memberpressEndpointSchemas };
export {
	memberpressEndpointInputSchemas,
	memberpressEndpointOutputSchemas,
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

export function memberpress<const T extends MemberPressPluginOptions>(
	incoming: MemberPressPluginOptions & T = {} as MemberPressPluginOptions & T,
): MemberPressPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'memberpress',
		authConfig: memberpressAuthConfig,
		schema: MemberPressSchema,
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
				MemberPressPluginOptions,
				typeof memberpressAuthConfig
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
					throw new AuthMissingError('memberpress', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('memberpress', 'api_key');
			const siteUrl =
				(await storedValue(() => ctx.keys?.get_site_url?.())) ??
				(fallback ? options.siteUrl : undefined);
			if (!siteUrl || /[^!-~]/.test(siteUrl))
				throw new AuthMissingError('memberpress', 'site_url');
			return JSON.stringify({ key, siteUrl });
		},
	};
}
