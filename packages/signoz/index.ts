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
import { SignozSchema } from './schema';
export const signozAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type SignozPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Signoz API key. A stored account key takes precedence. */
	key?: string;
	baseUrl?: string;
	hooks?: SignozPlugin<SignozPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SignozContext = CorsairPluginContext<
	typeof SignozSchema,
	SignozPluginOptions,
	undefined,
	typeof signozAuthConfig
>;
export type SignozBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SignozPlugin<T extends SignozPluginOptions> = CorsairPlugin<
	'signoz',
	typeof SignozSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof signozAuthConfig
>;

export { endpointSchemas as signozEndpointSchemas };
export {
	signozEndpointInputSchemas,
	signozEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function signoz<const T extends SignozPluginOptions>(
	incoming: SignozPluginOptions & T = {} as SignozPluginOptions & T,
): SignozPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'signoz',
		authConfig: signozAuthConfig,
		schema: SignozSchema,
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
			ctx: KeyBuilderContext<SignozPluginOptions, typeof signozAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';

			// The account manager coalesces concurrent reads into one account snapshot.
			const [storedKey, storedUrl] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_base_url?.()),
			]);
			const key = storedKey ?? (fallback ? options.key : undefined);
			const baseUrl = storedUrl ?? (fallback ? options.baseUrl : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('signoz', 'api_key');
			if (!baseUrl) throw new AuthMissingError('signoz', 'base_url');
			return JSON.stringify({ key, baseUrl });
		},
	};
}
