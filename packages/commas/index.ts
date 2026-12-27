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
import { CommasSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const commasAuthConfig = {
	api_key: { account: ['environment'] as const },
} as const satisfies PluginAuthConfig;

export type CommasPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	environment?: string;
	hooks?: CommasPlugin<CommasPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type CommasContext = CorsairPluginContext<
	typeof CommasSchema,
	CommasPluginOptions,
	undefined,
	typeof commasAuthConfig
>;
export type CommasBoundEndpoints = BindEndpoints<typeof endpoints>;
export type CommasPlugin<T extends CommasPluginOptions> = CorsairPlugin<
	'commas',
	typeof CommasSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof commasAuthConfig
>;

export { endpointSchemas as commasEndpointSchemas };
export {
	commasEndpointInputSchemas,
	commasEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function commas<const T extends CommasPluginOptions>(
	incoming: CommasPluginOptions & T = {} as CommasPluginOptions & T,
): CommasPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'commas',
		authConfig: commasAuthConfig,
		schema: CommasSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as CommasPlugin<T>['webhookHooks'],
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
			ctx: KeyBuilderContext<CommasPluginOptions, typeof commasAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('commas', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const stored = {
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
				environment: await storedValue(() => ctx.keys?.get_environment?.()),
			};
			// Stored values and options are never mixed: options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { key, environment: given } = inline ? options : stored;
			const environment = given?.trim();
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('commas', 'api_key');
			if (environment && /[^!-~]/.test(environment))
				throw new AuthMissingError('commas', 'environment');
			return JSON.stringify({ key, environment });
		},
	};
}
