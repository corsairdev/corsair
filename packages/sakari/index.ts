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
import { SakariSchema } from './schema';

export const sakariAuthConfig = {
	api_key: { account: ['client_id', 'account_id'] as const },
} as const satisfies PluginAuthConfig;

export type SakariPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	clientId?: string;
	accountId?: string;
	hooks?: SakariPlugin<SakariPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SakariContext = CorsairPluginContext<
	typeof SakariSchema,
	SakariPluginOptions,
	undefined,
	typeof sakariAuthConfig
>;
export type SakariBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SakariPlugin<T extends SakariPluginOptions> = CorsairPlugin<
	'sakari',
	typeof SakariSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof sakariAuthConfig
>;

export { endpointSchemas as sakariEndpointSchemas };
export {
	sakariEndpointInputSchemas,
	sakariEndpointOutputSchemas,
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

export function sakari<const T extends SakariPluginOptions>(
	incoming: SakariPluginOptions & T = {} as SakariPluginOptions & T,
): SakariPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sakari',
		authConfig: sakariAuthConfig,
		schema: SakariSchema,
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
			ctx: KeyBuilderContext<SakariPluginOptions, typeof sakariAuthConfig>,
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
				throw new AuthMissingError('sakari', 'api_key');
			const clientId =
				(await storedValue(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId : undefined);
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('sakari', 'client_id');
			const accountId =
				(await storedValue(() => ctx.keys?.get_account_id?.())) ??
				(fallback ? options.accountId : undefined);
			if (accountId && /[^!-~]/.test(accountId))
				throw new AuthMissingError('sakari', 'account_id');
			return JSON.stringify({ key, clientId, accountId });
		},
	};
}
