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
import { PublerSchema } from './schema';
export const publerAuthConfig = {
	api_key: { account: ['workspace_id'] as const },
} as const satisfies PluginAuthConfig;

export type PublerPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	workspaceId?: string;

	hooks?: PublerPlugin<PublerPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PublerContext = CorsairPluginContext<
	typeof PublerSchema,
	PublerPluginOptions,
	undefined,
	typeof publerAuthConfig
>;
export type PublerBoundEndpoints = BindEndpoints<typeof endpoints>;
export type PublerPlugin<T extends PublerPluginOptions> = CorsairPlugin<
	'publer',
	typeof PublerSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof publerAuthConfig
>;

export { endpointSchemas as publerEndpointSchemas };
export {
	publerEndpointInputSchemas,
	publerEndpointOutputSchemas,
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

export function publer<const T extends PublerPluginOptions>(
	incoming: PublerPluginOptions & T = {} as PublerPluginOptions & T,
): PublerPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'publer',
		authConfig: publerAuthConfig,
		schema: PublerSchema,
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
			ctx: KeyBuilderContext<PublerPluginOptions, typeof publerAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('publer', 'api_key');
			const workspaceId =
				(await storedValue(() => ctx.keys?.get_workspace_id?.())) ??
				(fallback ? options.workspaceId : undefined);
			if (workspaceId && /[^!-~]/.test(workspaceId))
				throw new AuthMissingError('publer', 'workspace_id');
			return JSON.stringify({ key, workspaceId });
		},
	};
}
