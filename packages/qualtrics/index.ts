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
import { connectionSchema } from './config';
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { QualtricsSchema } from './schema';
import {
	matchBrand,
	matchQualtrics,
	webhookSchemas,
	webhooks,
} from './webhooks';

const authConfig = {
	api_key: {
		account: ['datacenter', 'qualtrics_brand_id', 'qualtrics_shared_key'],
	},
} as const satisfies PluginAuthConfig;

const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends QualtricsOptions> = CorsairPlugin<
	'qualtrics',
	typeof QualtricsSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof authConfig
>;

export type QualtricsOptions = {
	authType?: PickAuth<'api_key'>;
	/** API token for the default tenant. */
	key?: string;
	/** Qualtrics datacenter ID for the default tenant, for example yul1. */
	datacenter?: string;
	brandId?: string;
	webhookSecret?: string;
	webhookHooks?: Plugin<QualtricsOptions>['webhookHooks'];
	hooks?: Plugin<QualtricsOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type QualtricsContext = CorsairPluginContext<
	typeof QualtricsSchema,
	QualtricsOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<QualtricsOptions, typeof authConfig>;

export { QualtricsSchema, endpointSchemas as qualtricsEndpointSchemas };
export type {
	QualtricsEndpointInputs,
	QualtricsEndpointOutputs,
	QualtricsOperationId,
} from './endpoints/types';

async function stored(get: () => Promise<string | null | undefined>) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function qualtrics<const T extends QualtricsOptions>(
	incoming: QualtricsOptions & T = {} as QualtricsOptions & T,
): Plugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'qualtrics',
		schema: QualtricsSchema,
		authConfig,
		options,
		hooks: options.hooks,
		endpoints,
		endpointMeta,
		endpointSchemas,
		webhooks,
		webhookHooks: options.webhookHooks,
		webhookSchemas,
		pluginWebhookMatcher: matchQualtrics,
		pluginTenantWebhookMatcher: matchBrand,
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
			const local =
				!ctx.keys && (ctx.tenantId ?? 'default') === 'default'
					? options
					: undefined;
			if (source === 'webhook') {
				const [savedBrand, savedSecret] = await Promise.all([
					stored(() => ctx.keys?.get_qualtrics_brand_id()),
					stored(() => ctx.keys?.get_qualtrics_shared_key()),
				]);
				const brand = savedBrand ?? local?.brandId;
				const secret =
					savedSecret ??
					(savedBrand && savedBrand !== local?.brandId
						? undefined
						: local?.webhookSecret);
				return brand ? JSON.stringify({ brand, secret }) : '';
			}
			const [token, datacenter] = await Promise.all([
				stored(() => ctx.keys?.get_api_key()),
				stored(() => ctx.keys?.get_datacenter()),
			]);
			const parsed = connectionSchema.safeParse({
				token:
					token ??
					(datacenter && datacenter !== local?.datacenter
						? undefined
						: local?.key),
				datacenter: datacenter ?? local?.datacenter,
			});
			if (!parsed.success) throw new AuthMissingError('qualtrics', 'api_key');
			return JSON.stringify(parsed.data);
		},
	};
}
