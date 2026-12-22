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
import {
	socialfetchEndpointMeta,
	socialfetchEndpointSchemas,
	socialfetchEndpointsNested,
} from './endpoints/generated/catalog';
import { errorHandlers } from './error-handlers';
import { SocialfetchSchema } from './schema';
import {
	matchSocialfetchWebhook,
	socialfetchWebhookSchemas,
	socialfetchWebhooksNested,
	webhookContract,
} from './webhooks';

export const socialfetchAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SocialfetchPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Social Fetch API key (`sfk_...`). A stored account key takes precedence. */
	key?: string;
	/** Signing secret (`sfwh_...`) for the default tenant without a stored one. */
	webhookSecret?: string;
	hooks?: SocialfetchPlugin<SocialfetchPluginOptions>['hooks'];
	webhookHooks?: SocialfetchPlugin<SocialfetchPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof socialfetchEndpointsNested>;
};

export type SocialfetchContext = CorsairPluginContext<
	typeof SocialfetchSchema,
	SocialfetchPluginOptions,
	undefined,
	typeof socialfetchAuthConfig
>;
export type SocialfetchBoundEndpoints = BindEndpoints<
	typeof socialfetchEndpointsNested
>;
export type SocialfetchPlugin<T extends SocialfetchPluginOptions> =
	CorsairPlugin<
		'socialfetch',
		typeof SocialfetchSchema,
		typeof socialfetchEndpointsNested,
		typeof socialfetchWebhooksNested,
		T,
		'api_key',
		typeof socialfetchAuthConfig
	>;

/** An account that was never given a secret has no encryption key yet. */
async function stored(
	get: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function socialfetch<const T extends SocialfetchPluginOptions>(
	incoming: SocialfetchPluginOptions & T = {} as SocialfetchPluginOptions & T,
): SocialfetchPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'socialfetch',
		authConfig: socialfetchAuthConfig,
		schema: SocialfetchSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: socialfetchEndpointsNested,
		endpointMeta: socialfetchEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof socialfetchEndpointsNested
		>,
		endpointSchemas: socialfetchEndpointSchemas,
		webhooks: socialfetchWebhooksNested,
		webhookSchemas: socialfetchWebhookSchemas,
		pluginWebhookMatcher: matchSocialfetchWebhook,
		webhookContract,
		// Core takes the first match and DEFAULT matches everything, so it goes last.
		errorHandlers: {
			...specific,
			...caller,
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				SocialfetchPluginOptions,
				typeof socialfetchAuthConfig
			>,
			source,
		) => {
			// Options belong to the app itself, never to one of its tenants.
			const own =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await stored(() => ctx.keys?.get_webhook_signature?.())) ??
					(own ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('socialfetch', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(own ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('socialfetch', 'api_key');
			return key;
		},
	};
}

export type {
	SocialfetchEndpointInputs,
	SocialfetchEndpointOutputs,
	SocialfetchOperationId,
} from './endpoints/generated/operation-types';
export {
	SocialfetchEndpointInputSchemas,
	SocialfetchEndpointOutputSchemas,
} from './endpoints/types';
export type { SocialfetchMeta, SocialfetchResult } from './envelope';
export type { SocialfetchEventName, SocialfetchEvents } from './webhooks';
export { socialfetchEndpointSchemas };
