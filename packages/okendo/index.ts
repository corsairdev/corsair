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
	okendoEndpointMeta,
	okendoEndpointSchemas,
	okendoEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { OkendoSchema } from './schema';
import { match, webhookSchemas, webhooks } from './webhooks';

export const okendoAuthConfig = {
	api_key: { account: ['webhook_signing_secret', 'user_id'] as const },
} as const satisfies PluginAuthConfig;

export type OkendoPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	userId?: string;
	webhookHooks?: OkendoPlugin<OkendoPluginOptions>['webhookHooks'];
	hooks?: OkendoPlugin<OkendoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof okendoEndpoints>;
};

export type OkendoContext = CorsairPluginContext<
	typeof OkendoSchema,
	OkendoPluginOptions,
	undefined,
	typeof okendoAuthConfig
>;
export type OkendoBoundEndpoints = BindEndpoints<typeof okendoEndpoints>;

export type OkendoPlugin<T extends OkendoPluginOptions> = CorsairPlugin<
	'okendo',
	typeof OkendoSchema,
	typeof okendoEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof okendoAuthConfig
>;

export { okendoEndpointSchemas };

export function okendo<const T extends OkendoPluginOptions>(
	incoming: OkendoPluginOptions & T = {} as OkendoPluginOptions & T,
): OkendoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'okendo',
		authConfig: okendoAuthConfig,
		schema: OkendoSchema,
		options,
		hooks: options.hooks,
		endpoints: okendoEndpoints,
		webhookHooks: options.webhookHooks,
		webhooks,
		webhookSchemas,
		endpointMeta: okendoEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof okendoEndpoints
		>,
		endpointSchemas: okendoEndpointSchemas,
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
			ctx: KeyBuilderContext<OkendoPluginOptions, typeof okendoAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const [savedIdentity, secret] = await Promise.all([
					storedValue(() => ctx.keys?.get_user_id?.()),
					storedValue(() => ctx.keys?.get_webhook_signing_secret?.()),
				]);
				const user = savedIdentity ?? (fallback ? options.userId : undefined);
				return user && secret && !/[\r\n]/.test(user) && !/[\r\n]/.test(secret)
					? user + '\n' + secret
					: '';
			}
			if (source !== 'endpoint') return '';
			const second = await storedValue(() => ctx.keys?.get_user_id?.());
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());

			const key = saved ?? (fallback ? options.key : undefined);
			const other = second ?? (fallback ? options.userId : undefined);
			if (
				!other ||
				!/^[!-~]+$/.test(other) ||
				other.includes(':') ||
				!key ||
				!/^[!-~]+$/.test(key)
			)
				throw new AuthMissingError('okendo', 'api_key');
			return other + ':' + key;
		},
	};
}
export {
	okendoEndpointInputSchemas,
	okendoEndpointOutputSchemas,
} from './endpoints/types';
