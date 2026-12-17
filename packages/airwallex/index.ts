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
	airwallexEndpointMeta,
	airwallexEndpointSchemas,
	airwallexEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { AirwallexSchema } from './schema';
import { match, webhookSchemas, webhooks } from './webhooks';

export const airwallexAuthConfig = {
	api_key: {
		account: ['client_id', 'environment', 'webhook_signing_secret'] as const,
	},
} as const satisfies PluginAuthConfig;

export type AirwallexPluginOptions = {
	authType?: 'api_key';
	key?: string;
	client_id?: string;
	environment?: 'live' | 'sandbox';
	hooks?: AirwallexPlugin<AirwallexPluginOptions>['hooks'];
	webhookHooks?: AirwallexPlugin<AirwallexPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof airwallexEndpoints>;
};

export type AirwallexContext = CorsairPluginContext<
	typeof AirwallexSchema,
	AirwallexPluginOptions,
	undefined,
	typeof airwallexAuthConfig
>;
export type AirwallexBoundEndpoints = BindEndpoints<typeof airwallexEndpoints>;

export type AirwallexPlugin<T extends AirwallexPluginOptions> = CorsairPlugin<
	'airwallex',
	typeof AirwallexSchema,
	typeof airwallexEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof airwallexAuthConfig
>;

export { airwallexEndpointSchemas };

export function airwallex<const T extends AirwallexPluginOptions>(
	incoming: AirwallexPluginOptions & T = {} as AirwallexPluginOptions & T,
): AirwallexPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'airwallex',
		authConfig: airwallexAuthConfig,
		schema: AirwallexSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: airwallexEndpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: airwallexEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof airwallexEndpoints
		>,
		endpointSchemas: airwallexEndpointSchemas,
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
				AirwallexPluginOptions,
				typeof airwallexAuthConfig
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
			if (!key || !client_id)
				throw new AuthMissingError('airwallex', 'api_key');
			return JSON.stringify({ key, client_id, environment });
		},
	};
}

export {
	airwallexEndpointInputSchemas,
	airwallexEndpointOutputSchemas,
} from './endpoints/types';
