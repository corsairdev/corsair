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
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { CloudtalkSchema } from './schema';
import {
	matchCloudtalk,
	matchCloudtalkTenant,
	webhookSchemas,
	webhooks,
} from './webhooks';

const authConfig = {
	api_key: {
		account: [
			'api_secret',
			'webhook_company_id',
			'webhook_signing_secret',
		] as const,
	},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends CloudtalkOptions> = CorsairPlugin<
	'cloudtalk',
	typeof CloudtalkSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof authConfig
>;

type AfterHooks<T> = {
	[K in keyof T]?: 'after' extends keyof NonNullable<T[K]>
		? Pick<NonNullable<T[K]>, 'after'>
		: AfterHooks<NonNullable<T[K]>>;
};
export type CloudtalkOptions = {
	authType?: PickAuth<'api_key'>;
	/** CloudTalk API key for the default tenant. */
	key?: string;
	/** API secret paired with this tenant’s API key. */
	secret?: string;
	companyId?: string;
	signingSecret?: string;
	webhookHooks?: AfterHooks<
		NonNullable<Plugin<CloudtalkOptions>['webhookHooks']>
	>;
	hooks?: Plugin<CloudtalkOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type CloudtalkContext = CorsairPluginContext<
	typeof CloudtalkSchema,
	CloudtalkOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<CloudtalkOptions, typeof authConfig>;

export {
	CloudtalkSchema,
	endpointSchemas as cloudtalkEndpointSchemas,
	webhookSchemas as cloudtalkWebhookSchemas,
};
export type {
	CloudtalkEndpointInputs,
	CloudtalkEndpointOutputs,
	CloudtalkOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function cloudtalk<const T extends CloudtalkOptions>(
	incoming: CloudtalkOptions & T = {} as CloudtalkOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'cloudtalk',
		options,
		schema: CloudtalkSchema,
		authConfig,
		hooks: options.hooks,
		endpoints,
		endpointSchemas,
		endpointMeta,
		webhooks,
		webhookSchemas,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(custom, name),
				),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		pluginWebhookMatcher: matchCloudtalk,
		pluginTenantWebhookMatcher: matchCloudtalkTenant,
		webhookHooks: Object.fromEntries(
			Object.entries(options.webhookHooks ?? {}).map(([group, hooks]) => [
				group,
				Object.fromEntries(
					Object.entries(hooks ?? {}).map(([action, hook]) => [
						action,
						{ after: (hook as { after?: unknown } | undefined)?.after },
					]),
				),
			]),
		) as Plugin<T>['webhookHooks'],
		keyBuilder: async (ctx: KeyContext, source) => {
			if (source === 'webhook') {
				const useDefault = (ctx.tenantId ?? 'default') === 'default';
				const [companyId, signingSecret] = await Promise.all([
					readStored(() => ctx.keys?.get_webhook_company_id()),
					readStored(() => ctx.keys?.get_webhook_signing_secret()),
				]);
				if (companyId || signingSecret)
					return JSON.stringify({ companyId, signingSecret });
				return JSON.stringify(
					useDefault
						? {
								companyId: options.companyId,
								signingSecret: options.signingSecret,
							}
						: {},
				);
			}
			const [storedKey, storedSecret] = await Promise.all([
				readStored(() => ctx.keys?.get_api_key()),
				readStored(() => ctx.keys?.get_api_secret()),
			]);
			const useDefault =
				(ctx.tenantId ?? 'default') === 'default' &&
				!storedKey &&
				!storedSecret;
			const key = storedKey || (useDefault ? options.key : undefined);
			const secret = storedSecret || (useDefault ? options.secret : undefined);
			if (!key || !secret) throw new AuthMissingError('cloudtalk', 'api_key');
			return JSON.stringify({ key, secret });
		},
	};
}
