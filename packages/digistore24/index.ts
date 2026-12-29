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
import { Digistore24Schema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const digistore24AuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type Digistore24PluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: Digistore24Plugin<Digistore24PluginOptions>['hooks'];
	/** The IPN password. */
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type Digistore24Context = CorsairPluginContext<
	typeof Digistore24Schema,
	Digistore24PluginOptions,
	undefined,
	typeof digistore24AuthConfig
>;
export type Digistore24BoundEndpoints = BindEndpoints<typeof endpoints>;
export type Digistore24Plugin<T extends Digistore24PluginOptions> =
	CorsairPlugin<
		'digistore24',
		typeof Digistore24Schema,
		typeof endpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof digistore24AuthConfig
	>;

export { endpointSchemas as digistore24EndpointSchemas };
export {
	digistore24EndpointInputSchemas,
	digistore24EndpointOutputSchemas,
} from './endpoints/types';

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		// An account that has never saved a key has no encryption key yet.
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function digistore24<const T extends Digistore24PluginOptions>(
	incoming: Digistore24PluginOptions & T = {} as Digistore24PluginOptions & T,
): Digistore24Plugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'digistore24',
		authConfig: digistore24AuthConfig,
		schema: Digistore24Schema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks,
		webhookHooks: protectHooks(options.webhookHooks),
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
				Digistore24PluginOptions,
				typeof digistore24AuthConfig
			>,
			source,
		) => {
			// Values from the options belong to the default account only.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await stored(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('digistore24', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('digistore24', 'api_key');
			return key;
		},
	};
}
