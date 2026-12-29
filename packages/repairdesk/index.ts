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
import { RepairDeskSchema } from './schema';

export const repairdeskAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type RepairDeskPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: RepairDeskPlugin<RepairDeskPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type RepairDeskContext = CorsairPluginContext<
	typeof RepairDeskSchema,
	RepairDeskPluginOptions,
	undefined,
	typeof repairdeskAuthConfig
>;
export type RepairDeskBoundEndpoints = BindEndpoints<typeof endpoints>;
export type RepairDeskPlugin<T extends RepairDeskPluginOptions> = CorsairPlugin<
	'repairdesk',
	typeof RepairDeskSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof repairdeskAuthConfig
>;

export { endpointSchemas as repairdeskEndpointSchemas };
export {
	repairdeskEndpointInputSchemas,
	repairdeskEndpointOutputSchemas,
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

export function repairdesk<const T extends RepairDeskPluginOptions>(
	incoming: RepairDeskPluginOptions & T = {} as RepairDeskPluginOptions & T,
): RepairDeskPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'repairdesk',
		authConfig: repairdeskAuthConfig,
		schema: RepairDeskSchema,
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
			ctx: KeyBuilderContext<
				RepairDeskPluginOptions,
				typeof repairdeskAuthConfig
			>,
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
				throw new AuthMissingError('repairdesk', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
