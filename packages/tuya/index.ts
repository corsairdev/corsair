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
import { credentials, isPersonalKey } from './client';
import {
	tuyaEndpointMeta,
	tuyaEndpointSchemas,
	tuyaEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TuyaSchema } from './schema';

export { tuyaEndpointSchemas };
export type {
	TuyaEndpointInputs,
	TuyaEndpointOutputs,
} from './endpoints/types';
export {
	TuyaEndpointInputSchemas,
	TuyaEndpointOutputSchemas,
} from './endpoints/types';

export const tuyaAuthConfig = {
	api_key: { account: ['client_id', 'region'] },
} as const satisfies PluginAuthConfig;

export type TuyaPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * Credentials for the implicit default account: a personal key from tuya.ai on
	 * its own, or a project's Access Secret with its Access ID and data center.
	 */
	key?: string;
	clientId?: string;
	region?: string;
	hooks?: TuyaPlugin<TuyaPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof tuyaEndpoints>;
};
export type TuyaContext = CorsairPluginContext<
	typeof TuyaSchema,
	TuyaPluginOptions,
	undefined,
	typeof tuyaAuthConfig
>;
export type TuyaBoundEndpoints = BindEndpoints<typeof tuyaEndpoints>;
export type TuyaPlugin<T extends TuyaPluginOptions> = CorsairPlugin<
	'tuya',
	typeof TuyaSchema,
	typeof tuyaEndpoints,
	{},
	T,
	'api_key',
	typeof tuyaAuthConfig
>;

type KeyContext = KeyBuilderContext<TuyaPluginOptions, typeof tuyaAuthConfig>;

async function resolveKey(ctx: KeyContext) {
	let saved: (string | null | undefined)[] = [];
	try {
		if (ctx.keys)
			saved = await Promise.all([
				ctx.keys.get_api_key(),
				ctx.keys.get_client_id(),
				ctx.keys.get_region(),
			]);
	} catch (error) {
		if (!(error instanceof Error && /no dek found/i.test(error.message)))
			throw error;
	}
	// A partially configured project must never inherit another project's secret or region.
	if (
		!saved.some(Boolean) &&
		ctx.tenantId === 'default' &&
		ctx.hasExplicitAccount === false
	) {
		saved = [ctx.options.key, ctx.options.clientId, ctx.options.region];
	}
	const [secret, clientId, region] = saved;
	// A personal key names its own data center. An Access ID or region left from an
	// earlier project has nothing to do with it.
	if (secret && isPersonalKey(secret.trim())) return secret.trim();
	const project = credentials.safeParse({ secret, clientId, region });
	if (!project.success)
		throw new AuthMissingError(
			'tuya',
			'api_key',
			secret
				? '[auth-missing:tuya:api_key] A Tuya project needs its Access Secret, Access ID and data center. A personal key from tuya.ai starts with "sk-" and needs nothing else.'
				: undefined,
		);
	return JSON.stringify(project.data);
}

export function tuya<const T extends TuyaPluginOptions>(
	incoming: TuyaPluginOptions & T = {} as TuyaPluginOptions & T,
): TuyaPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	return {
		id: 'tuya',
		options,
		authConfig: tuyaAuthConfig,
		schema: TuyaSchema,
		hooks: options.hooks,
		endpoints: tuyaEndpoints,
		endpointMeta: tuyaEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof tuyaEndpoints
		>,
		endpointSchemas:
			tuyaEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof tuyaEndpoints
			>,
		webhooks: {},
		pluginWebhookMatcher: () => false,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: KeyContext, source) =>
			source === 'endpoint' ? resolveKey(ctx) : '',
	};
}
