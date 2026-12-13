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
	synthesiaEndpointMeta,
	synthesiaEndpointSchemas,
	synthesiaEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SynthesiaSchema } from './schema';

export const synthesiaAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type SynthesiaPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	hooks?: SynthesiaPlugin<SynthesiaPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof synthesiaEndpoints>;
};

export type SynthesiaContext = CorsairPluginContext<
	typeof SynthesiaSchema,
	SynthesiaPluginOptions,
	undefined,
	typeof synthesiaAuthConfig
>;
export type SynthesiaBoundEndpoints = BindEndpoints<typeof synthesiaEndpoints>;

export type SynthesiaPlugin<T extends SynthesiaPluginOptions> = CorsairPlugin<
	'synthesia',
	typeof SynthesiaSchema,
	typeof synthesiaEndpoints,
	{},
	T,
	'api_key',
	typeof synthesiaAuthConfig
>;

export { synthesiaEndpointSchemas };

export function synthesia<const T extends SynthesiaPluginOptions>(
	incoming: SynthesiaPluginOptions & T = {} as SynthesiaPluginOptions & T,
): SynthesiaPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'synthesia',
		authConfig: synthesiaAuthConfig,
		schema: SynthesiaSchema,
		options,
		hooks: options.hooks,
		endpoints: synthesiaEndpoints,
		webhooks: {},
		endpointMeta: synthesiaEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof synthesiaEndpoints
		>,
		endpointSchemas: synthesiaEndpointSchemas,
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
				SynthesiaPluginOptions,
				typeof synthesiaAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('synthesia', 'api_key');
			return key;
		},
	};
}
export {
	synthesiaEndpointInputSchemas,
	synthesiaEndpointOutputSchemas,
} from './endpoints/types';
