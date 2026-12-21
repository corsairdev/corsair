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
import { requiresKey } from './endpoints/routes';
import { errorHandlers } from './error-handlers';
import { RubyGemsSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const rubygemsAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type RubyGemsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** RubyGems.org API key. A stored account key takes precedence. */
	key?: string;
	/** The RubyGems signing API key for the default tenant. */
	webhookSecret?: string;
	hooks?: RubyGemsPlugin<RubyGemsPluginOptions>['hooks'];
	webhookHooks?: RubyGemsPlugin<RubyGemsPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type RubyGemsContext = CorsairPluginContext<
	typeof RubyGemsSchema,
	RubyGemsPluginOptions,
	undefined,
	typeof rubygemsAuthConfig
>;
export type RubyGemsBoundEndpoints = BindEndpoints<typeof endpoints>;
export type RubyGemsPlugin<T extends RubyGemsPluginOptions> = CorsairPlugin<
	'rubygems',
	typeof RubyGemsSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof rubygemsAuthConfig
>;

export { endpointSchemas as rubygemsEndpointSchemas };
export {
	rubygemsEndpointInputSchemas,
	rubygemsEndpointOutputSchemas,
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

export function rubygems<const T extends RubyGemsPluginOptions>(
	incoming: RubyGemsPluginOptions & T = {} as RubyGemsPluginOptions & T,
): RubyGemsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'rubygems',
		authConfig: rubygemsAuthConfig,
		schema: RubyGemsSchema,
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
			ctx: KeyBuilderContext<RubyGemsPluginOptions, typeof rubygemsAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('rubygems', 'webhook_signature');
				return secret;
			}
			if (
				source !== 'endpoint' ||
				(ctx.meteredOperationId && !requiresKey(ctx.meteredOperationId))
			)
				return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('rubygems', 'api_key');
			return key;
		},
	};
}
