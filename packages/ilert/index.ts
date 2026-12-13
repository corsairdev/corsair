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
	ilertEndpointMeta,
	ilertEndpointSchemas,
	ilertEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { IlertSchema } from './schema';

export const ilertAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type IlertPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: IlertPlugin<IlertPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ilertEndpoints>;
};

export type IlertContext = CorsairPluginContext<
	typeof IlertSchema,
	IlertPluginOptions,
	undefined,
	typeof ilertAuthConfig
>;
export type IlertBoundEndpoints = BindEndpoints<typeof ilertEndpoints>;

export type IlertPlugin<T extends IlertPluginOptions> = CorsairPlugin<
	'ilert',
	typeof IlertSchema,
	typeof ilertEndpoints,
	{},
	T,
	'api_key',
	typeof ilertAuthConfig
>;

export { ilertEndpointSchemas };

export function ilert<const T extends IlertPluginOptions>(
	incoming: IlertPluginOptions & T = {} as IlertPluginOptions & T,
): IlertPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ilert',
		authConfig: ilertAuthConfig,
		schema: IlertSchema,
		options,
		hooks: options.hooks,
		endpoints: ilertEndpoints,
		webhooks: {},
		endpointMeta: ilertEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof ilertEndpoints
		>,
		endpointSchemas: ilertEndpointSchemas,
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
			ctx: KeyBuilderContext<IlertPluginOptions, typeof ilertAuthConfig>,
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
				throw new AuthMissingError('ilert', 'api_key');
			return key;
		},
	};
}

export {
	ilertEndpointInputSchemas,
	ilertEndpointOutputSchemas,
} from './endpoints/types';
