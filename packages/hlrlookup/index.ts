import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';

import {
	hlrlookupEndpointMeta,
	hlrlookupEndpointSchemas,
	hlrlookupEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { HLRLookupSchema } from './schema';

export const hlrlookupAuthConfig = {
	api_key: { account: ['api_secret'] as const },
} as const satisfies PluginAuthConfig;

export type HLRLookupPluginOptions = {
	authType?: 'api_key';
	key?: string;
	secret?: string;
	hooks?: HLRLookupPlugin<HLRLookupPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof hlrlookupEndpoints>;
};

export type HLRLookupContext = CorsairPluginContext<
	typeof HLRLookupSchema,
	HLRLookupPluginOptions,
	undefined,
	typeof hlrlookupAuthConfig
>;
export type HLRLookupBoundEndpoints = BindEndpoints<typeof hlrlookupEndpoints>;

export type HLRLookupPlugin<T extends HLRLookupPluginOptions> = CorsairPlugin<
	'hlrlookup',
	typeof HLRLookupSchema,
	typeof hlrlookupEndpoints,
	{},
	T,
	'api_key',
	typeof hlrlookupAuthConfig
>;

export { hlrlookupEndpointSchemas };

export function hlrlookup<const T extends HLRLookupPluginOptions>(
	incoming: HLRLookupPluginOptions & T = {} as HLRLookupPluginOptions & T,
): HLRLookupPlugin<T> {
	const options = {
		...incoming,
		authType: 'api_key' as const,
		permissions: {
			...incoming.permissions,
			mode: incoming.permissions?.mode ?? 'cautious',
		},
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'hlrlookup',
		authConfig: hlrlookupAuthConfig,
		schema: HLRLookupSchema,
		options,
		hooks: options.hooks,
		endpoints: hlrlookupEndpoints,
		webhooks: {},
		endpointMeta: hlrlookupEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof hlrlookupEndpoints
		>,
		endpointSchemas: hlrlookupEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
				HLRLookupPluginOptions,
				typeof hlrlookupAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';

			const [storedKey, storedSecret] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_api_secret?.()),
			]);
			const fallback =
				!storedKey &&
				!storedSecret &&
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const key = fallback ? options.key : storedKey;
			const secret = fallback ? options.secret : storedSecret;
			if (!key?.trim() || !secret?.trim() || /[\r\n\x00]/.test(key + secret))
				throw new AuthMissingError('hlrlookup', 'api_key');
			return JSON.stringify({ api_key: key, api_secret: secret });
		},
	};
}

export {
	hlrlookupEndpointInputSchemas,
	hlrlookupEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}
