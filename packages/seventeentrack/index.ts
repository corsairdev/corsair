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
import { SeventeentrackSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const seventeentrackAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SeventeentrackPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** 17TRACK API key. A stored account key takes precedence. */
	key?: string;
	hooks?: SeventeentrackPlugin<SeventeentrackPluginOptions>['hooks'];
	webhookHooks?: SeventeentrackPlugin<SeventeentrackPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SeventeentrackContext = CorsairPluginContext<
	typeof SeventeentrackSchema,
	SeventeentrackPluginOptions,
	undefined,
	typeof seventeentrackAuthConfig
>;
export type SeventeentrackBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SeventeentrackPlugin<T extends SeventeentrackPluginOptions> =
	CorsairPlugin<
		'seventeentrack',
		typeof SeventeentrackSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof seventeentrackAuthConfig
	>;

export { endpointSchemas as seventeentrackEndpointSchemas };
export {
	seventeentrackEndpointInputSchemas,
	seventeentrackEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function seventeentrack<const T extends SeventeentrackPluginOptions>(
	incoming: SeventeentrackPluginOptions &
		T = {} as SeventeentrackPluginOptions & T,
): SeventeentrackPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'seventeentrack',
		authConfig: seventeentrackAuthConfig,
		schema: SeventeentrackSchema,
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
				SeventeentrackPluginOptions,
				typeof seventeentrackAuthConfig
			>,
			_source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('seventeentrack', 'api_key');
			return key;
		},
	};
}
