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
	eledopdfEndpointMeta,
	eledopdfEndpointSchemas,
	eledopdfEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { EledoSchema } from './schema';

export const eledopdfAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type EledoPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: EledoPlugin<EledoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof eledopdfEndpoints>;
};

export type EledoContext = CorsairPluginContext<
	typeof EledoSchema,
	EledoPluginOptions,
	undefined,
	typeof eledopdfAuthConfig
>;
export type EledoBoundEndpoints = BindEndpoints<typeof eledopdfEndpoints>;

export type EledoPlugin<T extends EledoPluginOptions> = CorsairPlugin<
	'eledopdf',
	typeof EledoSchema,
	typeof eledopdfEndpoints,
	{},
	T,
	'api_key',
	typeof eledopdfAuthConfig
>;

export { eledopdfEndpointSchemas };

export function eledopdf<const T extends EledoPluginOptions>(
	incoming: EledoPluginOptions & T = {} as EledoPluginOptions & T,
): EledoPlugin<T> {
	const options = {
		...incoming,
		permissions: {
			...incoming.permissions,
			mode: incoming.permissions?.mode ?? ('cautious' as const),
		},
		authType: 'api_key' as const,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'eledopdf',
		authConfig: eledopdfAuthConfig,
		schema: EledoSchema,
		options,
		hooks: options.hooks,
		endpoints: eledopdfEndpoints,
		webhooks: {},
		endpointMeta: eledopdfEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof eledopdfEndpoints
		>,
		endpointSchemas: eledopdfEndpointSchemas,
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
			ctx: KeyBuilderContext<EledoPluginOptions, typeof eledopdfAuthConfig>,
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
				throw new AuthMissingError('eledopdf', 'api_key');
			return key;
		},
	};
}

export {
	eledopdfEndpointInputSchemas,
	eledopdfEndpointOutputSchemas,
} from './endpoints/types';
