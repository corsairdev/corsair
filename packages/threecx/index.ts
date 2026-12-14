import type {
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
import { z } from 'zod';
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { ThreecxSchema } from './schema';

const authConfig = {
	api_key: {
		account: ['client_id', 'base_url'] as const,
	},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends ThreecxOptions> = CorsairPlugin<
	'threecx',
	typeof ThreecxSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;

export type ThreecxOptions = {
	authType?: PickAuth<'api_key'>;
	/** 3CX API key for the default tenant. */
	key?: string;
	clientId?: string;
	baseUrl?: string;
	hooks?: Plugin<ThreecxOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type ThreecxContext = CorsairPluginContext<
	typeof ThreecxSchema,
	ThreecxOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<ThreecxOptions, typeof authConfig>;

export { ThreecxSchema, endpointSchemas as threecxEndpointSchemas };
export type {
	ThreecxEndpointInputs,
	ThreecxEndpointOutputs,
	ThreecxOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function threecx<const T extends ThreecxOptions>(
	incoming: ThreecxOptions & T = {} as ThreecxOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'threecx',
		options,
		schema: ThreecxSchema,
		authConfig,
		hooks: options.hooks,
		endpoints,
		endpointSchemas,
		endpointMeta,
		webhooks: {},
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(custom, name),
				),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source !== 'endpoint') return '';
			const baseUrl =
				(await readStored(() => ctx.keys?.get_base_url())) ||
				(defaultTenant ? options.baseUrl : undefined);
			if (!baseUrl) throw new AuthMissingError('threecx', 'api_key');
			if (!z.url({ protocol: /^https$/ }).safeParse(baseUrl).success)
				throw new Error('Configure the 3CX PBX HTTPS origin.');
			const url = new URL(baseUrl);
			if (
				url.username ||
				url.password ||
				url.pathname !== '/' ||
				url.search ||
				url.hash
			)
				throw new Error(
					'Configure the 3CX PBX origin without credentials, path, query, or fragment.',
				);
			const optionOrigin = options.baseUrl ? URL.parse(options.baseUrl) : null;
			const allowFallback =
				defaultTenant && optionOrigin?.origin === url.origin;
			const key =
				(await readStored(() => ctx.keys?.get_api_key())) ||
				(allowFallback ? options.key : undefined);
			const clientId =
				(await readStored(() => ctx.keys?.get_client_id())) ||
				(allowFallback ? options.clientId : undefined);
			if (!key || !clientId) throw new AuthMissingError('threecx', 'api_key');
			return JSON.stringify({ key, clientId, origin: url.origin });
		},
	};
}
