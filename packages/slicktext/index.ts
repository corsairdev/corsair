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
import { SlicktextSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const slicktextAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type SlicktextPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: SlicktextPlugin<SlicktextPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SlicktextContext = CorsairPluginContext<
	typeof SlicktextSchema,
	SlicktextPluginOptions,
	undefined,
	typeof slicktextAuthConfig
>;
export type SlicktextBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SlicktextPlugin<T extends SlicktextPluginOptions> = CorsairPlugin<
	'slicktext',
	typeof SlicktextSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof slicktextAuthConfig
>;

export { endpointSchemas as slicktextEndpointSchemas };
export {
	slicktextEndpointInputSchemas,
	slicktextEndpointOutputSchemas,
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

export function slicktext<const T extends SlicktextPluginOptions>(
	incoming: SlicktextPluginOptions & T = {} as SlicktextPluginOptions & T,
): SlicktextPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'slicktext',
		authConfig: slicktextAuthConfig,
		schema: SlicktextSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as SlicktextPlugin<T>['webhookHooks'],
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
			ctx: KeyBuilderContext<
				SlicktextPluginOptions,
				typeof slicktextAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('slicktext', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('slicktext', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
