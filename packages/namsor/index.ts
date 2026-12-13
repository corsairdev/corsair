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
	namsorEndpointMeta,
	namsorEndpointSchemas,
	namsorEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { NamsorSchema } from './schema';

export const namsorAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type NamsorPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: NamsorPlugin<NamsorPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof namsorEndpoints>;
};

export type NamsorContext = CorsairPluginContext<
	typeof NamsorSchema,
	NamsorPluginOptions,
	undefined,
	typeof namsorAuthConfig
>;
export type NamsorBoundEndpoints = BindEndpoints<typeof namsorEndpoints>;

export type NamsorPlugin<T extends NamsorPluginOptions> = CorsairPlugin<
	'namsor',
	typeof NamsorSchema,
	typeof namsorEndpoints,
	{},
	T,
	'api_key',
	typeof namsorAuthConfig
>;

export { namsorEndpointSchemas };

export function namsor<const T extends NamsorPluginOptions>(
	incoming: NamsorPluginOptions & T = {} as NamsorPluginOptions & T,
): NamsorPlugin<T> {
	const options = {
		...incoming,
		authType: 'api_key' as const,
		permissions: {
			...incoming.permissions,
			mode: incoming.permissions?.mode ?? 'cautious',
		},
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'namsor',
		authConfig: namsorAuthConfig,
		schema: NamsorSchema,
		options,
		hooks: options.hooks,
		endpoints: namsorEndpoints,
		webhooks: {},
		endpointMeta: namsorEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof namsorEndpoints
		>,
		endpointSchemas: namsorEndpointSchemas,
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
			ctx: KeyBuilderContext<NamsorPluginOptions, typeof namsorAuthConfig>,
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
				throw new AuthMissingError('namsor', 'api_key');
			return key;
		},
	};
}

export {
	namsorEndpointInputSchemas,
	namsorEndpointOutputSchemas,
} from './endpoints/types';
