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
import {
	knowbe4EndpointMeta,
	knowbe4EndpointSchemas,
	knowbe4Endpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { KnowBe4Schema } from './schema';

export const knowbe4AuthConfig = {
	api_key: { account: ['region'] as const },
} as const satisfies PluginAuthConfig;

export type KnowBe4PluginOptions = {
	authType?: 'api_key';
	/** Credentials for the implicit default account only. */
	key?: string;
	region?: string;
	hooks?: KnowBe4Plugin<KnowBe4PluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof knowbe4Endpoints>;
};

export type KnowBe4Context = CorsairPluginContext<
	typeof KnowBe4Schema,
	KnowBe4PluginOptions,
	undefined,
	typeof knowbe4AuthConfig
>;
export type KnowBe4BoundEndpoints = BindEndpoints<typeof knowbe4Endpoints>;

export type KnowBe4Plugin<T extends KnowBe4PluginOptions> = CorsairPlugin<
	'knowbe4',
	typeof KnowBe4Schema,
	typeof knowbe4Endpoints,
	{},
	T,
	'api_key',
	typeof knowbe4AuthConfig
>;

export { knowbe4EndpointSchemas };

export function knowbe4<const T extends KnowBe4PluginOptions>(
	incoming: KnowBe4PluginOptions & T = {} as KnowBe4PluginOptions & T,
): KnowBe4Plugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'knowbe4',
		authConfig: knowbe4AuthConfig,
		schema: KnowBe4Schema,
		options,
		hooks: options.hooks,
		endpoints: knowbe4Endpoints,
		webhooks: {},
		endpointMeta: knowbe4EndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof knowbe4Endpoints
		>,
		endpointSchemas: knowbe4EndpointSchemas,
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
			ctx: KeyBuilderContext<KnowBe4PluginOptions, typeof knowbe4AuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_region?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const optionValues = [options.key, options.region];
			const values = saved.map(
				(value, index) => value ?? (fallback ? optionValues[index] : undefined),
			);
			if (values.some((v) => !v || !/^[!-~]+$/.test(v)))
				throw new AuthMissingError('knowbe4', 'api_key');
			return values.join('\n');
		},
	};
}
export {
	knowbe4EndpointInputSchemas,
	knowbe4EndpointOutputSchemas,
} from './endpoints/types';
