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
	leadboxerEndpointMeta,
	leadboxerEndpointSchemas,
	leadboxerEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { LeadBoxerSchema } from './schema';

export const leadboxerAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type LeadBoxerPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: LeadBoxerPlugin<LeadBoxerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof leadboxerEndpoints>;
};

export type LeadBoxerContext = CorsairPluginContext<
	typeof LeadBoxerSchema,
	LeadBoxerPluginOptions,
	undefined,
	typeof leadboxerAuthConfig
>;
export type LeadBoxerBoundEndpoints = BindEndpoints<typeof leadboxerEndpoints>;

export type LeadBoxerPlugin<T extends LeadBoxerPluginOptions> = CorsairPlugin<
	'leadboxer',
	typeof LeadBoxerSchema,
	typeof leadboxerEndpoints,
	{},
	T,
	'api_key',
	typeof leadboxerAuthConfig
>;

export { leadboxerEndpointSchemas };

export function leadboxer<const T extends LeadBoxerPluginOptions>(
	incoming: LeadBoxerPluginOptions & T = {} as LeadBoxerPluginOptions & T,
): LeadBoxerPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'leadboxer',
		authConfig: leadboxerAuthConfig,
		schema: LeadBoxerSchema,
		options,
		hooks: options.hooks,
		endpoints: leadboxerEndpoints,
		webhooks: {},
		endpointMeta: leadboxerEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof leadboxerEndpoints
		>,
		endpointSchemas: leadboxerEndpointSchemas,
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
				LeadBoxerPluginOptions,
				typeof leadboxerAuthConfig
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
				throw new AuthMissingError('leadboxer', 'api_key');
			return key;
		},
	};
}

export {
	leadboxerEndpointInputSchemas,
	leadboxerEndpointOutputSchemas,
} from './endpoints/types';
