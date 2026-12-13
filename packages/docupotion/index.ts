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
	docupotionEndpointMeta,
	docupotionEndpointSchemas,
	docupotionEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { DocuPotionSchema } from './schema';

export const docupotionAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DocuPotionPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: DocuPotionPlugin<DocuPotionPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof docupotionEndpoints>;
};

export type DocuPotionContext = CorsairPluginContext<
	typeof DocuPotionSchema,
	DocuPotionPluginOptions,
	undefined,
	typeof docupotionAuthConfig
>;
export type DocuPotionBoundEndpoints = BindEndpoints<
	typeof docupotionEndpoints
>;

export type DocuPotionPlugin<T extends DocuPotionPluginOptions> = CorsairPlugin<
	'docupotion',
	typeof DocuPotionSchema,
	typeof docupotionEndpoints,
	{},
	T,
	'api_key',
	typeof docupotionAuthConfig
>;

export { docupotionEndpointSchemas };

export function docupotion<const T extends DocuPotionPluginOptions>(
	incoming: DocuPotionPluginOptions & T = {} as DocuPotionPluginOptions & T,
): DocuPotionPlugin<T> {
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
		id: 'docupotion',
		authConfig: docupotionAuthConfig,
		schema: DocuPotionSchema,
		options,
		hooks: options.hooks,
		endpoints: docupotionEndpoints,
		webhooks: {},
		endpointMeta: docupotionEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof docupotionEndpoints
		>,
		endpointSchemas: docupotionEndpointSchemas,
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
				DocuPotionPluginOptions,
				typeof docupotionAuthConfig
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
				throw new AuthMissingError('docupotion', 'api_key');
			return key;
		},
	};
}

export {
	docupotionEndpointInputSchemas,
	docupotionEndpointOutputSchemas,
} from './endpoints/types';
