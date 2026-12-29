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
	gocardlessEndpointMeta,
	gocardlessEndpointSchemas,
	gocardlessEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { GoCardlessSchema } from './schema';
import { match, webhookSchemas, webhooks } from './webhooks';

export const gocardlessAuthConfig = {
	api_key: { account: ['environment', 'webhook_signing_secret'] as const },
} as const satisfies PluginAuthConfig;

export type GoCardlessPluginOptions = {
	authType?: 'api_key';
	key?: string;
	environment?: 'live' | 'sandbox';
	hooks?: GoCardlessPlugin<GoCardlessPluginOptions>['hooks'];
	webhookHooks?: GoCardlessPlugin<GoCardlessPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof gocardlessEndpoints>;
};

export type GoCardlessContext = CorsairPluginContext<
	typeof GoCardlessSchema,
	GoCardlessPluginOptions,
	undefined,
	typeof gocardlessAuthConfig
>;
export type GoCardlessBoundEndpoints = BindEndpoints<
	typeof gocardlessEndpoints
>;

export type GoCardlessPlugin<T extends GoCardlessPluginOptions> = CorsairPlugin<
	'gocardless',
	typeof GoCardlessSchema,
	typeof gocardlessEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof gocardlessAuthConfig
>;

export { gocardlessEndpointSchemas };

export function gocardless<const T extends GoCardlessPluginOptions>(
	incoming: GoCardlessPluginOptions & T = {} as GoCardlessPluginOptions & T,
): GoCardlessPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'gocardless',
		authConfig: gocardlessAuthConfig,
		schema: GoCardlessSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: gocardlessEndpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: gocardlessEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof gocardlessEndpoints
		>,
		endpointSchemas: gocardlessEndpointSchemas,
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
			ctx: KeyBuilderContext<
				GoCardlessPluginOptions,
				typeof gocardlessAuthConfig
			>,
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
				storedValue(() => ctx.keys?.get_environment?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const optionValues = [options.key, options.environment];
			const values = saved.map(
				(value, index) => value ?? (fallback ? optionValues[index] : undefined),
			);
			const [key, environment] = values;
			if (!key) throw new AuthMissingError('gocardless', 'api_key');
			return JSON.stringify({ key, environment });
		},
	};
}

export {
	gocardlessEndpointInputSchemas,
	gocardlessEndpointOutputSchemas,
} from './endpoints/types';
