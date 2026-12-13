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
	hackmdEndpointMeta,
	hackmdEndpointSchemas,
	hackmdEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { HackmdSchema } from './schema';

export const hackmdAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type HackmdPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: HackmdPlugin<HackmdPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof hackmdEndpoints>;
};

export type HackmdContext = CorsairPluginContext<
	typeof HackmdSchema,
	HackmdPluginOptions,
	undefined,
	typeof hackmdAuthConfig
>;
export type HackmdBoundEndpoints = BindEndpoints<typeof hackmdEndpoints>;

export type HackmdPlugin<T extends HackmdPluginOptions> = CorsairPlugin<
	'hackmd',
	typeof HackmdSchema,
	typeof hackmdEndpoints,
	{},
	T,
	'api_key',
	typeof hackmdAuthConfig
>;

export { hackmdEndpointSchemas };

export function hackmd<const T extends HackmdPluginOptions>(
	incoming: HackmdPluginOptions & T = {} as HackmdPluginOptions & T,
): HackmdPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'hackmd',
		authConfig: hackmdAuthConfig,
		schema: HackmdSchema,
		options,
		hooks: options.hooks,
		endpoints: hackmdEndpoints,
		webhooks: {},
		endpointMeta: hackmdEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof hackmdEndpoints
		>,
		endpointSchemas: hackmdEndpointSchemas,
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
			ctx: KeyBuilderContext<HackmdPluginOptions, typeof hackmdAuthConfig>,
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
				throw new AuthMissingError('hackmd', 'api_key');
			return key;
		},
	};
}

export {
	hackmdEndpointInputSchemas,
	hackmdEndpointOutputSchemas,
} from './endpoints/types';
