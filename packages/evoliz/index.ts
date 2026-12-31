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
import { EvolizSchema } from './schema';

export const evolizAuthConfig = {
	api_key: { account: ['public_key', 'secret_key', 'company_id'] as const },
} as const satisfies PluginAuthConfig;

export type EvolizPluginOptions = {
	authType?: PickAuth<'api_key'>;
	publicKey?: string;
	secretKey?: string;
	companyId?: string;
	hooks?: EvolizPlugin<EvolizPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type EvolizContext = CorsairPluginContext<
	typeof EvolizSchema,
	EvolizPluginOptions,
	undefined,
	typeof evolizAuthConfig
>;
export type EvolizBoundEndpoints = BindEndpoints<typeof endpoints>;
export type EvolizPlugin<T extends EvolizPluginOptions> = CorsairPlugin<
	'evoliz',
	typeof EvolizSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof evolizAuthConfig
>;

export { endpointSchemas as evolizEndpointSchemas };
export {
	evolizEndpointInputSchemas,
	evolizEndpointOutputSchemas,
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

export function evoliz<const T extends EvolizPluginOptions>(
	incoming: EvolizPluginOptions & T = {} as EvolizPluginOptions & T,
): EvolizPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'evoliz',
		authConfig: evolizAuthConfig,
		schema: EvolizSchema,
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
			ctx: KeyBuilderContext<EvolizPluginOptions, typeof evolizAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = {
				publicKey: await storedValue(() => ctx.keys?.get_public_key?.()),
				secretKey: await storedValue(() => ctx.keys?.get_secret_key?.()),
				companyId: await storedValue(() => ctx.keys?.get_company_id?.()),
			};
			// Stored values and options are never mixed: options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { publicKey, secretKey, companyId } = inline ? options : stored;
			// Without the number the keys would work on another company than the one set in the options, so it has to be stored with them.
			if (!inline && fallback && !stored.companyId && options.companyId)
				throw new AuthMissingError('evoliz', 'company_id');
			if (!publicKey || /[^!-~]/.test(publicKey))
				throw new AuthMissingError('evoliz', 'public_key');
			if (!secretKey || /[^!-~]/.test(secretKey))
				throw new AuthMissingError('evoliz', 'secret_key');
			if (companyId && /[^!-~]/.test(companyId))
				throw new AuthMissingError('evoliz', 'company_id');
			return JSON.stringify({ publicKey, secretKey, companyId });
		},
	};
}
