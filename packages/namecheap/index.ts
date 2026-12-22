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
import { NamecheapSchema } from './schema';
export const namecheapAuthConfig = {
	api_key: { account: ['api_user', 'client_ip'] },
} as const satisfies PluginAuthConfig;

export type NamecheapPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Namecheap API key. A stored account key takes precedence. */
	key?: string;
	apiUser?: string;
	clientIp?: string;
	/** Use separate sandbox credentials and a sandbox allowlisted IPv4 address. */
	sandbox?: boolean;
	hooks?: NamecheapPlugin<NamecheapPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type NamecheapContext = CorsairPluginContext<
	typeof NamecheapSchema,
	NamecheapPluginOptions,
	undefined,
	typeof namecheapAuthConfig
>;
export type NamecheapBoundEndpoints = BindEndpoints<typeof endpoints>;
export type NamecheapPlugin<T extends NamecheapPluginOptions> = CorsairPlugin<
	'namecheap',
	typeof NamecheapSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof namecheapAuthConfig
>;

export { endpointSchemas as namecheapEndpointSchemas };
export {
	namecheapEndpointInputSchemas,
	namecheapEndpointOutputSchemas,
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

export function namecheap<const T extends NamecheapPluginOptions>(
	incoming: NamecheapPluginOptions & T = {} as NamecheapPluginOptions & T,
): NamecheapPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'namecheap',
		authConfig: namecheapAuthConfig,
		schema: NamecheapSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},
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
				NamecheapPluginOptions,
				typeof namecheapAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const apiUser =
				(await storedValue(() => ctx.keys?.get_api_user?.())) ??
				(fallback ? options.apiUser?.trim() : undefined);
			if (!apiUser) throw new AuthMissingError('namecheap', 'api_user');
			const clientIp =
				(await storedValue(() => ctx.keys?.get_client_ip?.())) ??
				(fallback ? options.clientIp?.trim() : undefined);
			if (!clientIp) throw new AuthMissingError('namecheap', 'client_ip');
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('namecheap', 'api_key');
			return JSON.stringify({
				key,
				apiUser,
				clientIp,
				...(options.sandbox ? { sandbox: true } : {}),
			});
		},
	};
}
