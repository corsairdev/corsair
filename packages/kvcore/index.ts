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
import { KvcoreSchema } from './schema';
export const kvcoreAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type KvcorePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: KvcorePlugin<KvcorePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type KvcoreContext = CorsairPluginContext<
	typeof KvcoreSchema,
	KvcorePluginOptions,
	undefined,
	typeof kvcoreAuthConfig
>;
export type KvcoreBoundEndpoints = BindEndpoints<typeof endpoints>;

export type KvcorePlugin<T extends KvcorePluginOptions> = CorsairPlugin<
	'kvcore',
	typeof KvcoreSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof kvcoreAuthConfig
>;

export { endpointSchemas as kvcoreEndpointSchemas };

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function kvcore<const T extends KvcorePluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: KvcorePluginOptions & T = {} as KvcorePluginOptions & T,
): KvcorePlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'kvcore',
		authConfig: kvcoreAuthConfig,
		schema: KvcoreSchema,
		options,
		hooks: options.hooks,
		endpoints: endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,
		pluginWebhookMatcher: () => false,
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
			ctx: KeyBuilderContext<KvcorePluginOptions, typeof kvcoreAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup. A stored value always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('kvcore', 'api_key');
			return key;
		},
	};
}
