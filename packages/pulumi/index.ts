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
import { PulumiSchema } from './schema';
import {
	guardHooks,
	match,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const pulumiAuthConfig = {
	api_key: { account: [] },
} as const satisfies PluginAuthConfig;

export type PulumiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookSecret?: string;
	webhookHooks?: PulumiPlugin<PulumiPluginOptions>['webhookHooks'];
	hooks?: PulumiPlugin<PulumiPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PulumiContext = CorsairPluginContext<
	typeof PulumiSchema,
	PulumiPluginOptions,
	undefined,
	typeof pulumiAuthConfig
>;
export type PulumiBoundEndpoints = BindEndpoints<typeof endpoints>;
export type PulumiPlugin<T extends PulumiPluginOptions> = CorsairPlugin<
	'pulumi',
	typeof PulumiSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof pulumiAuthConfig
>;

export { endpointSchemas as pulumiEndpointSchemas };
export {
	pulumiEndpointInputSchemas,
	pulumiEndpointOutputSchemas,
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

export function pulumi<const T extends PulumiPluginOptions>(
	incoming: PulumiPluginOptions & T = {} as PulumiPluginOptions & T,
): PulumiPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'pulumi',
		authConfig: pulumiAuthConfig,
		schema: PulumiSchema,
		options,
		hooks: options.hooks,

		endpoints,
		webhookHooks: guardHooks(options.webhookHooks),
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
			ctx: KeyBuilderContext<PulumiPluginOptions, typeof pulumiAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('pulumi', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[\r\n]/.test(key))
				throw new AuthMissingError('pulumi', 'api_key');
			return JSON.stringify({
				key,
				tenant: ctx.tenantId,
				account: Reflect.get(ctx, 'accountId'),
			});
		},
	};
}
