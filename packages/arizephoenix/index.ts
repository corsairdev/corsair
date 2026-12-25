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
import { ArizephoenixSchema } from './schema';

export const arizephoenixAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type ArizephoenixPluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	key?: string;
	hooks?: ArizephoenixPlugin<ArizephoenixPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ArizephoenixContext = CorsairPluginContext<
	typeof ArizephoenixSchema,
	ArizephoenixPluginOptions,
	undefined,
	typeof arizephoenixAuthConfig
>;
export type ArizephoenixBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ArizephoenixPlugin<T extends ArizephoenixPluginOptions> =
	CorsairPlugin<
		'arizephoenix',
		typeof ArizephoenixSchema,
		typeof endpoints,
		never,
		T,
		'api_key',
		typeof arizephoenixAuthConfig
	>;

export { endpointSchemas as arizephoenixEndpointSchemas };
export {
	arizephoenixEndpointInputSchemas,
	arizephoenixEndpointOutputSchemas,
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

export function arizephoenix<const T extends ArizephoenixPluginOptions>(
	incoming: ArizephoenixPluginOptions & T = {} as ArizephoenixPluginOptions & T,
): ArizephoenixPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'arizephoenix',
		authConfig: arizephoenixAuthConfig,
		schema: ArizephoenixSchema,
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
				ArizephoenixPluginOptions,
				typeof arizephoenixAuthConfig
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
			};
			// A key belongs to one server, so options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { baseUrl, key } = inline ? options : stored;
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('arizephoenix', 'base_url');
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('arizephoenix', 'api_key');
			return JSON.stringify({ baseUrl, key });
		},
	};
}
