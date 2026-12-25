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

import type { Credential } from './client';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { InflowSchema } from './schema';
export const inflowAuthConfig = {
	api_key: { account: ['company_id'] as const },
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type InflowPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	/** The company ID beside the API key in inFlow. */
	companyId?: string;
	hooks?: InflowPlugin<InflowPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type InflowContext = CorsairPluginContext<
	typeof InflowSchema,
	InflowPluginOptions,
	undefined,
	typeof inflowAuthConfig
>;
export type InflowBoundEndpoints = BindEndpoints<typeof endpoints>;

export type InflowPlugin<T extends InflowPluginOptions> = CorsairPlugin<
	'inflow',
	typeof InflowSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof inflowAuthConfig
>;

export { endpointSchemas as inflowEndpointSchemas };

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

const GUID = /[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}/i;

export function inflow<const T extends InflowPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: InflowPluginOptions & T = {} as InflowPluginOptions & T,
): InflowPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'inflow',
		authConfig: inflowAuthConfig,
		schema: InflowSchema,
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
			ctx: KeyBuilderContext<InflowPluginOptions, typeof inflowAuthConfig>,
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
				throw new AuthMissingError('inflow', 'api_key');
			// Someone can paste an address with the ID in it.
			const companyId = GUID.exec(
				(await stored(() => ctx.keys?.get_company_id?.())) ??
					(fallback ? options.companyId : undefined) ??
					'',
			)?.[0];
			if (!companyId) throw new AuthMissingError('inflow', 'company_id');
			const credential: Credential = { key, companyId };
			return JSON.stringify(credential);
		},
	};
}
