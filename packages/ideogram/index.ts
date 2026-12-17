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
	ideogramEndpointMeta,
	ideogramEndpointSchemas,
	ideogramEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { IdeogramSchema } from './schema';

export const ideogramAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type IdeogramPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	hooks?: IdeogramPlugin<IdeogramPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ideogramEndpoints>;
};

export type IdeogramContext = CorsairPluginContext<
	typeof IdeogramSchema,
	IdeogramPluginOptions,
	undefined,
	typeof ideogramAuthConfig
>;
export type IdeogramBoundEndpoints = BindEndpoints<typeof ideogramEndpoints>;

export type IdeogramPlugin<T extends IdeogramPluginOptions> = CorsairPlugin<
	'ideogram',
	typeof IdeogramSchema,
	typeof ideogramEndpoints,
	{},
	T,
	'api_key',
	typeof ideogramAuthConfig
>;

export { ideogramEndpointSchemas };

export function ideogram<const T extends IdeogramPluginOptions>(
	incoming: IdeogramPluginOptions & T = {} as IdeogramPluginOptions & T,
): IdeogramPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ideogram',
		authConfig: ideogramAuthConfig,
		schema: IdeogramSchema,
		options,
		hooks: options.hooks,
		endpoints: ideogramEndpoints,
		webhooks: {},
		endpointMeta: ideogramEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof ideogramEndpoints
		>,
		endpointSchemas: ideogramEndpointSchemas,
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
			ctx: KeyBuilderContext<IdeogramPluginOptions, typeof ideogramAuthConfig>,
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
				throw new AuthMissingError('ideogram', 'api_key');
			return key;
		},
	};
}
export {
	ideogramEndpointInputSchemas,
	ideogramEndpointOutputSchemas,
} from './endpoints/types';
