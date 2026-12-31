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
import { CventSchema } from './schema';

export const cventAuthConfig = {
	api_key: { account: ['client_id', 'client_secret', 'region'] as const },
} as const satisfies PluginAuthConfig;

export type CventPluginOptions = {
	authType?: PickAuth<'api_key'>;
	clientId?: string;
	clientSecret?: string;
	region?: string;
	hooks?: CventPlugin<CventPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type CventContext = CorsairPluginContext<
	typeof CventSchema,
	CventPluginOptions,
	undefined,
	typeof cventAuthConfig
>;
export type CventBoundEndpoints = BindEndpoints<typeof endpoints>;
export type CventPlugin<T extends CventPluginOptions> = CorsairPlugin<
	'cvent',
	typeof CventSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof cventAuthConfig
>;

export { endpointSchemas as cventEndpointSchemas };
export {
	cventEndpointInputSchemas,
	cventEndpointOutputSchemas,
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

export function cvent<const T extends CventPluginOptions>(
	incoming: CventPluginOptions & T = {} as CventPluginOptions & T,
): CventPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'cvent',
		authConfig: cventAuthConfig,
		schema: CventSchema,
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
			ctx: KeyBuilderContext<CventPluginOptions, typeof cventAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			// Asked for together, so they come from one read of the account and belong to each other.
			const values = await Promise.all([
				storedValue(() => ctx.keys?.get_client_id?.()),
				storedValue(() => ctx.keys?.get_client_secret?.()),
				storedValue(() => ctx.keys?.get_region?.()),
			]);
			const stored = {
				clientId: values[0],
				clientSecret: values[1],
				region: values[2],
			};
			// Stored values and options are never mixed: options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { clientId, clientSecret, region } = inline ? options : stored;
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('cvent', 'client_id');
			if (!clientSecret || /[^!-~]/.test(clientSecret))
				throw new AuthMissingError('cvent', 'client_secret');
			if (region && /[^ -~]/.test(region))
				throw new AuthMissingError('cvent', 'region');
			return JSON.stringify({ clientId, clientSecret, region });
		},
	};
}
