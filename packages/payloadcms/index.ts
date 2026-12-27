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
import { PayloadcmsSchema } from './schema';

export const payloadcmsAuthConfig = {
	api_key: { account: ['base_url', 'users_collection', 'api_path'] as const },
} as const satisfies PluginAuthConfig;

export type PayloadcmsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	key?: string;
	usersCollection?: string;
	apiPath?: string;
	hooks?: PayloadcmsPlugin<PayloadcmsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PayloadcmsContext = CorsairPluginContext<
	typeof PayloadcmsSchema,
	PayloadcmsPluginOptions,
	undefined,
	typeof payloadcmsAuthConfig
>;
export type PayloadcmsBoundEndpoints = BindEndpoints<typeof endpoints>;
export type PayloadcmsPlugin<T extends PayloadcmsPluginOptions> = CorsairPlugin<
	'payloadcms',
	typeof PayloadcmsSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof payloadcmsAuthConfig
>;

export { endpointSchemas as payloadcmsEndpointSchemas };
export {
	payloadcmsEndpointInputSchemas,
	payloadcmsEndpointOutputSchemas,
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

export function payloadcms<const T extends PayloadcmsPluginOptions>(
	incoming: PayloadcmsPluginOptions & T = {} as PayloadcmsPluginOptions & T,
): PayloadcmsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'payloadcms',
		authConfig: payloadcmsAuthConfig,
		schema: PayloadcmsSchema,
		options,
		hooks: options.hooks,
		endpoints,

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
				PayloadcmsPluginOptions,
				typeof payloadcmsAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = {
				baseUrl: await storedValue(() => ctx.keys?.get_base_url?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
				usersCollection: await storedValue(() =>
					ctx.keys?.get_users_collection?.(),
				),
				apiPath: await storedValue(() => ctx.keys?.get_api_path?.()),
			};
			// A key belongs to one server, so options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { baseUrl, key, usersCollection, apiPath } = inline
				? options
				: stored;
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('payloadcms', 'base_url');
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('payloadcms', 'api_key');
			if (usersCollection && /[^!-~]/.test(usersCollection))
				throw new AuthMissingError('payloadcms', 'users_collection');
			if (apiPath && /[^!-~]/.test(apiPath))
				throw new AuthMissingError('payloadcms', 'api_path');
			return JSON.stringify({ baseUrl, key, usersCollection, apiPath });
		},
	};
}
