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
	mittiEndpointMeta,
	mittiEndpointSchemas,
	mittiEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MittiSchema } from './schema';

export const mittiAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MittiPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: MittiPlugin<MittiPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mittiEndpoints>;
};

export type MittiContext = CorsairPluginContext<
	typeof MittiSchema,
	MittiPluginOptions,
	undefined,
	typeof mittiAuthConfig
>;
export type MittiBoundEndpoints = BindEndpoints<typeof mittiEndpoints>;

export type MittiPlugin<T extends MittiPluginOptions> = CorsairPlugin<
	'mitti',
	typeof MittiSchema,
	typeof mittiEndpoints,
	{},
	T,
	'api_key',
	typeof mittiAuthConfig
>;

export { mittiEndpointSchemas };

export function mitti<const T extends MittiPluginOptions>(
	incoming: MittiPluginOptions & T = {} as MittiPluginOptions & T,
): MittiPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mitti',
		authConfig: mittiAuthConfig,
		schema: MittiSchema,
		options,
		hooks: options.hooks,
		endpoints: mittiEndpoints,
		webhooks: {},
		endpointMeta: mittiEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof mittiEndpoints
		>,
		endpointSchemas: mittiEndpointSchemas,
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
			ctx: KeyBuilderContext<MittiPluginOptions, typeof mittiAuthConfig>,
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
				throw new AuthMissingError('mitti', 'api_key');
			return key;
		},
	};
}

export {
	mittiEndpointInputSchemas,
	mittiEndpointOutputSchemas,
} from './endpoints/types';
