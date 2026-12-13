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
	speechmaticsEndpointMeta,
	speechmaticsEndpointSchemas,
	speechmaticsEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SpeechmaticsSchema } from './schema';

export const speechmaticsAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type SpeechmaticsPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	hooks?: SpeechmaticsPlugin<SpeechmaticsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof speechmaticsEndpoints>;
};

export type SpeechmaticsContext = CorsairPluginContext<
	typeof SpeechmaticsSchema,
	SpeechmaticsPluginOptions,
	undefined,
	typeof speechmaticsAuthConfig
>;
export type SpeechmaticsBoundEndpoints = BindEndpoints<
	typeof speechmaticsEndpoints
>;

export type SpeechmaticsPlugin<T extends SpeechmaticsPluginOptions> =
	CorsairPlugin<
		'speechmatics',
		typeof SpeechmaticsSchema,
		typeof speechmaticsEndpoints,
		{},
		T,
		'api_key',
		typeof speechmaticsAuthConfig
	>;

export { speechmaticsEndpointSchemas };

export function speechmatics<const T extends SpeechmaticsPluginOptions>(
	incoming: SpeechmaticsPluginOptions & T = {} as SpeechmaticsPluginOptions & T,
): SpeechmaticsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'speechmatics',
		authConfig: speechmaticsAuthConfig,
		schema: SpeechmaticsSchema,
		options,
		hooks: options.hooks,
		endpoints: speechmaticsEndpoints,
		webhooks: {},
		endpointMeta: speechmaticsEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof speechmaticsEndpoints
		>,
		endpointSchemas: speechmaticsEndpointSchemas,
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
				SpeechmaticsPluginOptions,
				typeof speechmaticsAuthConfig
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
				throw new AuthMissingError('speechmatics', 'api_key');
			return key;
		},
	};
}
export {
	speechmaticsEndpointInputSchemas,
	speechmaticsEndpointOutputSchemas,
} from './endpoints/types';
