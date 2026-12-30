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
	workatoEndpointMeta,
	workatoEndpointSchemas,
	workatoEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { WorkatoSchema } from './schema';

export const workatoAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type WorkatoPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	base_url?: string;
	hooks?: WorkatoPlugin<WorkatoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof workatoEndpoints>;
};

export type WorkatoContext = CorsairPluginContext<
	typeof WorkatoSchema,
	WorkatoPluginOptions,
	undefined,
	typeof workatoAuthConfig
>;
export type WorkatoBoundEndpoints = BindEndpoints<typeof workatoEndpoints>;

export type WorkatoPlugin<T extends WorkatoPluginOptions> = CorsairPlugin<
	'workato',
	typeof WorkatoSchema,
	typeof workatoEndpoints,
	{},
	T,
	'api_key',
	typeof workatoAuthConfig
>;

export { workatoEndpointSchemas };

export function workato<const T extends WorkatoPluginOptions>(
	incoming: WorkatoPluginOptions & T = {} as WorkatoPluginOptions & T,
): WorkatoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'workato',
		authConfig: workatoAuthConfig,
		schema: WorkatoSchema,
		options,
		hooks: options.hooks,
		endpoints: workatoEndpoints,
		webhooks: {},
		endpointMeta: workatoEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof workatoEndpoints
		>,
		endpointSchemas: workatoEndpointSchemas,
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
			ctx: KeyBuilderContext<WorkatoPluginOptions, typeof workatoAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const [saved, field] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_base_url?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const value = field ?? (fallback ? options.base_url : undefined);
			const key = saved ?? (fallback ? options.key : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('workato', 'api_key');
			if (!value || !/^[!-~]+$/.test(value))
				throw new AuthMissingError('workato', 'api_key');
			return value + '\n' + key;
		},
	};
}
export {
	workatoEndpointInputSchemas,
	workatoEndpointOutputSchemas,
} from './endpoints/types';
