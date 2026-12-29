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
import { OpenobserveSchema } from './schema';

export const openobserveAuthConfig = {
	api_key: { account: ['base_url', 'organization', 'email'] as const },
} as const satisfies PluginAuthConfig;

export type OpenobservePluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	organization?: string;
	email?: string;
	key?: string;
	hooks?: OpenobservePlugin<OpenobservePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type OpenobserveContext = CorsairPluginContext<
	typeof OpenobserveSchema,
	OpenobservePluginOptions,
	undefined,
	typeof openobserveAuthConfig
>;
export type OpenobserveBoundEndpoints = BindEndpoints<typeof endpoints>;
export type OpenobservePlugin<T extends OpenobservePluginOptions> =
	CorsairPlugin<
		'openobserve',
		typeof OpenobserveSchema,
		typeof endpoints,
		never,
		T,
		'api_key',
		typeof openobserveAuthConfig
	>;

export { endpointSchemas as openobserveEndpointSchemas };
export {
	openobserveEndpointInputSchemas,
	openobserveEndpointOutputSchemas,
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

export function openobserve<const T extends OpenobservePluginOptions>(
	incoming: OpenobservePluginOptions & T = {} as OpenobservePluginOptions & T,
): OpenobservePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'openobserve',
		authConfig: openobserveAuthConfig,
		schema: OpenobserveSchema,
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
				OpenobservePluginOptions,
				typeof openobserveAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = {
				baseUrl: await storedValue(() => ctx.keys?.get_base_url?.()),
				organization: await storedValue(() => ctx.keys?.get_organization?.()),
				email: await storedValue(() => ctx.keys?.get_email?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
			};
			// A key belongs to one server, so options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { baseUrl, organization, email, key } = inline ? options : stored;
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('openobserve', 'base_url');
			if (!organization || /[^!-~]/.test(organization))
				throw new AuthMissingError('openobserve', 'organization');
			if (!email || /[^!-~]/.test(email))
				throw new AuthMissingError('openobserve', 'email');
			if (!key || /[\u0000-\u001f\u007f]/.test(key))
				throw new AuthMissingError('openobserve', 'api_key');
			return JSON.stringify({ baseUrl, organization, email, key });
		},
	};
}
