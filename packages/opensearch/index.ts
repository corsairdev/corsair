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
import { endpointMeta, endpointSchemas, endpoints } from './endpoints/index.js';
import { errorHandlers } from './error-handlers.js';
import { OpensearchSchema } from './schema';
import { serverUrl } from './server.js';
export const opensearchAuthConfig = {
	api_key: { account: ['server_url', 'username', 'scheme'] },
} as const satisfies PluginAuthConfig;

export type OpensearchPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	serverUrl?: string;
	username?: string;
	scheme?: string;
	hooks?: OpensearchPlugin<OpensearchPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

// Keep the emitted declaration resolvable by NodeNext consumers.
type DatabaseSchema = typeof import('./schema/index.js').OpensearchSchema;
export type OpensearchContext = CorsairPluginContext<
	DatabaseSchema,
	OpensearchPluginOptions,
	undefined,
	typeof opensearchAuthConfig
>;
export type OpensearchBoundEndpoints = BindEndpoints<typeof endpoints>;
export type OpensearchPlugin<T extends OpensearchPluginOptions> = CorsairPlugin<
	'opensearch',
	DatabaseSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof opensearchAuthConfig
>;

export { endpointSchemas as opensearchEndpointSchemas };
export {
	opensearchEndpointInputSchemas,
	opensearchEndpointOutputSchemas,
} from './endpoints/types.js';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function opensearch<const T extends OpensearchPluginOptions>(
	incoming: OpensearchPluginOptions & T = {} as OpensearchPluginOptions & T,
): OpensearchPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'opensearch',
		authConfig: opensearchAuthConfig,
		schema: OpensearchSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},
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
				OpensearchPluginOptions,
				typeof opensearchAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = await storedValue(() => ctx.keys?.get_api_key?.());
			const site = await storedValue(() => ctx.keys?.get_server_url?.());
			// A site and its credentials form one unit. Never fill gaps from another connection.
			const local = fallback && !stored && !site;
			const key = local ? options.key : stored;
			const host = local ? options.serverUrl : site;
			if (!host) throw new AuthMissingError('opensearch', 'server_url');
			const server = serverUrl(host);
			const username =
				(await storedValue(() => ctx.keys?.get_username?.())) ??
				(local ? options.username : undefined);
			const supplied =
				(await storedValue(() => ctx.keys?.get_scheme?.())) ??
				(local ? options.scheme : undefined) ??
				(username ? 'Basic' : 'ApiKey');
			const scheme =
				new Map([
					['basic', 'Basic'],
					['bearer', 'Bearer'],
					['jwt', 'Bearer'],
					['apikey', 'ApiKey'],
				]).get(supplied.toLowerCase()) ?? '';
			if (!key?.trim() || /[\x00-\x1f\x7f]/.test(key))
				throw new AuthMissingError('opensearch', 'api_key');
			if (scheme === 'Basic') {
				if (!username?.trim() || /[:\x00-\x1f\x7f]/.test(username))
					throw new AuthMissingError('opensearch', 'username');
				return JSON.stringify({
					server,
					authorization:
						'Basic ' + Buffer.from(username + ':' + key).toString('base64'),
				});
			}
			if (username || !['ApiKey', 'Bearer'].includes(scheme))
				throw new Error(
					'Use Basic with a username, or ApiKey or Bearer without a username.',
				);
			if (!/^[!-~]+$/.test(key))
				throw new AuthMissingError('opensearch', 'api_key');
			return JSON.stringify({ server, authorization: scheme + ' ' + key });
		},
	};
}
