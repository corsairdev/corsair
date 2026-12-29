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
import { credentials } from './client';
import {
	copernicusEndpointMeta,
	copernicusEndpointSchemas,
	copernicusEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { CopernicusSchema } from './schema';

export { copernicusEndpointSchemas };
export type {
	CopernicusEndpointInputs,
	CopernicusEndpointOutputs,
} from './endpoints/types';
export {
	CopernicusEndpointInputSchemas,
	CopernicusEndpointOutputSchemas,
} from './endpoints/types';

export const copernicusAuthConfig = {
	api_key: { account: ['client_id'] },
} as const satisfies PluginAuthConfig;

export type CopernicusPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Client secret and client ID of an OAuth client, for the implicit default account. */
	key?: string;
	clientId?: string;
	hooks?: CopernicusPlugin<CopernicusPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof copernicusEndpoints>;
};
export type CopernicusContext = CorsairPluginContext<
	typeof CopernicusSchema,
	CopernicusPluginOptions,
	undefined,
	typeof copernicusAuthConfig
>;
export type CopernicusBoundEndpoints = BindEndpoints<
	typeof copernicusEndpoints
>;
export type CopernicusPlugin<T extends CopernicusPluginOptions> = CorsairPlugin<
	'copernicus',
	typeof CopernicusSchema,
	typeof copernicusEndpoints,
	{},
	T,
	'api_key',
	typeof copernicusAuthConfig
>;

type KeyContext = KeyBuilderContext<
	CopernicusPluginOptions,
	typeof copernicusAuthConfig
>;

async function clientKey(ctx: KeyContext) {
	let saved: (string | null | undefined)[] = [];
	try {
		if (ctx.keys)
			saved = await Promise.all([
				ctx.keys.get_client_id(),
				ctx.keys.get_api_key(),
			]);
	} catch (error) {
		if (!(error instanceof Error && /no dek found/i.test(error.message)))
			throw error;
	}
	// A half-configured account must never pick up another account's secret.
	if (
		!saved.some(Boolean) &&
		ctx.tenantId === 'default' &&
		ctx.hasExplicitAccount === false
	)
		saved = [ctx.options.clientId, ctx.options.key];
	const [clientId, clientSecret] = saved;
	const client = credentials.safeParse({ clientId, clientSecret });
	// Search needs no account. Operations that do raise AuthMissingError when they're called.
	return JSON.stringify(client.success ? client.data : {});
}

export function copernicus<const T extends CopernicusPluginOptions>(
	incoming: CopernicusPluginOptions & T = {} as CopernicusPluginOptions & T,
): CopernicusPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	return {
		id: 'copernicus',
		options,
		authConfig: copernicusAuthConfig,
		schema: CopernicusSchema,
		hooks: options.hooks,
		endpoints: copernicusEndpoints,
		endpointMeta: copernicusEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof copernicusEndpoints
		>,
		endpointSchemas:
			copernicusEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof copernicusEndpoints
			>,
		webhooks: {},
		pluginWebhookMatcher: () => false,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: KeyContext, source) =>
			source === 'endpoint' ? clientKey(ctx) : '',
	};
}
