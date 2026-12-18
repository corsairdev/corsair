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
	sellfyEndpointMeta,
	sellfyEndpointSchemas,
	sellfyEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SellfySchema } from './schema';

export const sellfyAuthConfig = {
	api_key: { account: ['store_key'] as const },
} as const satisfies PluginAuthConfig;

export type SellfyPluginOptions = {
	authType?: 'api_key';
	key?: string;
	store_key?: string;
	hooks?: SellfyPlugin<SellfyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sellfyEndpoints>;
};

export type SellfyContext = CorsairPluginContext<
	typeof SellfySchema,
	SellfyPluginOptions,
	undefined,
	typeof sellfyAuthConfig
>;
export type SellfyBoundEndpoints = BindEndpoints<typeof sellfyEndpoints>;

export type SellfyPlugin<T extends SellfyPluginOptions> = CorsairPlugin<
	'sellfy',
	typeof SellfySchema,
	typeof sellfyEndpoints,
	{},
	T,
	'api_key',
	typeof sellfyAuthConfig
>;

export { sellfyEndpointSchemas };

export function sellfy<const T extends SellfyPluginOptions>(
	incoming: SellfyPluginOptions & T = {} as SellfyPluginOptions & T,
): SellfyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sellfy',
		authConfig: sellfyAuthConfig,
		schema: SellfySchema,
		options,
		hooks: options.hooks,
		endpoints: sellfyEndpoints,
		webhooks: {},

		endpointMeta: sellfyEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof sellfyEndpoints
		>,
		endpointSchemas: sellfyEndpointSchemas,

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
			ctx: KeyBuilderContext<SellfyPluginOptions, typeof sellfyAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_store_key?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const optionValues = [options.key, options.store_key];
			const values = saved.map(
				(value, index) => value ?? (fallback ? optionValues[index] : undefined),
			);
			const [key, store_key] = values;
			if (!key && !store_key) throw new AuthMissingError('sellfy', 'api_key');
			return JSON.stringify({ key, store_key });
		},
	};
}

export {
	sellfyEndpointInputSchemas,
	sellfyEndpointOutputSchemas,
} from './endpoints/types';
