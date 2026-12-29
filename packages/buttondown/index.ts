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
import { requiresKey } from './endpoints/routes';
import { errorHandlers } from './error-handlers';
import { ButtondownSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const buttondownAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ButtondownPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Buttondown API key. A stored account key takes precedence. */
	key?: string;
	/** The Buttondown signing secret for the default tenant. */
	webhookSecret?: string;
	/** With Hub configured, allow direct removal only of these manually managed Buttondown receiver IDs. */
	manualWebhookIds?: readonly string[];
	hooks?: ButtondownPlugin<ButtondownPluginOptions>['hooks'];
	webhookHooks?: ButtondownPlugin<ButtondownPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ButtondownContext = CorsairPluginContext<
	typeof ButtondownSchema,
	ButtondownPluginOptions,
	undefined,
	typeof buttondownAuthConfig
>;
export type ButtondownBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ButtondownPlugin<T extends ButtondownPluginOptions> = CorsairPlugin<
	'buttondown',
	typeof ButtondownSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof buttondownAuthConfig
>;

export { endpointSchemas as buttondownEndpointSchemas };
export {
	buttondownEndpointInputSchemas,
	buttondownEndpointOutputSchemas,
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

export function buttondown<const T extends ButtondownPluginOptions>(
	incoming: ButtondownPluginOptions & T = {} as ButtondownPluginOptions & T,
): ButtondownPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'buttondown',
		authConfig: buttondownAuthConfig,
		schema: ButtondownSchema,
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
				ButtondownPluginOptions,
				typeof buttondownAuthConfig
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
					throw new AuthMissingError('buttondown', 'webhook_signature');
				return secret;
			}
			if (
				source !== 'endpoint' ||
				(ctx.meteredOperationId && !requiresKey(ctx.meteredOperationId))
			)
				return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('buttondown', 'api_key');
			return key;
		},
	};
}
