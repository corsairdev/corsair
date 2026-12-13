import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';

import {
	ohdearEndpointMeta,
	ohdearEndpointSchemas,
	ohdearEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { OhDearSchema } from './schema';

export const ohdearAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type OhDearPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: OhDearPlugin<OhDearPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ohdearEndpoints>;
};

export type OhDearContext = CorsairPluginContext<
	typeof OhDearSchema,
	OhDearPluginOptions,
	undefined,
	typeof ohdearAuthConfig
>;
export type OhDearBoundEndpoints = BindEndpoints<typeof ohdearEndpoints>;

export type OhDearPlugin<T extends OhDearPluginOptions> = CorsairPlugin<
	'ohdear',
	typeof OhDearSchema,
	typeof ohdearEndpoints,
	{},
	T,
	'api_key',
	typeof ohdearAuthConfig
>;

export { ohdearEndpointSchemas };

export function ohdear<const T extends OhDearPluginOptions>(
	incoming: OhDearPluginOptions & T = {} as OhDearPluginOptions & T,
): OhDearPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ohdear',
		authConfig: ohdearAuthConfig,
		schema: OhDearSchema,
		options,
		hooks: options.hooks,
		endpoints: ohdearEndpoints,
		webhooks: {},
		endpointMeta: ohdearEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof ohdearEndpoints
		>,
		endpointSchemas: ohdearEndpointSchemas,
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
			ctx: KeyBuilderContext<OhDearPluginOptions, typeof ohdearAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ||
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key?.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('ohdear', 'api_key');
			return key;
		},
	};
}

export {
	ohdearEndpointInputSchemas,
	ohdearEndpointOutputSchemas,
} from './endpoints/types';
