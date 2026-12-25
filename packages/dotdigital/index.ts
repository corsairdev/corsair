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
import { regionOf } from './client';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { DotdigitalSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const dotdigitalAuthConfig = {
	api_key: { account: ['username', 'region'] as const },
} as const satisfies PluginAuthConfig;

export type DotdigitalPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Password of the API user. */
	key?: string;
	/** Email address of the API user. */
	username?: string;
	/** `r1`, `r2`, `r3` or your API endpoint. */
	region?: string;
	hooks?: DotdigitalPlugin<DotdigitalPluginOptions>['hooks'];
	/** The webhook's secret. */
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type DotdigitalContext = CorsairPluginContext<
	typeof DotdigitalSchema,
	DotdigitalPluginOptions,
	undefined,
	typeof dotdigitalAuthConfig
>;
export type DotdigitalBoundEndpoints = BindEndpoints<typeof endpoints>;
export type DotdigitalPlugin<T extends DotdigitalPluginOptions> = CorsairPlugin<
	'dotdigital',
	typeof DotdigitalSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof dotdigitalAuthConfig
>;

export { endpointSchemas as dotdigitalEndpointSchemas };
export {
	dotdigitalEndpointInputSchemas,
	dotdigitalEndpointOutputSchemas,
} from './endpoints/types';

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		// An account that has never saved a key has no encryption key yet.
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function dotdigital<const T extends DotdigitalPluginOptions>(
	incoming: DotdigitalPluginOptions & T = {} as DotdigitalPluginOptions & T,
): DotdigitalPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'dotdigital',
		authConfig: dotdigitalAuthConfig,
		schema: DotdigitalSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks,
		webhookHooks: protectHooks(options.webhookHooks),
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
			ctx: KeyBuilderContext<
				DotdigitalPluginOptions,
				typeof dotdigitalAuthConfig
			>,
			source,
		) => {
			// Values from the options belong to the default account only.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await stored(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret : undefined);
				if (!secret?.trim())
					throw new AuthMissingError('dotdigital', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const password =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!password || /\p{Cc}/u.test(password))
				throw new AuthMissingError('dotdigital', 'api_key');
			const username = (
				(await stored(() => ctx.keys?.get_username?.())) ??
				(fallback ? options.username : undefined)
			)?.trim();
			// A colon would end the name early in this sign-in method.
			if (!username || /[\s\p{Cc}:]/u.test(username))
				throw new AuthMissingError('dotdigital', 'username');
			const region = regionOf(
				(await stored(() => ctx.keys?.get_region?.())) ??
					(fallback ? options.region : undefined),
			);
			if (!region) throw new AuthMissingError('dotdigital', 'region');
			return JSON.stringify({ username, password, region });
		},
	};
}
