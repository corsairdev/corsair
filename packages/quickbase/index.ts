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
	quickbaseEndpointMeta,
	quickbaseEndpointSchemas,
	quickbaseEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { QuickbaseSchema } from './schema';

export const quickbaseAuthConfig = {
	api_key: { account: ['subdomain'] },
} as const satisfies PluginAuthConfig;

export type QuickbasePluginOptions = {
	authType?: 'api_key';
	key?: string;
	subdomain?: string;
	hooks?: QuickbasePlugin<QuickbasePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof quickbaseEndpoints>;
};

export type QuickbaseContext = CorsairPluginContext<
	typeof QuickbaseSchema,
	QuickbasePluginOptions,
	undefined,
	typeof quickbaseAuthConfig
>;
export type QuickbaseBoundEndpoints = BindEndpoints<typeof quickbaseEndpoints>;

export type QuickbasePlugin<T extends QuickbasePluginOptions> = CorsairPlugin<
	'quickbase',
	typeof QuickbaseSchema,
	typeof quickbaseEndpoints,
	{},
	T,
	'api_key',
	typeof quickbaseAuthConfig
>;

export { quickbaseEndpointSchemas };

export function quickbase<const T extends QuickbasePluginOptions>(
	incoming: QuickbasePluginOptions & T = {} as QuickbasePluginOptions & T,
): QuickbasePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'quickbase',
		authConfig: quickbaseAuthConfig,
		schema: QuickbaseSchema,
		options,
		hooks: options.hooks,
		endpoints: quickbaseEndpoints,
		webhooks: {},
		endpointMeta: quickbaseEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof quickbaseEndpoints
		>,
		endpointSchemas: quickbaseEndpointSchemas,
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
				QuickbasePluginOptions,
				typeof quickbaseAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';

			async function stored(
				get: () => Promise<string | null | undefined> | undefined,
			) {
				try {
					return await get();
				} catch (error) {
					if (error instanceof Error && /no dek found/i.test(error.message))
						return undefined;
					throw error;
				}
			}
			const token = await stored(() => ctx.keys?.get_api_key?.());
			const domain = await stored(() => ctx.keys?.get_subdomain?.());
			const local =
				!token &&
				!domain &&
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const key = local ? options.key : token;
			const subdomain = local ? options.subdomain : domain;
			if (
				!key?.trim() ||
				/[\r\n\x00]/.test(key) ||
				!subdomain ||
				!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(subdomain)
			)
				throw new AuthMissingError('quickbase', 'api_key');
			return JSON.stringify({ key, subdomain });
		},
	};
}

export {
	quickbaseEndpointInputSchemas,
	quickbaseEndpointOutputSchemas,
} from './endpoints/types';
