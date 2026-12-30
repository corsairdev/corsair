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
	paddleEndpointMeta,
	paddleEndpointSchemas,
	paddleEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { PaddleSchema } from './schema';
import { match, webhookSchemas, webhooks } from './webhooks';

export const paddleAuthConfig = {
	api_key: { account: ['environment', 'webhook_signing_secret'] as const },
} as const satisfies PluginAuthConfig;

export type PaddlePluginOptions = {
	authType?: 'api_key';
	key?: string;
	environment?: 'live' | 'sandbox';
	hooks?: PaddlePlugin<PaddlePluginOptions>['hooks'];
	webhookHooks?: PaddlePlugin<PaddlePluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof paddleEndpoints>;
};

export type PaddleContext = CorsairPluginContext<
	typeof PaddleSchema,
	PaddlePluginOptions,
	undefined,
	typeof paddleAuthConfig
>;
export type PaddleBoundEndpoints = BindEndpoints<typeof paddleEndpoints>;

export type PaddlePlugin<T extends PaddlePluginOptions> = CorsairPlugin<
	'paddle',
	typeof PaddleSchema,
	typeof paddleEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof paddleAuthConfig
>;

export { paddleEndpointSchemas };

export function paddle<const T extends PaddlePluginOptions>(
	incoming: PaddlePluginOptions & T = {} as PaddlePluginOptions & T,
): PaddlePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'paddle',
		authConfig: paddleAuthConfig,
		schema: PaddleSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: paddleEndpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: paddleEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof paddleEndpoints
		>,
		endpointSchemas: paddleEndpointSchemas,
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
			ctx: KeyBuilderContext<PaddlePluginOptions, typeof paddleAuthConfig>,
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
			if (!key) throw new AuthMissingError('paddle', 'api_key');
			return JSON.stringify({ key, environment });
		},
	};
}

export {
	paddleEndpointInputSchemas,
	paddleEndpointOutputSchemas,
} from './endpoints/types';
