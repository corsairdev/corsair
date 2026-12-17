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
import { connection, storedValue } from './client';
import {
	marketoEndpointMeta,
	marketoEndpointSchemas,
	marketoEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MarketoSchema } from './schema';

export const marketoAuthConfig = {
	api_key: { account: ['client_id', 'munchkin_id'] as const },
} as const satisfies PluginAuthConfig;

export type MarketoPluginOptions = {
	authType?: 'api_key';
	key?: string;
	clientId?: string;
	munchkinId?: string;
	hooks?: MarketoPlugin<MarketoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof marketoEndpoints>;
};

export type MarketoContext = CorsairPluginContext<
	typeof MarketoSchema,
	MarketoPluginOptions,
	undefined,
	typeof marketoAuthConfig
>;
export type MarketoBoundEndpoints = BindEndpoints<typeof marketoEndpoints>;

export type MarketoPlugin<T extends MarketoPluginOptions> = CorsairPlugin<
	'marketo',
	typeof MarketoSchema,
	typeof marketoEndpoints,
	{},
	T,
	'api_key',
	typeof marketoAuthConfig
>;

export { marketoEndpointSchemas };

export function marketo<const T extends MarketoPluginOptions>(
	incoming: MarketoPluginOptions & T = {} as MarketoPluginOptions & T,
): MarketoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'marketo',
		authConfig: marketoAuthConfig,
		schema: MarketoSchema,
		options,
		hooks: options.hooks,
		endpoints: marketoEndpoints,
		webhooks: {},
		endpointMeta: marketoEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof marketoEndpoints
		>,
		endpointSchemas: marketoEndpointSchemas,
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
			ctx: KeyBuilderContext<MarketoPluginOptions, typeof marketoAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const [key, clientId, munchkinId] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_client_id?.()),
				storedValue(() => ctx.keys?.get_munchkin_id?.()),
			]);
			const useDefaults =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const parsed = connection.safeParse({
				key: key ?? (useDefaults ? options.key : undefined),
				clientId: clientId ?? (useDefaults ? options.clientId : undefined),
				munchkinId:
					munchkinId ?? (useDefaults ? options.munchkinId : undefined),
			});
			if (!parsed.success) throw new AuthMissingError('marketo', 'api_key');
			return JSON.stringify(parsed.data);
		},
	};
}
export {
	marketoEndpointInputSchemas,
	marketoEndpointOutputSchemas,
} from './endpoints/types';
