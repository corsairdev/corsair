import type {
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
import { z } from 'zod';
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { WhopSchema } from './schema';
import { matchAccount, matchWhop } from './webhooks';
import { webhookSchemas, webhooks } from './webhooks/catalog';

const authConfig = {
	api_key: {
		account: ['whop_account_id', 'whop_webhook_secret', 'whop_environment'],
	},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends WhopOptions> = CorsairPlugin<
	'whop',
	typeof WhopSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof authConfig
>;
export type WhopEnvironment = 'production' | 'sandbox';

export const endpointAuth = z.tuple([
	z.string().regex(/^[\x21-\x7e]+$/),
	z.enum(['production', 'sandbox']),
]);

export type WhopOptions = {
	environment?: WhopEnvironment;
	authType?: PickAuth<'api_key'>;
	/** Whop API key for the default tenant. */
	key?: string;
	accountId?: string;
	webhookSecret?: string;
	webhookHooks?: Plugin<WhopOptions>['webhookHooks'];
	hooks?: Plugin<WhopOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type WhopContext = CorsairPluginContext<
	typeof WhopSchema,
	WhopOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<WhopOptions, typeof authConfig>;
export { WhopSchema, endpointSchemas as whopEndpointSchemas };
export type {
	WhopEndpointInputs,
	WhopEndpointOutputs,
	WhopOperationId,
} from './endpoints/types';

async function getKey(resolver: () => Promise<string | null | undefined>) {
	try {
		return await resolver();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}
export function whop<const T extends WhopOptions>(
	incoming: WhopOptions & T = {} as WhopOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'whop',
		schema: WhopSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		authConfig,
		endpoints,
		endpointMeta,
		endpointSchemas,
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: matchWhop,
		pluginTenantWebhookMatcher: matchAccount,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([field]) => !Object.hasOwn(custom, field),
				),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			if (source === 'webhook') {
				const local =
					!ctx.keys && (ctx.tenantId ?? 'default') === 'default'
						? options
						: undefined;
				const route =
					(await getKey(() => ctx.keys?.get_whop_account_id())) ??
					local?.accountId;
				const secret =
					(await getKey(() => ctx.keys?.get_whop_webhook_secret())) ??
					local?.webhookSecret;
				return route && secret ? JSON.stringify([route, secret]) : '';
			}
			const key =
				(await getKey(() => ctx.keys?.get_api_key())) ??
				(!ctx.keys && (ctx.tenantId ?? 'default') === 'default'
					? options.key
					: undefined);
			if (!key) throw new AuthMissingError('whop', 'api_key');
			const environment =
				(await getKey(() => ctx.keys?.get_whop_environment())) ??
				options.environment ??
				'production';
			const parsed = endpointAuth.safeParse([key, environment]);
			if (!parsed.success)
				throw new Error('Invalid Whop credential or environment.');
			return JSON.stringify(parsed.data);
		},
	};
}
