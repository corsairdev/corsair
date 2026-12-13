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
	docamaticEndpointMeta,
	docamaticEndpointSchemas,
	docamaticEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { DocamaticSchema } from './schema';

export const docamaticAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DocamaticPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: DocamaticPlugin<DocamaticPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof docamaticEndpoints>;
};

export type DocamaticContext = CorsairPluginContext<
	typeof DocamaticSchema,
	DocamaticPluginOptions,
	undefined,
	typeof docamaticAuthConfig
>;
export type DocamaticBoundEndpoints = BindEndpoints<typeof docamaticEndpoints>;

export type DocamaticPlugin<T extends DocamaticPluginOptions> = CorsairPlugin<
	'docamatic',
	typeof DocamaticSchema,
	typeof docamaticEndpoints,
	{},
	T,
	'api_key',
	typeof docamaticAuthConfig
>;

export { docamaticEndpointSchemas };

export function docamatic<const T extends DocamaticPluginOptions>(
	incoming: DocamaticPluginOptions & T = {} as DocamaticPluginOptions & T,
): DocamaticPlugin<T> {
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
		id: 'docamatic',
		authConfig: docamaticAuthConfig,
		schema: DocamaticSchema,
		options,
		hooks: options.hooks,
		endpoints: docamaticEndpoints,
		webhooks: {},
		endpointMeta: docamaticEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof docamaticEndpoints
		>,
		endpointSchemas: docamaticEndpointSchemas,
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
				DocamaticPluginOptions,
				typeof docamaticAuthConfig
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
				throw new AuthMissingError('docamatic', 'api_key');
			return key;
		},
	};
}

export {
	docamaticEndpointInputSchemas,
	docamaticEndpointOutputSchemas,
} from './endpoints/types';
