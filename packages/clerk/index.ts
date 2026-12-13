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
	clerkEndpointMeta,
	clerkEndpointSchemas,
	clerkEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ClerkSchema } from './schema';

export const clerkAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ClerkPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: ClerkPlugin<ClerkPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof clerkEndpoints>;
};

export type ClerkContext = CorsairPluginContext<
	typeof ClerkSchema,
	ClerkPluginOptions,
	undefined,
	typeof clerkAuthConfig
>;
export type ClerkBoundEndpoints = BindEndpoints<typeof clerkEndpoints>;

export type ClerkPlugin<T extends ClerkPluginOptions> = CorsairPlugin<
	'clerk',
	typeof ClerkSchema,
	typeof clerkEndpoints,
	{},
	T,
	'api_key',
	typeof clerkAuthConfig
>;

export { clerkEndpointSchemas };

export function clerk<const T extends ClerkPluginOptions>(
	incoming: ClerkPluginOptions & T = {} as ClerkPluginOptions & T,
): ClerkPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'clerk',
		authConfig: clerkAuthConfig,
		schema: ClerkSchema,
		options,
		hooks: options.hooks,
		endpoints: clerkEndpoints,
		webhooks: {},
		endpointMeta: clerkEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof clerkEndpoints
		>,
		endpointSchemas: clerkEndpointSchemas,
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
			ctx: KeyBuilderContext<ClerkPluginOptions, typeof clerkAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ||
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key?.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('clerk', 'api_key');
			return key;
		},
	};
}

export {
	clerkEndpointInputSchemas,
	clerkEndpointOutputSchemas,
} from './endpoints/types';
