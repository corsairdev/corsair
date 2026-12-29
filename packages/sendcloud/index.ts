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
import { credentials } from './credentials';
import {
	sendcloudEndpointMeta,
	sendcloudEndpointSchemas,
	sendcloudEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SendcloudSchema } from './schema';
import { match, webhookSchemas, webhooks } from './webhooks';

export const sendcloudAuthConfig = {
	api_key: { account: ['webhook_signing_secret', 'public_key'] as const },
} as const satisfies PluginAuthConfig;

export type SendcloudPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	publicKey?: string;
	webhookHooks?: SendcloudPlugin<SendcloudPluginOptions>['webhookHooks'];
	hooks?: SendcloudPlugin<SendcloudPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sendcloudEndpoints>;
};

export type SendcloudContext = CorsairPluginContext<
	typeof SendcloudSchema,
	SendcloudPluginOptions,
	undefined,
	typeof sendcloudAuthConfig
>;
export type SendcloudBoundEndpoints = BindEndpoints<typeof sendcloudEndpoints>;

export type SendcloudPlugin<T extends SendcloudPluginOptions> = CorsairPlugin<
	'sendcloud',
	typeof SendcloudSchema,
	typeof sendcloudEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof sendcloudAuthConfig
>;

export { sendcloudEndpointSchemas };

export function sendcloud<const T extends SendcloudPluginOptions>(
	incoming: SendcloudPluginOptions & T = {} as SendcloudPluginOptions & T,
): SendcloudPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sendcloud',
		authConfig: sendcloudAuthConfig,
		schema: SendcloudSchema,
		options,
		hooks: options.hooks,
		endpoints: sendcloudEndpoints,
		webhookHooks: options.webhookHooks,
		webhooks,
		webhookSchemas,
		endpointMeta: sendcloudEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof sendcloudEndpoints
		>,
		endpointSchemas: sendcloudEndpointSchemas,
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
				SendcloudPluginOptions,
				typeof sendcloudAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				return (
					(await storedValue(() => ctx.keys?.get_webhook_signing_secret?.())) ??
					(await storedValue(() => ctx.keys?.get_api_key?.())) ??
					(fallback ? options.key : undefined) ??
					''
				);
			}
			if (source !== 'endpoint') return '';

			const stored = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_public_key?.()),
			]);
			const optionValues = [options.key, options.publicKey];
			const parsed = credentials.safeParse(
				stored.map(
					(value, index) =>
						value ?? (fallback ? optionValues[index] : undefined),
				),
			);
			if (!parsed.success) throw new AuthMissingError('sendcloud', 'api_key');
			return JSON.stringify(parsed.data);
		},
	};
}
export {
	sendcloudEndpointInputSchemas,
	sendcloudEndpointOutputSchemas,
} from './endpoints/types';
