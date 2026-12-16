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
import { storedValue } from './client';
import {
	anthropicEndpointMeta,
	anthropicEndpointSchemas,
	anthropicEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { AnthropicSchema } from './schema';

export const anthropicAuthConfig = {
	api_key: { account: ['workspace_id'] as const },
} as const satisfies PluginAuthConfig;

export type AnthropicPluginOptions = {
	authType?: 'api_key';
	/** A Claude Developer API key. */
	key?: string;
	/** Workspace for the default tenant when no workspace is stored. */
	workspaceId?: string;
	hooks?: AnthropicPlugin<AnthropicPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof anthropicEndpoints>;
};

export type AnthropicContext = CorsairPluginContext<
	typeof AnthropicSchema,
	AnthropicPluginOptions,
	undefined,
	typeof anthropicAuthConfig
>;
export type AnthropicBoundEndpoints = BindEndpoints<typeof anthropicEndpoints>;

export type AnthropicPlugin<T extends AnthropicPluginOptions> = CorsairPlugin<
	'anthropic',
	typeof AnthropicSchema,
	typeof anthropicEndpoints,
	{},
	T,
	'api_key',
	typeof anthropicAuthConfig
>;

export { anthropicEndpointSchemas };

export function anthropic<const T extends AnthropicPluginOptions>(
	incoming: AnthropicPluginOptions & T = {} as AnthropicPluginOptions & T,
): AnthropicPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'anthropic',
		authConfig: anthropicAuthConfig,
		schema: AnthropicSchema,
		options,
		hooks: options.hooks,
		endpoints: anthropicEndpoints,
		webhooks: {},
		endpointMeta: anthropicEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof anthropicEndpoints
		>,
		endpointSchemas: anthropicEndpointSchemas,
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
				AnthropicPluginOptions,
				typeof anthropicAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const stored = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('anthropic', 'api_key');
			return key;
		},
	};
}

export {
	anthropicEndpointInputSchemas,
	anthropicEndpointOutputSchemas,
} from './endpoints/types';
