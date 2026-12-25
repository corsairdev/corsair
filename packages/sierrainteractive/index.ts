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
import { SierraInteractiveSchema } from './schema';
export const sierrainteractiveAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;
export type SierraInteractivePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: SierraInteractivePlugin<SierraInteractivePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type SierraInteractiveContext = CorsairPluginContext<
	typeof SierraInteractiveSchema,
	SierraInteractivePluginOptions,
	undefined,
	typeof sierrainteractiveAuthConfig
>;
export type SierraInteractiveBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SierraInteractivePlugin<T extends SierraInteractivePluginOptions> =
	CorsairPlugin<
		'sierrainteractive',
		typeof SierraInteractiveSchema,
		typeof endpoints,
		{},
		T,
		'api_key',
		typeof sierrainteractiveAuthConfig
	>;
export { endpointSchemas as sierrainteractiveEndpointSchemas };
export {
	sierrainteractiveEndpointInputSchemas,
	sierrainteractiveEndpointOutputSchemas,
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
export function sierrainteractive<
	const T extends SierraInteractivePluginOptions,
>(
	// Options are optional even when a narrower literal type is inferred.
	incoming: SierraInteractivePluginOptions &
		T = {} as SierraInteractivePluginOptions & T,
): SierraInteractivePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sierrainteractive',
		authConfig: sierrainteractiveAuthConfig,
		schema: SierraInteractiveSchema,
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
				SierraInteractivePluginOptions,
				typeof sierrainteractiveAuthConfig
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
				throw new AuthMissingError('sierrainteractive', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
