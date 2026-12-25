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
import { OntraportSchema } from './schema';

export const ontraportAuthConfig = {
	api_key: { account: ['app_id'] as const },
} as const satisfies PluginAuthConfig;

export type OntraportPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key. */
	key?: string;
	/** App ID shown next to the key. */
	appId?: string;
	hooks?: OntraportPlugin<OntraportPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type OntraportContext = CorsairPluginContext<
	typeof OntraportSchema,
	OntraportPluginOptions,
	undefined,
	typeof ontraportAuthConfig
>;
export type OntraportBoundEndpoints = BindEndpoints<typeof endpoints>;
export type OntraportPlugin<T extends OntraportPluginOptions> = CorsairPlugin<
	'ontraport',
	typeof OntraportSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof ontraportAuthConfig
>;

export { endpointSchemas as ontraportEndpointSchemas };
export {
	ontraportEndpointInputSchemas,
	ontraportEndpointOutputSchemas,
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

export function ontraport<const T extends OntraportPluginOptions>(
	incoming: OntraportPluginOptions & T = {} as OntraportPluginOptions & T,
): OntraportPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ontraport',
		authConfig: ontraportAuthConfig,
		schema: OntraportSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},
		pluginWebhookMatcher: () => false,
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
				OntraportPluginOptions,
				typeof ontraportAuthConfig
			>,
			source,
		) => {
			// Values from the options belong to the default account only.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;

			if (source !== 'endpoint') return '';
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('ontraport', 'api_key');
			const appId =
				(await stored(() => ctx.keys?.get_app_id?.())) ??
				(fallback ? options.appId : undefined);
			if (!appId || /[^!-~]/.test(appId))
				throw new AuthMissingError('ontraport', 'app_id');
			return JSON.stringify({ key, appId });
		},
	};
}
