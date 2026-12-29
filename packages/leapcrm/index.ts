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
import { LeapcrmSchema } from './schema';
export const leapcrmAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type LeapcrmPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: LeapcrmPlugin<LeapcrmPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type LeapcrmContext = CorsairPluginContext<
	typeof LeapcrmSchema,
	LeapcrmPluginOptions,
	undefined,
	typeof leapcrmAuthConfig
>;
export type LeapcrmBoundEndpoints = BindEndpoints<typeof endpoints>;

export type LeapcrmPlugin<T extends LeapcrmPluginOptions> = CorsairPlugin<
	'leapcrm',
	typeof LeapcrmSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof leapcrmAuthConfig
>;

export { endpointSchemas as leapcrmEndpointSchemas };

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

export function leapcrm<const T extends LeapcrmPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: LeapcrmPluginOptions & T = {} as LeapcrmPluginOptions & T,
): LeapcrmPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'leapcrm',
		authConfig: leapcrmAuthConfig,
		schema: LeapcrmSchema,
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
			ctx: KeyBuilderContext<LeapcrmPluginOptions, typeof leapcrmAuthConfig>,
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
				throw new AuthMissingError('leapcrm', 'api_key');
			return key;
		},
	};
}
