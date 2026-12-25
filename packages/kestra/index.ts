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
import { KestraSchema } from './schema';

export const kestraAuthConfig = {
	api_key: { account: ['base_url', 'tenant', 'username'] as const },
} as const satisfies PluginAuthConfig;

export type KestraPluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	tenant?: string;
	username?: string;
	key?: string;
	hooks?: KestraPlugin<KestraPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type KestraContext = CorsairPluginContext<
	typeof KestraSchema,
	KestraPluginOptions,
	undefined,
	typeof kestraAuthConfig
>;
export type KestraBoundEndpoints = BindEndpoints<typeof endpoints>;
export type KestraPlugin<T extends KestraPluginOptions> = CorsairPlugin<
	'kestra',
	typeof KestraSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof kestraAuthConfig
>;

export { endpointSchemas as kestraEndpointSchemas };
export {
	kestraEndpointInputSchemas,
	kestraEndpointOutputSchemas,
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

export function kestra<const T extends KestraPluginOptions>(
	incoming: KestraPluginOptions & T = {} as KestraPluginOptions & T,
): KestraPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'kestra',
		authConfig: kestraAuthConfig,
		schema: KestraSchema,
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
			ctx: KeyBuilderContext<KestraPluginOptions, typeof kestraAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = {
				baseUrl: await storedValue(() => ctx.keys?.get_base_url?.()),
				tenant: await storedValue(() => ctx.keys?.get_tenant?.()),
				username: await storedValue(() => ctx.keys?.get_username?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
			};
			// A key belongs to one server, so options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { baseUrl, tenant, username, key } = inline ? options : stored;
			// A stored key without an address goes to the hosted service, so another address has to be stored with it.
			if (stored.key && !stored.tenant && options.tenant)
				throw new AuthMissingError('kestra', 'tenant');
			// A stored key without an address goes to the hosted service, so another address has to be stored with it.
			if (stored.key && !stored.username && options.username)
				throw new AuthMissingError('kestra', 'username');
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('kestra', 'base_url');
			if (tenant && /[^!-~]/.test(tenant))
				throw new AuthMissingError('kestra', 'tenant');
			if (username && /[^!-~]/.test(username))
				throw new AuthMissingError('kestra', 'username');
			if (!key || /[\u0000-\u001f\u007f]/.test(key))
				throw new AuthMissingError('kestra', 'api_key');
			return JSON.stringify({ baseUrl, tenant, username, key });
		},
	};
}
