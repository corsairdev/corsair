import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { SimplybookSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const simplybookAuthConfig = {
	api_key: { account: ['company_login', 'user_login', 'base_url'] as const },
} as const satisfies PluginAuthConfig;

export type SimplybookPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	companyLogin?: string;
	userLogin?: string;
	baseUrl?: string;
	webhookSecret?: string;
	hooks?: SimplybookPlugin<SimplybookPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	/** Host of a company with a domain of its own, such as user-api-v2.booking.example.com. The API User Key is sent there. */
	enterpriseHost?: string;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SimplybookContext = CorsairPluginContext<
	typeof SimplybookSchema,
	SimplybookPluginOptions,
	undefined,
	typeof simplybookAuthConfig
>;
export type SimplybookBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SimplybookPlugin<T extends SimplybookPluginOptions> = CorsairPlugin<
	'simplybook',
	typeof SimplybookSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof simplybookAuthConfig
>;

export { endpointSchemas as simplybookEndpointSchemas };
export {
	simplybookEndpointInputSchemas,
	simplybookEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function simplybook<const T extends SimplybookPluginOptions>(
	incoming: SimplybookPluginOptions & T = {} as SimplybookPluginOptions & T,
): SimplybookPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'simplybook',
		authConfig: simplybookAuthConfig,
		schema: SimplybookSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as SimplybookPlugin<T>['webhookHooks'],
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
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
				SimplybookPluginOptions,
				typeof simplybookAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ||
					(fallback ? options.webhookSecret : undefined);
				if (!secret?.trim())
					throw new AuthMissingError('simplybook', 'webhook_signature');
				return secret.trim();
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('simplybook', 'api_key');
			const companyLogin =
				(await storedValue(() => ctx.keys?.get_company_login?.())) ??
				(fallback ? options.companyLogin : undefined);
			if (!companyLogin || /[^!-~]/.test(companyLogin))
				throw new AuthMissingError('simplybook', 'company_login');
			const userLogin =
				(await storedValue(() => ctx.keys?.get_user_login?.())) ??
				(fallback ? options.userLogin : undefined);
			if (!userLogin || /[^!-~]/.test(userLogin))
				throw new AuthMissingError('simplybook', 'user_login');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl : undefined);
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('simplybook', 'base_url');
			const webhookSecret =
				(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
				(fallback ? options.webhookSecret : undefined);
			if (webhookSecret && /[^!-~]/.test(webhookSecret))
				throw new AuthMissingError('simplybook', 'webhook_signature');
			return JSON.stringify({
				key,
				companyLogin,
				userLogin,
				baseUrl,
				webhookSecret,
				enterpriseHost: options.enterpriseHost,
			});
		},
	};
}
