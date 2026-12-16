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
import { MeetgeekSchema } from './schema';
import {
	matchesMeetgeek,
	matchMeetgeekTenant,
	webhookSchemas,
	webhooks,
} from './webhooks';

const authConfig = {
	api_key: {
		account: ['region', 'webhook_secret', 'webhook_routing_id'] as const,
	},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends MeetgeekOptions> = CorsairPlugin<
	'meetgeek',
	typeof MeetgeekSchema,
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

export type MeetgeekOptions = {
	authType?: PickAuth<'api_key'>;
	/** MeetGeek API key for the default tenant. */
	key?: string;
	region?: 'default' | 'us' | 'eu';
	webhookSecret?: string;
	routingId?: string;
	webhookHooks?: AfterHooks<
		NonNullable<Plugin<MeetgeekOptions>['webhookHooks']>
	>;
	hooks?: Plugin<MeetgeekOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type MeetgeekContext = CorsairPluginContext<
	typeof MeetgeekSchema,
	MeetgeekOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<MeetgeekOptions, typeof authConfig>;

export {
	MeetgeekSchema,
	endpointSchemas as meetgeekEndpointSchemas,
	webhookSchemas as meetgeekWebhookSchemas,
};
export type {
	MeetgeekEndpointInputs,
	MeetgeekEndpointOutputs,
	MeetgeekOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function meetgeek<const T extends MeetgeekOptions>(
	incoming: MeetgeekOptions & T = {} as MeetgeekOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'meetgeek',
		options,
		schema: MeetgeekSchema,
		authConfig,
		hooks: options.hooks,
		endpoints,
		endpointSchemas,
		endpointMeta,
		webhooks,
		webhookSchemas,
		webhookHooks: {
			analysis: Object.fromEntries(
				Object.entries(options.webhookHooks?.analysis ?? {}).map(
					([name, hook]) => [name, { after: hook?.after }],
				),
			),
		} as Plugin<T>['webhookHooks'],
		pluginWebhookMatcher: matchesMeetgeek,
		pluginTenantWebhookMatcher: matchMeetgeekTenant,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(custom, name),
				),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const secret =
					(await readStored(() => ctx.keys?.get_webhook_secret())) ||
					(defaultTenant ? options.webhookSecret : undefined);
				const routingId =
					(await readStored(() => ctx.keys?.get_webhook_routing_id())) ||
					(defaultTenant ? options.routingId : undefined);
				return JSON.stringify({ secret, routingId });
			}
			const key =
				(await readStored(() => ctx.keys?.get_api_key())) ||
				(defaultTenant ? options.key : undefined);
			const region =
				(await readStored(() => ctx.keys?.get_region())) ||
				(defaultTenant ? options.region : undefined) ||
				'default';
			if (!key) throw new AuthMissingError('meetgeek', 'api_key');
			if (!['default', 'eu', 'us'].includes(region))
				throw new Error('Invalid MeetGeek region.');
			return JSON.stringify({ key, region });
		},
	};
}
