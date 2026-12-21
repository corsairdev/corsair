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
	greptileEndpointMeta,
	greptileEndpointSchemas,
	greptileEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { GreptileSchema } from './schema';

export const greptileAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type GreptilePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: GreptilePlugin<GreptilePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof greptileEndpoints>;
};

export type GreptileContext = CorsairPluginContext<
	typeof GreptileSchema,
	GreptilePluginOptions,
	undefined,
	typeof greptileAuthConfig
>;
export type GreptileBoundEndpoints = BindEndpoints<typeof greptileEndpoints>;

export type GreptilePlugin<T extends GreptilePluginOptions> = CorsairPlugin<
	'greptile',
	typeof GreptileSchema,
	typeof greptileEndpoints,
	{},
	T,
	'api_key',
	typeof greptileAuthConfig
>;

export { greptileEndpointSchemas };

export function greptile<const T extends GreptilePluginOptions>(
	incoming: GreptilePluginOptions & T = {} as GreptilePluginOptions & T,
): GreptilePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'greptile',
		authConfig: greptileAuthConfig,
		schema: GreptileSchema,
		options,
		hooks: options.hooks,
		endpoints: greptileEndpoints,
		webhooks: {},
		endpointMeta: greptileEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof greptileEndpoints
		>,
		endpointSchemas: greptileEndpointSchemas,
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
			ctx: KeyBuilderContext<GreptilePluginOptions, typeof greptileAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let stored: string | null | undefined;
			try {
				stored = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const key = stored ?? (fallback ? options.key : undefined);
			if (!key?.trim() || /[\r\n]/.test(key))
				throw new AuthMissingError('greptile', 'api_key');
			return key.trim();
		},
	};
}
export {
	greptileEndpointInputSchemas,
	greptileEndpointOutputSchemas,
} from './endpoints/types';
