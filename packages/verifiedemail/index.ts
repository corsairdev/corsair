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
import { resolveApiKey } from './client';

import {
	verifiedemailEndpointMeta,
	verifiedemailEndpointSchemas,
	verifiedemailEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { VerifiedEmailSchema } from './schema';

export const verifiedemailAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type VerifiedEmailPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: VerifiedEmailPlugin<VerifiedEmailPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof verifiedemailEndpoints>;
};

export type VerifiedEmailContext = CorsairPluginContext<
	typeof VerifiedEmailSchema,
	VerifiedEmailPluginOptions,
	undefined,
	typeof verifiedemailAuthConfig
>;
export type VerifiedEmailBoundEndpoints = BindEndpoints<
	typeof verifiedemailEndpoints
>;

export type VerifiedEmailPlugin<T extends VerifiedEmailPluginOptions> =
	CorsairPlugin<
		'verifiedemail',
		typeof VerifiedEmailSchema,
		typeof verifiedemailEndpoints,
		{},
		T,
		'api_key',
		typeof verifiedemailAuthConfig
	>;

export { verifiedemailEndpointSchemas };

// All plugin options are optional. The empty default needs the same generic
// type as supplied options so callers keep their inferred hook types.
export function verifiedemail<const T extends VerifiedEmailPluginOptions>(
	incoming: VerifiedEmailPluginOptions & T = {} as VerifiedEmailPluginOptions &
		T,
): VerifiedEmailPlugin<T> {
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
		id: 'verifiedemail',
		authConfig: verifiedemailAuthConfig,
		schema: VerifiedEmailSchema,
		options,
		hooks: options.hooks,
		endpoints: verifiedemailEndpoints,
		webhooks: {},
		endpointMeta:
			verifiedemailEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof verifiedemailEndpoints
			>,
		endpointSchemas: verifiedemailEndpointSchemas,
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
				VerifiedEmailPluginOptions,
				typeof verifiedemailAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	verifiedemailEndpointInputSchemas,
	verifiedemailEndpointOutputSchemas,
} from './endpoints/types';
