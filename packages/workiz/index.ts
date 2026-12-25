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
import { WorkizSchema } from './schema';
export const workizAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;
export type WorkizPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: WorkizPlugin<WorkizPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type WorkizContext = CorsairPluginContext<
	typeof WorkizSchema,
	WorkizPluginOptions,
	undefined,
	typeof workizAuthConfig
>;
export type WorkizBoundEndpoints = BindEndpoints<typeof endpoints>;
export type WorkizPlugin<T extends WorkizPluginOptions> = CorsairPlugin<
	'workiz',
	typeof WorkizSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof workizAuthConfig
>;
export { endpointSchemas as workizEndpointSchemas };
export {
	workizEndpointInputSchemas,
	workizEndpointOutputSchemas,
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
export function workiz<const T extends WorkizPluginOptions>(
	// Options are optional even when a narrower literal type is inferred.
	incoming: WorkizPluginOptions & T = {} as WorkizPluginOptions & T,
): WorkizPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'workiz',
		authConfig: workizAuthConfig,
		schema: WorkizSchema,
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
			ctx: KeyBuilderContext<WorkizPluginOptions, typeof workizAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('workiz', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
