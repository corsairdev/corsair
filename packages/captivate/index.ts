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
import { CaptivateSchema } from './schema';
export const captivateAuthConfig = {
	api_key: { account: ['user_id'] as const },
} as const satisfies PluginAuthConfig;

export type CaptivatePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	userId?: string;

	hooks?: CaptivatePlugin<CaptivatePluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type CaptivateContext = CorsairPluginContext<
	typeof CaptivateSchema,
	CaptivatePluginOptions,
	undefined,
	typeof captivateAuthConfig
>;
export type CaptivateBoundEndpoints = BindEndpoints<typeof endpoints>;
export type CaptivatePlugin<T extends CaptivatePluginOptions> = CorsairPlugin<
	'captivate',
	typeof CaptivateSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof captivateAuthConfig
>;

export { endpointSchemas as captivateEndpointSchemas };
export {
	captivateEndpointInputSchemas,
	captivateEndpointOutputSchemas,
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

export function captivate<const T extends CaptivatePluginOptions>(
	incoming: CaptivatePluginOptions & T = {} as CaptivatePluginOptions & T,
): CaptivatePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'captivate',
		authConfig: captivateAuthConfig,
		schema: CaptivateSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},

		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		pluginWebhookMatcher: () => false,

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
				CaptivatePluginOptions,
				typeof captivateAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('captivate', 'api_key');
			const userId =
				(await storedValue(() => ctx.keys?.get_user_id?.())) ??
				(fallback ? options.userId : undefined);
			if (!userId || /[^!-~]/.test(userId))
				throw new AuthMissingError('captivate', 'user_id');
			return JSON.stringify({ key, userId });
		},
	};
}
