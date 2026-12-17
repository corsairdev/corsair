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
import { connection, storedValue } from './client';
import {
	kustomerEndpointMeta,
	kustomerEndpointSchemas,
	kustomerEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { KustomerSchema } from './schema';
import { matches, schemas, tenant, webhooks } from './webhooks';

export const kustomerAuthConfig = {
	api_key: {
		account: ['organization', 'organization_id', 'hook_secret'] as const,
	},
} as const satisfies PluginAuthConfig;

export type KustomerPluginOptions = {
	authType?: 'api_key';
	key?: string;
	organization?: string;
	webhookHooks?: KustomerPlugin<KustomerPluginOptions>['webhookHooks'];
	hooks?: KustomerPlugin<KustomerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof kustomerEndpoints>;
};

export type KustomerContext = CorsairPluginContext<
	typeof KustomerSchema,
	KustomerPluginOptions,
	undefined,
	typeof kustomerAuthConfig
>;
export type KustomerBoundEndpoints = BindEndpoints<typeof kustomerEndpoints>;

export type KustomerPlugin<T extends KustomerPluginOptions> = CorsairPlugin<
	'kustomer',
	typeof KustomerSchema,
	typeof kustomerEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof kustomerAuthConfig
>;

export { kustomerEndpointSchemas };

export function kustomer<const T extends KustomerPluginOptions>(
	incoming: KustomerPluginOptions & T = {} as KustomerPluginOptions & T,
): KustomerPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'kustomer',
		authConfig: kustomerAuthConfig,
		schema: KustomerSchema,
		options,
		hooks: options.hooks,
		endpoints: kustomerEndpoints,
		webhooks,
		webhookSchemas: schemas,
		pluginTenantWebhookMatcher: tenant,
		webhookHooks: options.webhookHooks,
		endpointMeta: kustomerEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof kustomerEndpoints
		>,
		endpointSchemas: kustomerEndpointSchemas,
		pluginWebhookMatcher: matches,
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
			ctx: KeyBuilderContext<KustomerPluginOptions, typeof kustomerAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') {
				const secret = await storedValue(() => ctx.keys?.get_hook_secret?.());
				const org = await storedValue(() => ctx.keys?.get_organization_id?.());
				if (!secret || !org || /[\r\n]/.test(org))
					throw new AuthMissingError('kustomer', 'api_key');
				return org + '\n' + secret;
			}
			const [key, organization] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_organization?.()),
			]);
			const hasHook =
				(await storedValue(() => ctx.keys?.get_hook_secret?.())) ||
				(await storedValue(() => ctx.keys?.get_organization_id?.()));
			const useDefaults =
				!hasHook &&
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				!(key || organization);
			const parsed = connection.safeParse(
				useDefaults ? options : { key, organization },
			);
			if (!parsed.success) throw new AuthMissingError('kustomer', 'api_key');
			return JSON.stringify(parsed.data);
		},
	};
}
export {
	kustomerEndpointInputSchemas,
	kustomerEndpointOutputSchemas,
} from './endpoints/types';
