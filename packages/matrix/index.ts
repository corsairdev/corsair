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
import { MatrixSchema } from './schema';

export const matrixAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type MatrixPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Access token of a Matrix account. */
	key?: string;
	/** Address of the homeserver. */
	baseUrl?: string;
	hooks?: MatrixPlugin<MatrixPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type MatrixContext = CorsairPluginContext<
	typeof MatrixSchema,
	MatrixPluginOptions,
	undefined,
	typeof matrixAuthConfig
>;
export type MatrixBoundEndpoints = BindEndpoints<typeof endpoints>;
export type MatrixPlugin<T extends MatrixPluginOptions> = CorsairPlugin<
	'matrix',
	typeof MatrixSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof matrixAuthConfig
>;

export { endpointSchemas as matrixEndpointSchemas };
export {
	matrixEndpointInputSchemas,
	matrixEndpointOutputSchemas,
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

export function matrix<const T extends MatrixPluginOptions>(
	incoming: MatrixPluginOptions & T = {} as MatrixPluginOptions & T,
): MatrixPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'matrix',
		authConfig: matrixAuthConfig,
		schema: MatrixSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},
		pluginWebhookMatcher: () => false,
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
			ctx: KeyBuilderContext<MatrixPluginOptions, typeof matrixAuthConfig>,
			source,
		) => {
			// Options belong to the default connection only, never to another account.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			// Stored credentials are used together or not at all. Half of them is never completed from the options.
			const stored = {
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
				baseUrl: await storedValue(() => ctx.keys?.get_base_url?.()),
			};
			const given: Partial<Record<keyof typeof stored, string>> = Object.values(
				stored,
			).some(Boolean)
				? stored
				: fallback
					? options
					: {};
			const { key } = given;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('matrix', 'api_key');
			const { baseUrl } = given;
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('matrix', 'base_url');
			return JSON.stringify({ key, baseUrl });
		},
	};
}
