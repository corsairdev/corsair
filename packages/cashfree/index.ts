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
	cashfreeEndpointMeta,
	cashfreeEndpointSchemas,
	cashfreeEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { CashfreeSchema } from './schema';
import { match, webhookSchemas, webhooks } from './webhooks';

export const cashfreeAuthConfig = {
	api_key: {
		account: ['client_id', 'environment', 'webhook_signing_secret'] as const,
	},
} as const satisfies PluginAuthConfig;

export type CashfreePluginOptions = {
	authType?: 'api_key';
	key?: string;
	client_id?: string;
	environment?: 'live' | 'sandbox';
	hooks?: CashfreePlugin<CashfreePluginOptions>['hooks'];
	webhookHooks?: CashfreePlugin<CashfreePluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof cashfreeEndpoints>;
};

export type CashfreeContext = CorsairPluginContext<
	typeof CashfreeSchema,
	CashfreePluginOptions,
	undefined,
	typeof cashfreeAuthConfig
>;
export type CashfreeBoundEndpoints = BindEndpoints<typeof cashfreeEndpoints>;

export type CashfreePlugin<T extends CashfreePluginOptions> = CorsairPlugin<
	'cashfree',
	typeof CashfreeSchema,
	typeof cashfreeEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof cashfreeAuthConfig
>;

export { cashfreeEndpointSchemas };

export function cashfree<const T extends CashfreePluginOptions>(
	incoming: CashfreePluginOptions & T = {} as CashfreePluginOptions & T,
): CashfreePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'cashfree',
		authConfig: cashfreeAuthConfig,
		schema: CashfreeSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: cashfreeEndpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: cashfreeEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof cashfreeEndpoints
		>,
		endpointSchemas: cashfreeEndpointSchemas,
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
			ctx: KeyBuilderContext<CashfreePluginOptions, typeof cashfreeAuthConfig>,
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
				storedValue(() => ctx.keys?.get_client_id?.()),
				storedValue(() => ctx.keys?.get_environment?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const optionValues = [
				options.key,
				options.client_id,
				options.environment,
			];
			const values = saved.map(
				(value, index) => value ?? (fallback ? optionValues[index] : undefined),
			);
			const [key, client_id, environment] = values;
			if (!key || !client_id) throw new AuthMissingError('cashfree', 'api_key');
			return JSON.stringify({ key, client_id, environment });
		},
	};
}

export {
	cashfreeEndpointInputSchemas,
	cashfreeEndpointOutputSchemas,
} from './endpoints/types';
