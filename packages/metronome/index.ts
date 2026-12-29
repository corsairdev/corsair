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
	metronomeEndpointMeta,
	metronomeEndpointSchemas,
	metronomeEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MetronomeSchema } from './schema';
import { match, webhookSchemas, webhooks } from './webhooks';

export const metronomeAuthConfig = {
	api_key: { account: ['webhook_signing_secret'] as const },
} as const satisfies PluginAuthConfig;

export type MetronomePluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: MetronomePlugin<MetronomePluginOptions>['hooks'];
	webhookHooks?: MetronomePlugin<MetronomePluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof metronomeEndpoints>;
};

export type MetronomeContext = CorsairPluginContext<
	typeof MetronomeSchema,
	MetronomePluginOptions,
	undefined,
	typeof metronomeAuthConfig
>;
export type MetronomeBoundEndpoints = BindEndpoints<typeof metronomeEndpoints>;

export type MetronomePlugin<T extends MetronomePluginOptions> = CorsairPlugin<
	'metronome',
	typeof MetronomeSchema,
	typeof metronomeEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof metronomeAuthConfig
>;

export { metronomeEndpointSchemas };

export function metronome<const T extends MetronomePluginOptions>(
	incoming: MetronomePluginOptions & T = {} as MetronomePluginOptions & T,
): MetronomePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'metronome',
		authConfig: metronomeAuthConfig,
		schema: MetronomeSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: metronomeEndpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: metronomeEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof metronomeEndpoints
		>,
		endpointSchemas: metronomeEndpointSchemas,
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
				MetronomePluginOptions,
				typeof metronomeAuthConfig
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
			if (!key) throw new AuthMissingError('metronome', 'api_key');
			return key;
		},
	};
}

export {
	metronomeEndpointInputSchemas,
	metronomeEndpointOutputSchemas,
} from './endpoints/types';
