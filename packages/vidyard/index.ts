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

import {
	vidyardEndpointMeta,
	vidyardEndpointSchemas,
	vidyardEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { VidyardSchema } from './schema';

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (!(error instanceof Error && /no dek found/i.test(error.message)))
			throw error;
	}
}

export const vidyardAuthConfig = {
	api_key: { account: [] },
} as const satisfies PluginAuthConfig;
export type VidyardPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: VidyardPlugin<VidyardPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof vidyardEndpoints>;
};

export type VidyardContext = CorsairPluginContext<
	typeof VidyardSchema,
	VidyardPluginOptions,
	undefined,
	typeof vidyardAuthConfig
>;
export type VidyardBoundEndpoints = BindEndpoints<typeof vidyardEndpoints>;

export type VidyardPlugin<T extends VidyardPluginOptions> = CorsairPlugin<
	'vidyard',
	typeof VidyardSchema,
	typeof vidyardEndpoints,
	{},
	T,
	'api_key',
	typeof vidyardAuthConfig
>;

export { vidyardEndpointSchemas };

export function vidyard<const T extends VidyardPluginOptions>(
	incoming: VidyardPluginOptions & T = {} as VidyardPluginOptions & T,
): VidyardPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'vidyard',
		authConfig: vidyardAuthConfig,

		schema: VidyardSchema,
		options,
		hooks: options.hooks,
		endpoints: vidyardEndpoints,
		webhooks: {},
		endpointMeta: vidyardEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof vidyardEndpoints
		>,
		endpointSchemas: vidyardEndpointSchemas,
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
			ctx: KeyBuilderContext<VidyardPluginOptions, typeof vidyardAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const token =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!token || /[^!-~]/.test(token))
				throw new AuthMissingError('vidyard', 'api_key');
			return token;
		},
	};
}

export {
	vidyardEndpointInputSchemas,
	vidyardEndpointOutputSchemas,
} from './endpoints/types';
