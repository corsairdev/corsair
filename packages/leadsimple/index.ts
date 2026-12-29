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
import { LeadsimpleSchema } from './schema';
export const leadsimpleAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type LeadsimplePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: LeadsimplePlugin<LeadsimplePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type LeadsimpleContext = CorsairPluginContext<
	typeof LeadsimpleSchema,
	LeadsimplePluginOptions,
	undefined,
	typeof leadsimpleAuthConfig
>;
export type LeadsimpleBoundEndpoints = BindEndpoints<typeof endpoints>;

export type LeadsimplePlugin<T extends LeadsimplePluginOptions> = CorsairPlugin<
	'leadsimple',
	typeof LeadsimpleSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof leadsimpleAuthConfig
>;

export { endpointSchemas as leadsimpleEndpointSchemas };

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

export function leadsimple<const T extends LeadsimplePluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: LeadsimplePluginOptions & T = {} as LeadsimplePluginOptions & T,
): LeadsimplePlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'leadsimple',
		authConfig: leadsimpleAuthConfig,
		schema: LeadsimpleSchema,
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
				LeadsimplePluginOptions,
				typeof leadsimpleAuthConfig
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
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('leadsimple', 'api_key');
			return key;
		},
	};
}
