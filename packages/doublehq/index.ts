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
import { DoubleHqSchema } from './schema';

export const doublehqAuthConfig = {
	api_key: { account: ['client_id', 'client_secret'] as const },
} as const satisfies PluginAuthConfig;

export type DoubleHqPluginOptions = {
	authType?: PickAuth<'api_key'>;
	clientId?: string;
	clientSecret?: string;
	hooks?: DoubleHqPlugin<DoubleHqPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type DoubleHqContext = CorsairPluginContext<
	typeof DoubleHqSchema,
	DoubleHqPluginOptions,
	undefined,
	typeof doublehqAuthConfig
>;
export type DoubleHqBoundEndpoints = BindEndpoints<typeof endpoints>;
export type DoubleHqPlugin<T extends DoubleHqPluginOptions> = CorsairPlugin<
	'doublehq',
	typeof DoubleHqSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof doublehqAuthConfig
>;

export { endpointSchemas as doublehqEndpointSchemas };
export {
	doublehqEndpointInputSchemas,
	doublehqEndpointOutputSchemas,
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

export function doublehq<const T extends DoubleHqPluginOptions>(
	incoming: DoubleHqPluginOptions & T = {} as DoubleHqPluginOptions & T,
): DoubleHqPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'doublehq',
		authConfig: doublehqAuthConfig,
		schema: DoubleHqSchema,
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
			ctx: KeyBuilderContext<DoubleHqPluginOptions, typeof doublehqAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = {
				clientId: await storedValue(() => ctx.keys?.get_client_id?.()),
				clientSecret: await storedValue(() => ctx.keys?.get_client_secret?.()),
			};
			// Stored values and options are never mixed: options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { clientId, clientSecret } = inline ? options : stored;
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('doublehq', 'client_id');
			if (!clientSecret || /[^!-~]/.test(clientSecret))
				throw new AuthMissingError('doublehq', 'client_secret');
			return JSON.stringify({ clientId, clientSecret });
		},
	};
}
