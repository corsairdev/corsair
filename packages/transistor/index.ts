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
	transistorEndpointMeta,
	transistorEndpointSchemas,
	transistorEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TransistorSchema } from './schema';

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

export const transistorAuthConfig = {
	api_key: { account: [] },
} as const satisfies PluginAuthConfig;
export type TransistorPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: TransistorPlugin<TransistorPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof transistorEndpoints>;
};

export type TransistorContext = CorsairPluginContext<
	typeof TransistorSchema,
	TransistorPluginOptions,
	undefined,
	typeof transistorAuthConfig
>;
export type TransistorBoundEndpoints = BindEndpoints<
	typeof transistorEndpoints
>;

export type TransistorPlugin<T extends TransistorPluginOptions> = CorsairPlugin<
	'transistor',
	typeof TransistorSchema,
	typeof transistorEndpoints,
	{},
	T,
	'api_key',
	typeof transistorAuthConfig
>;

export { transistorEndpointSchemas };

export function transistor<const T extends TransistorPluginOptions>(
	incoming: TransistorPluginOptions & T = {} as TransistorPluginOptions & T,
): TransistorPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'transistor',
		authConfig: transistorAuthConfig,

		schema: TransistorSchema,
		options,
		hooks: options.hooks,
		endpoints: transistorEndpoints,
		webhooks: {},
		endpointMeta: transistorEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof transistorEndpoints
		>,
		endpointSchemas: transistorEndpointSchemas,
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
				TransistorPluginOptions,
				typeof transistorAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const token =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!token || /[^!-~]/.test(token))
				throw new AuthMissingError('transistor', 'api_key');
			return token;
		},
	};
}

export {
	transistorEndpointInputSchemas,
	transistorEndpointOutputSchemas,
} from './endpoints/types';
