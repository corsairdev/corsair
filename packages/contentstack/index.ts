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
import type { ContentstackRegion } from './config';
import { connectionSchema } from './config';
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { ContentstackSchema } from './schema';
import {
	matchContentstack,
	matchStack,
	webhookSchemas,
	webhooks,
} from './webhooks';

const authConfig = {
	api_key: { account: ['stack_key', 'region', 'contentstack_hmac_secret'] },
} as const satisfies PluginAuthConfig;

const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends ContentstackOptions> = CorsairPlugin<
	'contentstack',
	typeof ContentstackSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof authConfig
>;

export type ContentstackOptions = {
	authType?: PickAuth<'api_key'>;
	/** Stack Management Token for the default tenant. */
	key?: string;
	/** Stack API key for the default tenant. */
	stackKey?: string;
	region?: ContentstackRegion;
	/** Organization HMAC signing secret for the default stack. */
	webhookSecret?: string;
	hooks?: Plugin<ContentstackOptions>['hooks'];
	webhookHooks?: Plugin<ContentstackOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ContentstackContext = CorsairPluginContext<
	typeof ContentstackSchema,
	ContentstackOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<ContentstackOptions, typeof authConfig>;

export { ContentstackSchema, endpointSchemas as contentstackEndpointSchemas };
export type {
	ContentstackEndpointInputs,
	ContentstackEndpointOutputs,
	ContentstackOperationId,
} from './endpoints/types';

async function stored(get: () => Promise<string | null | undefined>) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function contentstack<const T extends ContentstackOptions>(
	incoming: ContentstackOptions & T = {} as ContentstackOptions & T,
): Plugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'contentstack',
		schema: ContentstackSchema,
		authConfig,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints,
		endpointMeta,
		endpointSchemas,
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: matchContentstack,
		pluginTenantWebhookMatcher: matchStack,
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
			const [stack, region, credential] = await Promise.all([
				stored(() => ctx.keys?.get_stack_key()),
				stored(() => ctx.keys?.get_region()),
				source === 'endpoint'
					? stored(() => ctx.keys?.get_api_key())
					: stored(() => ctx.keys?.get_contentstack_hmac_secret()),
			]);
			const stackKey = stack ?? local?.stackKey;
			const input = {
				stackKey,
				region: region ?? local?.region ?? (local ? 'aws-na' : undefined),
				...(source === 'endpoint'
					? {
							token:
								credential ??
								(stack && stack !== local?.stackKey ? undefined : local?.key),
						}
					: {
							webhookSecret:
								credential ??
								(stack && stack !== local?.stackKey
									? undefined
									: local?.webhookSecret),
						}),
			};
			const parsed = connectionSchema.safeParse(input);
			if (parsed.success && (source === 'webhook' || parsed.data.token))
				return JSON.stringify(parsed.data);
			if (source === 'webhook') return '';
			throw new AuthMissingError('contentstack', 'api_key');
		},
	};
}
