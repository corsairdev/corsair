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
import { CronitorSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const cronitorAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CronitorPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Cronitor API key. A stored account key takes precedence. */
	key?: string;
	/** The Cronitor signing secret for the default tenant. */
	webhookSecret?: string;
	hooks?: CronitorPlugin<CronitorPluginOptions>['hooks'];
	webhookHooks?: CronitorPlugin<CronitorPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type CronitorContext = CorsairPluginContext<
	typeof CronitorSchema,
	CronitorPluginOptions,
	undefined,
	typeof cronitorAuthConfig
>;
export type CronitorBoundEndpoints = BindEndpoints<typeof endpoints>;
export type CronitorPlugin<T extends CronitorPluginOptions> = CorsairPlugin<
	'cronitor',
	typeof CronitorSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof cronitorAuthConfig
>;

export { endpointSchemas as cronitorEndpointSchemas };
export {
	cronitorEndpointInputSchemas,
	cronitorEndpointOutputSchemas,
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

export function cronitor<const T extends CronitorPluginOptions>(
	incoming: CronitorPluginOptions & T = {} as CronitorPluginOptions & T,
): CronitorPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'cronitor',
		authConfig: cronitorAuthConfig,
		schema: CronitorSchema,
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
			ctx: KeyBuilderContext<CronitorPluginOptions, typeof cronitorAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('cronitor', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('cronitor', 'api_key');
			return key;
		},
	};
}
