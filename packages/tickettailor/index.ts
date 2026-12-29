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
import { TicketTailorSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const tickettailorAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type TicketTailorPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Box office API key. A stored account key takes precedence. */
	key?: string;
	/** Webhook signing secret for the default tenant. */
	webhookSecret?: string;
	hooks?: TicketTailorPlugin<TicketTailorPluginOptions>['hooks'];
	webhookHooks?: TicketTailorPlugin<TicketTailorPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TicketTailorContext = CorsairPluginContext<
	typeof TicketTailorSchema,
	TicketTailorPluginOptions,
	undefined,
	typeof tickettailorAuthConfig
>;
export type TicketTailorBoundEndpoints = BindEndpoints<typeof endpoints>;
export type TicketTailorPlugin<T extends TicketTailorPluginOptions> =
	CorsairPlugin<
		'tickettailor',
		typeof TicketTailorSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof tickettailorAuthConfig
	>;

export { endpointSchemas as tickettailorEndpointSchemas };
export {
	tickettailorEndpointInputSchemas,
	tickettailorEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function tickettailor<const T extends TicketTailorPluginOptions>(
	incoming: TicketTailorPluginOptions & T = {} as TicketTailorPluginOptions & T,
): TicketTailorPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'tickettailor',
		authConfig: tickettailorAuthConfig,
		schema: TicketTailorSchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectHooks(options.webhookHooks),
		endpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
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
				TicketTailorPluginOptions,
				typeof tickettailorAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('tickettailor', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint' || ctx.meteredOperationId === 'account.ping')
				return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('tickettailor', 'api_key');
			return key;
		},
	};
}
