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
import { storedValue } from './client';
import { credentials } from './credentials';
import {
	commercetoolsEndpointMeta,
	commercetoolsEndpointSchemas,
	commercetoolsEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { CommercetoolsSchema } from './schema';

export const commercetoolsAuthConfig = {
	api_key: { account: ['client_id', 'region', 'project_key'] as const },
} as const satisfies PluginAuthConfig;

export type CommercetoolsPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	clientId?: string;
	region?: string;
	projectKey?: string;
	hooks?: CommercetoolsPlugin<CommercetoolsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof commercetoolsEndpoints>;
};

export type CommercetoolsContext = CorsairPluginContext<
	typeof CommercetoolsSchema,
	CommercetoolsPluginOptions,
	undefined,
	typeof commercetoolsAuthConfig
>;
export type CommercetoolsBoundEndpoints = BindEndpoints<
	typeof commercetoolsEndpoints
>;

export type CommercetoolsPlugin<T extends CommercetoolsPluginOptions> =
	CorsairPlugin<
		'commercetools',
		typeof CommercetoolsSchema,
		typeof commercetoolsEndpoints,
		{},
		T,
		'api_key',
		typeof commercetoolsAuthConfig
	>;

export { commercetoolsEndpointSchemas };

export function commercetools<const T extends CommercetoolsPluginOptions>(
	incoming: CommercetoolsPluginOptions & T = {} as CommercetoolsPluginOptions &
		T,
): CommercetoolsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'commercetools',
		authConfig: commercetoolsAuthConfig,
		schema: CommercetoolsSchema,
		options,
		hooks: options.hooks,
		endpoints: commercetoolsEndpoints,
		webhooks: {},
		endpointMeta:
			commercetoolsEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof commercetoolsEndpoints
			>,
		endpointSchemas: commercetoolsEndpointSchemas,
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
				CommercetoolsPluginOptions,
				typeof commercetoolsAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';

			const stored = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_client_id?.()),
				storedValue(() => ctx.keys?.get_region?.()),
				storedValue(() => ctx.keys?.get_project_key?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const optionValues = [
				options.key,
				options.clientId,
				options.region,
				options.projectKey,
			];
			const parsed = credentials.safeParse(
				stored.map(
					(value, index) =>
						value ?? (fallback ? optionValues[index] : undefined),
				),
			);
			if (!parsed.success)
				throw new AuthMissingError('commercetools', 'api_key');
			return JSON.stringify(parsed.data);
		},
	};
}
export {
	commercetoolsEndpointInputSchemas,
	commercetoolsEndpointOutputSchemas,
} from './endpoints/types';
