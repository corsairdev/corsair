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
	terraformEndpointMeta,
	terraformEndpointSchemas,
	terraformEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TerraformSchema } from './schema';

export const terraformAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type TerraformPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: TerraformPlugin<TerraformPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof terraformEndpoints>;
};

export type TerraformContext = CorsairPluginContext<
	typeof TerraformSchema,
	TerraformPluginOptions,
	undefined,
	typeof terraformAuthConfig
>;
export type TerraformBoundEndpoints = BindEndpoints<typeof terraformEndpoints>;

export type TerraformPlugin<T extends TerraformPluginOptions> = CorsairPlugin<
	'terraform',
	typeof TerraformSchema,
	typeof terraformEndpoints,
	{},
	T,
	'api_key',
	typeof terraformAuthConfig
>;

export { terraformEndpointSchemas };

export function terraform<const T extends TerraformPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: TerraformPluginOptions & T = {} as TerraformPluginOptions & T,
): TerraformPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'terraform',
		authConfig: terraformAuthConfig,
		schema: TerraformSchema,
		options,
		hooks: options.hooks,
		endpoints: terraformEndpoints,
		webhooks: {},
		endpointMeta: terraformEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof terraformEndpoints
		>,
		endpointSchemas: terraformEndpointSchemas,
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
				TerraformPluginOptions,
				typeof terraformAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	terraformEndpointInputSchemas,
	terraformEndpointOutputSchemas,
} from './endpoints/types';
