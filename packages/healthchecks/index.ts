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
	healthchecksEndpointMeta,
	healthchecksEndpointSchemas,
	healthchecksEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { HealthchecksSchema } from './schema';

export const healthchecksAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type HealthchecksPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Local project key. Database-backed writes require a stored key. */
	key?: string;
	hooks?: HealthchecksPlugin<HealthchecksPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof healthchecksEndpoints>;
};

export type HealthchecksContext = CorsairPluginContext<
	typeof HealthchecksSchema,
	HealthchecksPluginOptions,
	undefined,
	typeof healthchecksAuthConfig
>;
export type HealthchecksBoundEndpoints = BindEndpoints<
	typeof healthchecksEndpoints
>;

export type HealthchecksPlugin<T extends HealthchecksPluginOptions> =
	CorsairPlugin<
		'healthchecks',
		typeof HealthchecksSchema,
		typeof healthchecksEndpoints,
		{},
		T,
		'api_key',
		typeof healthchecksAuthConfig
	>;

export { healthchecksCheckRef } from './client';
export { healthchecksEndpointSchemas };

export function healthchecks<const T extends HealthchecksPluginOptions>(
	incoming: HealthchecksPluginOptions & T = {} as HealthchecksPluginOptions & T,
): HealthchecksPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'healthchecks',
		authConfig: healthchecksAuthConfig,
		schema: HealthchecksSchema,
		options,
		hooks: options.hooks,
		endpoints: healthchecksEndpoints,
		webhooks: {},
		endpointMeta: healthchecksEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof healthchecksEndpoints
		>,
		endpointSchemas: healthchecksEndpointSchemas,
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
				HealthchecksPluginOptions,
				typeof healthchecksAuthConfig
			>,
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
			const op = ctx.meteredOperationId;
			const read =
				op &&
				Object.hasOwn(healthchecksEndpointMeta, op) &&
				healthchecksEndpointMeta[op as keyof typeof healthchecksEndpointMeta]
					.riskLevel === 'read';
			const fallback =
				ctx.tenantId === 'default' &&
				ctx.hasExplicitAccount === false &&
				(!ctx.keys || read);
			const key = stored ?? (fallback ? options.key : undefined);
			if (!key?.trim() || /[\r\n]/.test(key))
				throw new AuthMissingError('healthchecks', 'api_key');
			return key.trim();
		},
	};
}
export {
	healthchecksEndpointInputSchemas,
	healthchecksEndpointOutputSchemas,
} from './endpoints/types';
