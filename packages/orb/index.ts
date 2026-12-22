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
import { orbEndpointMeta, orbEndpointSchemas, orbEndpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { OrbSchema } from './schema';
import { match, webhookSchemas, webhooks } from './webhooks';

export const orbAuthConfig = {
	api_key: { account: ['webhook_signing_secret'] as const },
} as const satisfies PluginAuthConfig;

export type OrbPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: OrbPlugin<OrbPluginOptions>['hooks'];
	webhookHooks?: OrbPlugin<OrbPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof orbEndpoints>;
};

export type OrbContext = CorsairPluginContext<
	typeof OrbSchema,
	OrbPluginOptions,
	undefined,
	typeof orbAuthConfig
>;
export type OrbBoundEndpoints = BindEndpoints<typeof orbEndpoints>;

export type OrbPlugin<T extends OrbPluginOptions> = CorsairPlugin<
	'orb',
	typeof OrbSchema,
	typeof orbEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof orbAuthConfig
>;

export { orbEndpointSchemas };

export function orb<const T extends OrbPluginOptions>(
	incoming: OrbPluginOptions & T = {} as OrbPluginOptions & T,
): OrbPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'orb',
		authConfig: orbAuthConfig,
		schema: OrbSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: orbEndpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: orbEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof orbEndpoints
		>,
		endpointSchemas: orbEndpointSchemas,
		pluginWebhookMatcher: match,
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
			ctx: KeyBuilderContext<OrbPluginOptions, typeof orbAuthConfig>,
			source,
		) => {
			if (source === 'webhook')
				return (
					(await storedValue(() => ctx.keys?.get_webhook_signing_secret?.())) ??
					''
				);
			if (source !== 'endpoint') return '';
			const saved = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const optionValues = [options.key];
			const values = saved.map(
				(value, index) => value ?? (fallback ? optionValues[index] : undefined),
			);
			const [key] = values;
			if (!key) throw new AuthMissingError('orb', 'api_key');
			return key;
		},
	};
}

export {
	orbEndpointInputSchemas,
	orbEndpointOutputSchemas,
} from './endpoints/types';
