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
import { BentoSchema } from './schema';

export const bentoAuthConfig = {
	api_key: { account: ['publishable_key', 'secret_key', 'site_uuid'] as const },
} as const satisfies PluginAuthConfig;

export type BentoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	publishableKey?: string;
	secretKey?: string;
	siteUuid?: string;
	hooks?: BentoPlugin<BentoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type BentoContext = CorsairPluginContext<
	typeof BentoSchema,
	BentoPluginOptions,
	undefined,
	typeof bentoAuthConfig
>;
export type BentoBoundEndpoints = BindEndpoints<typeof endpoints>;
export type BentoPlugin<T extends BentoPluginOptions> = CorsairPlugin<
	'bento',
	typeof BentoSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof bentoAuthConfig
>;

export { endpointSchemas as bentoEndpointSchemas };
export {
	bentoEndpointInputSchemas,
	bentoEndpointOutputSchemas,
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

export function bento<const T extends BentoPluginOptions>(
	incoming: BentoPluginOptions & T = {} as BentoPluginOptions & T,
): BentoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'bento',
		authConfig: bentoAuthConfig,
		schema: BentoSchema,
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
			ctx: KeyBuilderContext<BentoPluginOptions, typeof bentoAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const publishableKey =
				(await storedValue(() => ctx.keys?.get_publishable_key?.())) ??
				(fallback ? options.publishableKey : undefined);
			if (!publishableKey || /[^!-~]/.test(publishableKey))
				throw new AuthMissingError('bento', 'publishable_key');
			const secretKey =
				(await storedValue(() => ctx.keys?.get_secret_key?.())) ??
				(fallback ? options.secretKey : undefined);
			if (!secretKey || /[^!-~]/.test(secretKey))
				throw new AuthMissingError('bento', 'secret_key');
			const siteUuid =
				(await storedValue(() => ctx.keys?.get_site_uuid?.())) ??
				(fallback ? options.siteUuid : undefined);
			if (!siteUuid || /[^!-~]/.test(siteUuid))
				throw new AuthMissingError('bento', 'site_uuid');
			return JSON.stringify({ publishableKey, secretKey, siteUuid });
		},
	};
}
