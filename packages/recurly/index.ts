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
	recurlyEndpointMeta,
	recurlyEndpointSchemas,
	recurlyEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { RecurlySchema } from './schema';
import { match, webhookSchemas, webhooks } from './webhooks';

export const recurlyAuthConfig = {
	api_key: { account: ['environment', 'webhook_signing_secret'] as const },
} as const satisfies PluginAuthConfig;

export type RecurlyPluginOptions = {
	authType?: 'api_key';
	key?: string;
	environment?: 'us' | 'eu';
	hooks?: RecurlyPlugin<RecurlyPluginOptions>['hooks'];
	webhookHooks?: RecurlyPlugin<RecurlyPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof recurlyEndpoints>;
};

export type RecurlyContext = CorsairPluginContext<
	typeof RecurlySchema,
	RecurlyPluginOptions,
	undefined,
	typeof recurlyAuthConfig
>;
export type RecurlyBoundEndpoints = BindEndpoints<typeof recurlyEndpoints>;

export type RecurlyPlugin<T extends RecurlyPluginOptions> = CorsairPlugin<
	'recurly',
	typeof RecurlySchema,
	typeof recurlyEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof recurlyAuthConfig
>;

export { recurlyEndpointSchemas };

export function recurly<const T extends RecurlyPluginOptions>(
	incoming: RecurlyPluginOptions & T = {} as RecurlyPluginOptions & T,
): RecurlyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'recurly',
		authConfig: recurlyAuthConfig,
		schema: RecurlySchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: recurlyEndpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: recurlyEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof recurlyEndpoints
		>,
		endpointSchemas: recurlyEndpointSchemas,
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
			ctx: KeyBuilderContext<RecurlyPluginOptions, typeof recurlyAuthConfig>,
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
			if (!key) throw new AuthMissingError('recurly', 'api_key');
			return JSON.stringify({ key, environment });
		},
	};
}

export {
	recurlyEndpointInputSchemas,
	recurlyEndpointOutputSchemas,
} from './endpoints/types';
