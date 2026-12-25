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

import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { InternetarchiveSchema } from './schema';
export const internetarchiveAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type InternetarchivePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Access key and secret key with a colon between them. Only for changes and your own account. */
	key?: string;
	hooks?: InternetarchivePlugin<InternetarchivePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type InternetarchiveContext = CorsairPluginContext<
	typeof InternetarchiveSchema,
	InternetarchivePluginOptions,
	undefined,
	typeof internetarchiveAuthConfig
>;
export type InternetarchiveBoundEndpoints = BindEndpoints<typeof endpoints>;

export type InternetarchivePlugin<T extends InternetarchivePluginOptions> =
	CorsairPlugin<
		'internetarchive',
		typeof InternetarchiveSchema,
		typeof endpoints,
		{},
		T,
		typeof defaultAuthType,
		typeof internetarchiveAuthConfig
	>;

export { endpointSchemas as internetarchiveEndpointSchemas };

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

export function internetarchive<const T extends InternetarchivePluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: InternetarchivePluginOptions &
		T = {} as InternetarchivePluginOptions & T,
): InternetarchivePlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'internetarchive',
		authConfig: internetarchiveAuthConfig,
		schema: InternetarchiveSchema,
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
			ctx: KeyBuilderContext<
				InternetarchivePluginOptions,
				typeof internetarchiveAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup. A stored value always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			// Reading public items needs no key. An operation that does need it says so.
			return key ?? '';
		},
	};
}
