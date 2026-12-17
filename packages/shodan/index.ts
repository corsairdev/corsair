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
	shodanEndpointMeta,
	shodanEndpointSchemas,
	shodanEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ShodanSchema } from './schema';

export const shodanAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type ShodanPluginOptions = {
	authType?: 'api_key';
	/** Credentials for the implicit default account only. */
	key?: string;
	hooks?: ShodanPlugin<ShodanPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof shodanEndpoints>;
};

export type ShodanContext = CorsairPluginContext<
	typeof ShodanSchema,
	ShodanPluginOptions,
	undefined,
	typeof shodanAuthConfig
>;
export type ShodanBoundEndpoints = BindEndpoints<typeof shodanEndpoints>;

export type ShodanPlugin<T extends ShodanPluginOptions> = CorsairPlugin<
	'shodan',
	typeof ShodanSchema,
	typeof shodanEndpoints,
	{},
	T,
	'api_key',
	typeof shodanAuthConfig
>;

export { shodanEndpointSchemas };

export function shodan<const T extends ShodanPluginOptions>(
	incoming: ShodanPluginOptions & T = {} as ShodanPluginOptions & T,
): ShodanPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'shodan',
		authConfig: shodanAuthConfig,
		schema: ShodanSchema,
		options,
		hooks: options.hooks,
		endpoints: shodanEndpoints,
		webhooks: {},
		endpointMeta: shodanEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof shodanEndpoints
		>,
		endpointSchemas: shodanEndpointSchemas,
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
			ctx: KeyBuilderContext<ShodanPluginOptions, typeof shodanAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
			]);
			const values =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				saved.every((v) => !v)
					? [options.key]
					: saved;
			if (values.some((v) => !v || !/^[!-~]+$/.test(v)))
				throw new AuthMissingError('shodan', 'api_key');
			return values.join('\n');
		},
	};
}
export {
	shodanEndpointInputSchemas,
	shodanEndpointOutputSchemas,
} from './endpoints/types';
