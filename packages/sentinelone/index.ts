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
	sentineloneEndpointMeta,
	sentineloneEndpointSchemas,
	sentineloneEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SentinelOneSchema } from './schema';

export const sentineloneAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type SentinelOnePluginOptions = {
	authType?: 'api_key';
	/** Credentials for the implicit default account only. */
	key?: string;
	baseUrl?: string;
	hooks?: SentinelOnePlugin<SentinelOnePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sentineloneEndpoints>;
};

export type SentinelOneContext = CorsairPluginContext<
	typeof SentinelOneSchema,
	SentinelOnePluginOptions,
	undefined,
	typeof sentineloneAuthConfig
>;
export type SentinelOneBoundEndpoints = BindEndpoints<
	typeof sentineloneEndpoints
>;

export type SentinelOnePlugin<T extends SentinelOnePluginOptions> =
	CorsairPlugin<
		'sentinelone',
		typeof SentinelOneSchema,
		typeof sentineloneEndpoints,
		{},
		T,
		'api_key',
		typeof sentineloneAuthConfig
	>;

export { sentineloneEndpointSchemas };

export function sentinelone<const T extends SentinelOnePluginOptions>(
	incoming: SentinelOnePluginOptions & T = {} as SentinelOnePluginOptions & T,
): SentinelOnePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sentinelone',
		authConfig: sentineloneAuthConfig,
		schema: SentinelOneSchema,
		options,
		hooks: options.hooks,
		endpoints: sentineloneEndpoints,
		webhooks: {},
		endpointMeta: sentineloneEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof sentineloneEndpoints
		>,
		endpointSchemas: sentineloneEndpointSchemas,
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
				SentinelOnePluginOptions,
				typeof sentineloneAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_base_url?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const optionValues = [options.key, options.baseUrl];
			const values = saved.map(
				(value, index) => value ?? (fallback ? optionValues[index] : undefined),
			);
			if (values.some((v) => !v || !/^[!-~]+$/.test(v)))
				throw new AuthMissingError('sentinelone', 'api_key');
			return values.join('\n');
		},
	};
}
export {
	sentineloneEndpointInputSchemas,
	sentineloneEndpointOutputSchemas,
} from './endpoints/types';
