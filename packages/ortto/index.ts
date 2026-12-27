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
import { OrttoSchema } from './schema';

export const orttoAuthConfig = {
	api_key: { account: ['region'] as const },
} as const satisfies PluginAuthConfig;

export type OrttoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	region?: string;
	hooks?: OrttoPlugin<OrttoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type OrttoContext = CorsairPluginContext<
	typeof OrttoSchema,
	OrttoPluginOptions,
	undefined,
	typeof orttoAuthConfig
>;
export type OrttoBoundEndpoints = BindEndpoints<typeof endpoints>;
export type OrttoPlugin<T extends OrttoPluginOptions> = CorsairPlugin<
	'ortto',
	typeof OrttoSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof orttoAuthConfig
>;

export { endpointSchemas as orttoEndpointSchemas };
export {
	orttoEndpointInputSchemas,
	orttoEndpointOutputSchemas,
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

export function ortto<const T extends OrttoPluginOptions>(
	incoming: OrttoPluginOptions & T = {} as OrttoPluginOptions & T,
): OrttoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ortto',
		authConfig: orttoAuthConfig,
		schema: OrttoSchema,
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
			ctx: KeyBuilderContext<OrttoPluginOptions, typeof orttoAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = {
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
				region: await storedValue(() => ctx.keys?.get_region?.()),
			};
			// Stored values and options are never mixed: options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { key, region: given } = inline ? options : stored;
			const region = given?.trim();
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('ortto', 'api_key');
			if (region && /[^!-~]/.test(region))
				throw new AuthMissingError('ortto', 'region');
			return JSON.stringify({ key, region });
		},
	};
}
