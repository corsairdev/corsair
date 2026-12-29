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
import { connection, storedValue } from './client';
import {
	insightlyEndpointMeta,
	insightlyEndpointSchemas,
	insightlyEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { InsightlySchema } from './schema';

export const insightlyAuthConfig = {
	api_key: { account: ['pod'] as const },
} as const satisfies PluginAuthConfig;

export type InsightlyPluginOptions = {
	authType?: 'api_key';
	key?: string;
	pod?: string;
	hooks?: InsightlyPlugin<InsightlyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof insightlyEndpoints>;
};

export type InsightlyContext = CorsairPluginContext<
	typeof InsightlySchema,
	InsightlyPluginOptions,
	undefined,
	typeof insightlyAuthConfig
>;
export type InsightlyBoundEndpoints = BindEndpoints<typeof insightlyEndpoints>;

export type InsightlyPlugin<T extends InsightlyPluginOptions> = CorsairPlugin<
	'insightly',
	typeof InsightlySchema,
	typeof insightlyEndpoints,
	{},
	T,
	'api_key',
	typeof insightlyAuthConfig
>;

export { insightlyEndpointSchemas };

export function insightly<const T extends InsightlyPluginOptions>(
	incoming: InsightlyPluginOptions & T = {} as InsightlyPluginOptions & T,
): InsightlyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'insightly',
		authConfig: insightlyAuthConfig,
		schema: InsightlySchema,
		options,
		hooks: options.hooks,
		endpoints: insightlyEndpoints,
		webhooks: {},
		endpointMeta: insightlyEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof insightlyEndpoints
		>,
		endpointSchemas: insightlyEndpointSchemas,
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
				InsightlyPluginOptions,
				typeof insightlyAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const [key, pod] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_pod?.()),
			]);
			const useDefaults =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const parsed = connection.safeParse({
				key: key ?? (useDefaults ? options.key : undefined),
				pod: pod ?? (useDefaults ? options.pod : undefined),
			});
			if (!parsed.success) throw new AuthMissingError('insightly', 'api_key');
			return JSON.stringify(parsed.data);
		},
	};
}
export {
	insightlyEndpointInputSchemas,
	insightlyEndpointOutputSchemas,
} from './endpoints/types';
