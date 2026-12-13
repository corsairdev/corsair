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
	braintrustEndpointMeta,
	braintrustEndpointSchemas,
	braintrustEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { BraintrustSchema } from './schema';

export const braintrustAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BraintrustPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: BraintrustPlugin<BraintrustPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof braintrustEndpoints>;
};

export type BraintrustContext = CorsairPluginContext<
	typeof BraintrustSchema,
	BraintrustPluginOptions,
	undefined,
	typeof braintrustAuthConfig
>;
export type BraintrustBoundEndpoints = BindEndpoints<
	typeof braintrustEndpoints
>;

export type BraintrustPlugin<T extends BraintrustPluginOptions> = CorsairPlugin<
	'braintrust',
	typeof BraintrustSchema,
	typeof braintrustEndpoints,
	{},
	T,
	'api_key',
	typeof braintrustAuthConfig
>;

export { braintrustEndpointSchemas };

export function braintrust<const T extends BraintrustPluginOptions>(
	incoming: BraintrustPluginOptions & T = {} as BraintrustPluginOptions & T,
): BraintrustPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'braintrust',
		authConfig: braintrustAuthConfig,
		schema: BraintrustSchema,
		options,
		hooks: options.hooks,
		endpoints: braintrustEndpoints,
		webhooks: {},
		endpointMeta: braintrustEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof braintrustEndpoints
		>,
		endpointSchemas: braintrustEndpointSchemas,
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
				BraintrustPluginOptions,
				typeof braintrustAuthConfig
			>,
			source,
		) => {
			const local =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			if (source !== 'endpoint') return '';
			const key = saved || (local ? options.key : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('braintrust', 'api_key');
			return key;
		},
	};
}

export {
	braintrustEndpointInputSchemas,
	braintrustEndpointOutputSchemas,
} from './endpoints/types';
