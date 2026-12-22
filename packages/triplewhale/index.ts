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
	triplewhaleEndpointMeta,
	triplewhaleEndpointSchemas,
	triplewhaleEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TripleWhaleSchema } from './schema';

export const triplewhaleAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type TripleWhalePluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	hooks?: TripleWhalePlugin<TripleWhalePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof triplewhaleEndpoints>;
};

export type TripleWhaleContext = CorsairPluginContext<
	typeof TripleWhaleSchema,
	TripleWhalePluginOptions,
	undefined,
	typeof triplewhaleAuthConfig
>;
export type TripleWhaleBoundEndpoints = BindEndpoints<
	typeof triplewhaleEndpoints
>;

export type TripleWhalePlugin<T extends TripleWhalePluginOptions> =
	CorsairPlugin<
		'triplewhale',
		typeof TripleWhaleSchema,
		typeof triplewhaleEndpoints,
		{},
		T,
		'api_key',
		typeof triplewhaleAuthConfig
	>;

export { triplewhaleEndpointSchemas };

export function triplewhale<const T extends TripleWhalePluginOptions>(
	incoming: TripleWhalePluginOptions & T = {} as TripleWhalePluginOptions & T,
): TripleWhalePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'triplewhale',
		authConfig: triplewhaleAuthConfig,
		schema: TripleWhaleSchema,
		options,
		hooks: options.hooks,
		endpoints: triplewhaleEndpoints,
		webhooks: {},
		endpointMeta: triplewhaleEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof triplewhaleEndpoints
		>,
		endpointSchemas: triplewhaleEndpointSchemas,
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
				TripleWhalePluginOptions,
				typeof triplewhaleAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('triplewhale', 'api_key');
			return key;
		},
	};
}
export {
	triplewhaleEndpointInputSchemas,
	triplewhaleEndpointOutputSchemas,
} from './endpoints/types';
