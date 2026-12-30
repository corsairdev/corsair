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
import { LumaSchema } from './schema';
import {
	matchLuma,
	matchLumaTenant,
	webhookSchemas,
	webhooks,
} from './webhooks/events';

const authConfig = {
	api_key: { account: ['webhook_route', 'calendar_id'] as const },
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends LumaOptions> = CorsairPlugin<
	'luma',
	typeof LumaSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof authConfig
>;
type WebhookHooks = NonNullable<Plugin<LumaOptions>['webhookHooks']>;
type AfterHooks<T> = {
	[K in keyof T]?: 'after' extends keyof NonNullable<T[K]>
		? Pick<NonNullable<T[K]>, 'after'>
		: AfterHooks<NonNullable<T[K]>>;
};
export type LumaOptions = {
	authType?: PickAuth<'api_key'>;
	/** Calendar or organization API key for the default tenant. */
	key?: string;
	/** Default calendar for a Luma organization key. */
	calendarId?: string;
	hooks?: Plugin<LumaOptions>['hooks'];
	webhookHooks?: AfterHooks<WebhookHooks>;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type LumaContext = CorsairPluginContext<
	typeof LumaSchema,
	LumaOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<LumaOptions, typeof authConfig>;

export {
	LumaSchema,
	endpointSchemas as lumaEndpointSchemas,
	webhookSchemas as lumaWebhookSchemas,
};
export type {
	LumaEndpointInputs,
	LumaEndpointOutputs,
	LumaOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function luma<const T extends LumaOptions>(
	options: LumaOptions & T = {} as LumaOptions & T,
): Plugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	const webhookHooks = Object.fromEntries(
		Object.entries(options.webhookHooks ?? {}).map(([group, hooks]) => [
			group,
			Object.fromEntries(
				Object.entries(hooks ?? {}).map(([action, hook]) => [
					action,
					{ after: (hook as { after?: unknown } | undefined)?.after },
				]),
			),
		]),
	) as WebhookHooks;
	return {
		id: 'luma',
		options: { ...options, authType: 'api_key' },
		schema: LumaSchema,
		authConfig,
		hooks: options.hooks,
		endpoints,
		endpointSchemas,
		endpointMeta,
		webhooks,
		webhookSchemas,
		webhookHooks,
		pluginWebhookMatcher: (request) =>
			matchLuma(request) &&
			Object.values(webhooks).some((group) =>
				Object.values(group).some((event) => event.match(request)),
			),
		pluginTenantWebhookMatcher: matchLumaTenant,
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
			if (source === 'webhook') {
				const [route, secret] = await Promise.all([
					readStored(() => ctx.keys?.get_webhook_route()),
					readStored(() => ctx.keys?.get_webhook_signature()),
				]);
				return JSON.stringify({ route, secret });
			}
			const [stored, storedCalendar] = await Promise.all([
				readStored(() => ctx.keys?.get_api_key()),
				readStored(() => ctx.keys?.get_calendar_id()),
			]);
			const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
			const token = stored || (defaultTenant ? options.key : undefined);
			const calendarId =
				storedCalendar || (defaultTenant ? options.calendarId : undefined);
			if (!token) throw new AuthMissingError('luma', 'api_key');
			return JSON.stringify({ token, calendarId });
		},
	};
}
