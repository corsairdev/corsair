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
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	servicetitanEndpointMeta,
	servicetitanEndpointSchemas,
	servicetitanEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ServiceTitanSchema } from './schema';
export const servicetitanAuthConfig = {
	api_key: { account: ['client_id', 'app_key', 'tenant_id', 'environment'] },
} as const satisfies PluginAuthConfig;

import { tokenCache } from './client';
export type ServiceTitanPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	clientId?: string;
	appKey?: string;
	tenantId?: string;
	environment?: 'production' | 'integration';

	hooks?: ServiceTitanPlugin<ServiceTitanPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof servicetitanEndpoints>;
};

export type ServiceTitanContext = CorsairPluginContext<
	typeof ServiceTitanSchema,
	ServiceTitanPluginOptions,
	undefined,
	typeof servicetitanAuthConfig
>;
export type ServiceTitanBoundEndpoints = BindEndpoints<
	typeof servicetitanEndpoints
>;
export type ServiceTitanPlugin<T extends ServiceTitanPluginOptions> =
	CorsairPlugin<
		'servicetitan',
		typeof ServiceTitanSchema,
		typeof servicetitanEndpoints,
		{},
		T,
		'api_key',
		typeof servicetitanAuthConfig
	>;
export { servicetitanEndpointSchemas };
export {
	servicetitanEndpointInputSchemas,
	servicetitanEndpointOutputSchemas,
} from './endpoints/types';

async function stored(
	read: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function servicetitan<const T extends ServiceTitanPluginOptions>(
	incoming: ServiceTitanPluginOptions & T = {} as ServiceTitanPluginOptions & T,
): ServiceTitanPlugin<T> {
	const acquire = tokenCache();
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'servicetitan',
		authConfig: servicetitanAuthConfig,
		schema: ServiceTitanSchema,
		options,
		hooks: options.hooks,
		endpoints: servicetitanEndpoints,
		webhooks: {},
		endpointMeta: servicetitanEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof servicetitanEndpoints
		>,
		endpointSchemas:
			servicetitanEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof servicetitanEndpoints
			>,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(([k]) => !Object.hasOwn(custom, k)),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				ServiceTitanPluginOptions,
				typeof servicetitanAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';

			// A saved connection and the factory defaults may identify different accounts.
			// Never complete a partial saved connection with fields from the other source.
			const saved = await Promise.all([
				stored(() => ctx.keys?.get_client_id?.()),
				stored(() => ctx.keys?.get_api_key?.()),
				stored(() => ctx.keys?.get_app_key?.()),
				stored(() => ctx.keys?.get_tenant_id?.()),
				stored(() => ctx.keys?.get_environment?.()),
			]);
			const [clientId, secret, appKey, tenant, environmentName] =
				fallback && saved.every((field) => field == null)
					? ([
							options.clientId,
							options.key,
							options.appKey,
							options.tenantId,
							options.environment,
						] as const)
					: saved;
			const environment = environmentName || 'production';
			if (
				!clientId ||
				!secret ||
				!appKey ||
				![clientId, secret, appKey].every((v) => /^[!-~]+$/.test(v)) ||
				!tenant ||
				!/^\d+$/.test(tenant) ||
				!['production', 'integration'].includes(environment)
			)
				throw new AuthMissingError('servicetitan', 'api_key');
			const integration = environment === 'integration';
			const credentials = { clientId, secret, appKey, tenant, integration };
			const token = await acquire(credentials, ctx.tenantId);
			const refreshContext = ctx as { _refreshAuth?: () => Promise<string> };
			refreshContext._refreshAuth = async () =>
				JSON.stringify({
					token: await acquire(credentials, ctx.tenantId, token),
					tenant,
					appKey,
					integration,
				});
			return JSON.stringify({ token, tenant, appKey, integration });
		},
	};
}
