import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { createKeyBuilder } from './auth';

import {
	apitemplateEndpointMeta,
	apitemplateEndpointSchemas,
	apitemplateEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { APITemplateSchema } from './schema';

export const apitemplateAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type APITemplatePluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: APITemplatePlugin<APITemplatePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof apitemplateEndpoints>;
};

export type APITemplateContext = CorsairPluginContext<
	typeof APITemplateSchema,
	APITemplatePluginOptions,
	undefined,
	typeof apitemplateAuthConfig
>;
export type APITemplateBoundEndpoints = BindEndpoints<
	typeof apitemplateEndpoints
>;

export type APITemplatePlugin<T extends APITemplatePluginOptions> =
	CorsairPlugin<
		'apitemplate',
		typeof APITemplateSchema,
		typeof apitemplateEndpoints,
		{},
		T,
		'api_key',
		typeof apitemplateAuthConfig
	>;

export { apitemplateEndpointSchemas };

const paidOperations = new Set(
	Object.entries(apitemplateEndpointMeta)
		.filter(([, meta]) => meta.riskLevel === 'destructive')
		.map(([path]) => path),
);

// All factory settings are optional. The empty default needs the generic
// type because callers can narrow individual settings to literal values.
export function apitemplate<const T extends APITemplatePluginOptions>(
	incoming: APITemplatePluginOptions & T = {} as APITemplatePluginOptions & T,
): APITemplatePlugin<T> {
	const options = {
		...incoming,
		permissions: {
			...incoming.permissions,
			mode: incoming.permissions?.mode ?? ('cautious' as const),
		},
		authType: 'api_key' as const,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	let guardName = 'APITEMPLATE_PAID_SUBMISSION';
	while (Object.hasOwn(caller, guardName)) guardName += '_';
	return {
		id: 'apitemplate',
		authConfig: apitemplateAuthConfig,
		schema: APITemplateSchema,
		options,
		hooks: options.hooks,
		endpoints: apitemplateEndpoints,
		webhooks: {},
		endpointMeta: apitemplateEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof apitemplateEndpoints
		>,
		endpointSchemas: apitemplateEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			// Core retries the entire operation. Run the caller's error callback for
			// paid submissions, but never use its retry count to repeat a charge.
			[guardName]: {
				match: (_, ctx) => paidOperations.has(ctx.operation),
				handler: async (error, ctx) => {
					const handlers: CorsairErrorHandler = caller;
					const matched = Object.values(handlers).find((entry) =>
						entry?.match(error, ctx),
					);
					await (matched ?? callerDefault)?.handler(error, ctx);
					return { maxRetries: 0 };
				},
			},
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: createKeyBuilder(options.key),
	};
}

export {
	apitemplateEndpointInputSchemas,
	apitemplateEndpointOutputSchemas,
} from './endpoints/types';
