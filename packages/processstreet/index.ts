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
	processstreetEndpointMeta,
	processstreetEndpointSchemas,
	processstreetEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ProcessStreetSchema } from './schema';

export const processstreetAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ProcessStreetPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: ProcessStreetPlugin<ProcessStreetPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof processstreetEndpoints>;
};

export type ProcessStreetContext = CorsairPluginContext<
	typeof ProcessStreetSchema,
	ProcessStreetPluginOptions,
	undefined,
	typeof processstreetAuthConfig
>;
export type ProcessStreetBoundEndpoints = BindEndpoints<
	typeof processstreetEndpoints
>;

export type ProcessStreetPlugin<T extends ProcessStreetPluginOptions> =
	CorsairPlugin<
		'processstreet',
		typeof ProcessStreetSchema,
		typeof processstreetEndpoints,
		{},
		T,
		'api_key',
		typeof processstreetAuthConfig
	>;

export { processstreetEndpointSchemas };

export function processstreet<const T extends ProcessStreetPluginOptions>(
	incoming: ProcessStreetPluginOptions & T = {} as ProcessStreetPluginOptions &
		T,
): ProcessStreetPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'processstreet',
		authConfig: processstreetAuthConfig,
		schema: ProcessStreetSchema,
		options,
		hooks: options.hooks,
		endpoints: processstreetEndpoints,
		webhooks: {},
		endpointMeta:
			processstreetEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof processstreetEndpoints
			>,
		endpointSchemas: processstreetEndpointSchemas,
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
				ProcessStreetPluginOptions,
				typeof processstreetAuthConfig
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
				throw new AuthMissingError('processstreet', 'api_key');
			return key;
		},
	};
}

export {
	processstreetEndpointInputSchemas,
	processstreetEndpointOutputSchemas,
} from './endpoints/types';
