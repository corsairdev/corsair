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
	zuoraEndpointMeta,
	zuoraEndpointSchemas,
	zuoraEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ZuoraSchema } from './schema';

export const zuoraAuthConfig = {
	api_key: { account: ['client_id', 'environment'] as const },
} as const satisfies PluginAuthConfig;

export type ZuoraPluginOptions = {
	authType?: 'api_key';
	key?: string;
	client_id?: string;
	environment?:
		| 'rest.zuora.com'
		| 'rest.test.zuora.com'
		| 'rest.sandbox.na.zuora.com'
		| 'rest.apisandbox.zuora.com'
		| 'rest.na.zuora.com'
		| 'rest.test.eu.zuora.com'
		| 'rest.sandbox.eu.zuora.com'
		| 'rest.eu.zuora.com'
		| 'rest.test.ap.zuora.com'
		| 'rest.ap.zuora.com';
	hooks?: ZuoraPlugin<ZuoraPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zuoraEndpoints>;
};

export type ZuoraContext = CorsairPluginContext<
	typeof ZuoraSchema,
	ZuoraPluginOptions,
	undefined,
	typeof zuoraAuthConfig
>;
export type ZuoraBoundEndpoints = BindEndpoints<typeof zuoraEndpoints>;

export type ZuoraPlugin<T extends ZuoraPluginOptions> = CorsairPlugin<
	'zuora',
	typeof ZuoraSchema,
	typeof zuoraEndpoints,
	{},
	T,
	'api_key',
	typeof zuoraAuthConfig
>;

export { zuoraEndpointSchemas };

export function zuora<const T extends ZuoraPluginOptions>(
	incoming: ZuoraPluginOptions & T = {} as ZuoraPluginOptions & T,
): ZuoraPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'zuora',
		authConfig: zuoraAuthConfig,
		schema: ZuoraSchema,
		options,
		hooks: options.hooks,
		endpoints: zuoraEndpoints,
		webhooks: {},

		endpointMeta: zuoraEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof zuoraEndpoints
		>,
		endpointSchemas: zuoraEndpointSchemas,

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
			ctx: KeyBuilderContext<ZuoraPluginOptions, typeof zuoraAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_client_id?.()),
				storedValue(() => ctx.keys?.get_environment?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				saved.every((value) => value === undefined);
			const values = fallback
				? [options.key, options.client_id, options.environment]
				: saved;
			const [key, client_id, environment] = values;
			if (!key || !client_id) throw new AuthMissingError('zuora', 'api_key');
			return JSON.stringify({ key, client_id, environment });
		},
	};
}

export {
	zuoraEndpointInputSchemas,
	zuoraEndpointOutputSchemas,
} from './endpoints/types';
