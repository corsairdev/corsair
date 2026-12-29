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
import { SemgrepSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const semgrepAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SemgrepPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Semgrep API key. A stored account key takes precedence. */
	key?: string;
	webhookSecret?: string;
	webhookHooks?: SemgrepPlugin<SemgrepPluginOptions>['webhookHooks'];
	hooks?: SemgrepPlugin<SemgrepPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SemgrepContext = CorsairPluginContext<
	typeof SemgrepSchema,
	SemgrepPluginOptions,
	undefined,
	typeof semgrepAuthConfig
>;
export type SemgrepBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SemgrepPlugin<T extends SemgrepPluginOptions> = CorsairPlugin<
	'semgrep',
	typeof SemgrepSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof semgrepAuthConfig
>;

export { endpointSchemas as semgrepEndpointSchemas };
export {
	semgrepEndpointInputSchemas,
	semgrepEndpointOutputSchemas,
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

export function semgrep<const T extends SemgrepPluginOptions>(
	incoming: SemgrepPluginOptions & T = {} as SemgrepPluginOptions & T,
): SemgrepPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'semgrep',
		authConfig: semgrepAuthConfig,
		schema: SemgrepSchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectHooks(options.webhookHooks),

		endpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		pluginWebhookMatcher: match,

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
			ctx: KeyBuilderContext<SemgrepPluginOptions, typeof semgrepAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('semgrep', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('semgrep', 'api_key');
			return key;
		},
	};
}
