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
	printifyEndpointMeta,
	printifyEndpointSchemas,
	printifyEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { PrintifySchema } from './schema';
import { match, route, webhookSchemas, webhooks } from './webhooks';

export const printifyAuthConfig = {
	api_key: { account: ['webhook_signing_secret', 'webhook_shop_id'] as const },
} as const satisfies PluginAuthConfig;

export type PrintifyPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: PrintifyPlugin<PrintifyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof printifyEndpoints>;
};

export type PrintifyContext = CorsairPluginContext<
	typeof PrintifySchema,
	PrintifyPluginOptions,
	undefined,
	typeof printifyAuthConfig
>;
export type PrintifyBoundEndpoints = BindEndpoints<typeof printifyEndpoints>;

export type PrintifyPlugin<T extends PrintifyPluginOptions> = CorsairPlugin<
	'printify',
	typeof PrintifySchema,
	typeof printifyEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof printifyAuthConfig
>;

export { printifyEndpointSchemas };

export function printify<const T extends PrintifyPluginOptions>(
	incoming: PrintifyPluginOptions & T = {} as PrintifyPluginOptions & T,
): PrintifyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'printify',
		authConfig: printifyAuthConfig,
		schema: PrintifySchema,
		options,
		hooks: options.hooks,
		endpoints: printifyEndpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: printifyEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof printifyEndpoints
		>,
		endpointSchemas: printifyEndpointSchemas,
		pluginWebhookMatcher: match,
		pluginTenantWebhookMatcher: route,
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
			ctx: KeyBuilderContext<PrintifyPluginOptions, typeof printifyAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const [shop, secret] = await Promise.all([
					storedValue(() => ctx.keys?.get_webhook_shop_id?.()),
					storedValue(() => ctx.keys?.get_webhook_signing_secret?.()),
				]);
				return shop && secret && /^\d+$/.test(shop) && !/[\r\n]/.test(secret)
					? shop + '\n' + secret
					: '';
			}
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());

			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				!saved;
			const key = fallback ? options.key : saved;
			if (!key) throw new AuthMissingError('printify', 'api_key');
			return key;
		},
	};
}

export {
	printifyEndpointInputSchemas,
	printifyEndpointOutputSchemas,
} from './endpoints/types';
