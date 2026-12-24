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
import { serverRoot } from './client';
import {
	bookstackEndpointMeta,
	bookstackEndpointSchemas,
	bookstackEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { BookStackSchema } from './schema';

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (!(error instanceof Error && /no dek found/i.test(error.message)))
			throw error;
	}
}

export const bookstackAuthConfig = {
	api_key: { account: ['server', 'token_id'] },
} as const satisfies PluginAuthConfig;
export type BookStackPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	server?: string;
	tokenId?: string;
	hooks?: BookStackPlugin<BookStackPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof bookstackEndpoints>;
};

export type BookStackContext = CorsairPluginContext<
	typeof BookStackSchema,
	BookStackPluginOptions,
	undefined,
	typeof bookstackAuthConfig
>;
export type BookStackBoundEndpoints = BindEndpoints<typeof bookstackEndpoints>;

export type BookStackPlugin<T extends BookStackPluginOptions> = CorsairPlugin<
	'bookstack',
	typeof BookStackSchema,
	typeof bookstackEndpoints,
	{},
	T,
	'api_key',
	typeof bookstackAuthConfig
>;

export { bookstackEndpointSchemas };

export function bookstack<const T extends BookStackPluginOptions>(
	incoming: BookStackPluginOptions & T = {} as BookStackPluginOptions & T,
): BookStackPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'bookstack',
		authConfig: bookstackAuthConfig,

		schema: BookStackSchema,
		options,
		hooks: options.hooks,
		endpoints: bookstackEndpoints,
		webhooks: {},
		endpointMeta: bookstackEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof bookstackEndpoints
		>,
		endpointSchemas: bookstackEndpointSchemas,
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
				BookStackPluginOptions,
				typeof bookstackAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const token =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!token || /[^!-~]/.test(token))
				throw new AuthMissingError('bookstack', 'api_key');
			const host =
				(await stored(() => ctx.keys?.get_server?.())) ??
				(fallback ? options.server : undefined);
			const id =
				(await stored(() => ctx.keys?.get_token_id?.())) ??
				(fallback ? options.tokenId : undefined);
			if (!host) throw new AuthMissingError('bookstack', 'server');
			if (!id || /[^!-~]|:/.test(id))
				throw new AuthMissingError('bookstack', 'token_id');
			return JSON.stringify({
				server: serverRoot(host),
				token: id + ':' + token,
			});
		},
	};
}

export {
	bookstackEndpointInputSchemas,
	bookstackEndpointOutputSchemas,
} from './endpoints/types';
