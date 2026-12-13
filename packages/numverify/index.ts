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
	numverifyEndpointMeta,
	numverifyEndpointSchemas,
	numverifyEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { NumverifySchema } from './schema';

export const numverifyAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type NumverifyPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: NumverifyPlugin<NumverifyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof numverifyEndpoints>;
};

export type NumverifyContext = CorsairPluginContext<
	typeof NumverifySchema,
	NumverifyPluginOptions,
	undefined,
	typeof numverifyAuthConfig
>;
export type NumverifyBoundEndpoints = BindEndpoints<typeof numverifyEndpoints>;

export type NumverifyPlugin<T extends NumverifyPluginOptions> = CorsairPlugin<
	'numverify',
	typeof NumverifySchema,
	typeof numverifyEndpoints,
	{},
	T,
	'api_key',
	typeof numverifyAuthConfig
>;

export { numverifyEndpointSchemas };

export function numverify<const T extends NumverifyPluginOptions>(
	incoming: NumverifyPluginOptions & T = {} as NumverifyPluginOptions & T,
): NumverifyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'numverify',
		authConfig: numverifyAuthConfig,
		schema: NumverifySchema,
		options,
		hooks: options.hooks,
		endpoints: numverifyEndpoints,
		webhooks: {},
		endpointMeta: numverifyEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof numverifyEndpoints
		>,
		endpointSchemas: numverifyEndpointSchemas,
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
				NumverifyPluginOptions,
				typeof numverifyAuthConfig
			>,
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
				throw new AuthMissingError('numverify', 'api_key');
			return key;
		},
	};
}

export {
	numverifyEndpointInputSchemas,
	numverifyEndpointOutputSchemas,
} from './endpoints/types';
