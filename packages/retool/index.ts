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

import { server } from './address';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { RetoolSchema } from './schema';
export const retoolAuthConfig = {
	api_key: { account: ['base_url'] },
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type RetoolPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	/** The address you open Retool at, such as https://acme.retool.com. */
	baseUrl?: string;

	hooks?: RetoolPlugin<RetoolPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type RetoolContext = CorsairPluginContext<
	typeof RetoolSchema,
	RetoolPluginOptions,
	undefined,
	typeof retoolAuthConfig
>;
export type RetoolBoundEndpoints = BindEndpoints<typeof endpoints>;

export type RetoolPlugin<T extends RetoolPluginOptions> = CorsairPlugin<
	'retool',
	typeof RetoolSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof retoolAuthConfig
>;

export { endpointSchemas as retoolEndpointSchemas };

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

export function retool<const T extends RetoolPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: RetoolPluginOptions & T = {} as RetoolPluginOptions & T,
): RetoolPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'retool',
		authConfig: retoolAuthConfig,
		schema: RetoolSchema,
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
			ctx: KeyBuilderContext<RetoolPluginOptions, typeof retoolAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup. A stored value always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const saved = {
				key: await stored(() => ctx.keys?.get_api_key?.()),
				address: await stored(() => ctx.keys?.get_base_url?.()),
			};
			// The token goes to the address, so the two are never taken from different places.
			const { key, address } =
				fallback && !saved.key && !saved.address
					? { key: options.key, address: options.baseUrl }
					: saved;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('retool', 'api_key');
			if (!address) throw new AuthMissingError('retool', 'base_url');
			return JSON.stringify({ key, base_url: server(address) });
		},
	};
}
