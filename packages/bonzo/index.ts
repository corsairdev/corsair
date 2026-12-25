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
import { BonzoSchema } from './schema';

export const bonzoAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type BonzoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: BonzoPlugin<BonzoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type BonzoContext = CorsairPluginContext<
	typeof BonzoSchema,
	BonzoPluginOptions,
	undefined,
	typeof bonzoAuthConfig
>;
export type BonzoBoundEndpoints = BindEndpoints<typeof endpoints>;
export type BonzoPlugin<T extends BonzoPluginOptions> = CorsairPlugin<
	'bonzo',
	typeof BonzoSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof bonzoAuthConfig
>;

export { endpointSchemas as bonzoEndpointSchemas };
export {
	bonzoEndpointInputSchemas,
	bonzoEndpointOutputSchemas,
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

export function bonzo<const T extends BonzoPluginOptions>(
	incoming: BonzoPluginOptions & T = {} as BonzoPluginOptions & T,
): BonzoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'bonzo',
		authConfig: bonzoAuthConfig,
		schema: BonzoSchema,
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
			ctx: KeyBuilderContext<BonzoPluginOptions, typeof bonzoAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('bonzo', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
