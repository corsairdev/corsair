import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';

import { errorHandlers } from './error-handlers';
import { InngestSchema } from './schema';
export const inngestAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type InngestPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: InngestPlugin<InngestPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type InngestContext = CorsairPluginContext<
	typeof InngestSchema,
	InngestPluginOptions,
	undefined,
	typeof inngestAuthConfig
>;
export type InngestBoundEndpoints = BindEndpoints<typeof endpoints>;
export type InngestPlugin<T extends InngestPluginOptions> = CorsairPlugin<
	'inngest',
	typeof InngestSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof inngestAuthConfig
>;

export { endpointSchemas as inngestEndpointSchemas };
export {
	inngestEndpointInputSchemas,
	inngestEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function inngest<const T extends InngestPluginOptions>(
	incoming: InngestPluginOptions & T = {} as InngestPluginOptions & T,
): InngestPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'inngest',
		authConfig: inngestAuthConfig,
		schema: InngestSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},

		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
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
			ctx: KeyBuilderContext<InngestPluginOptions, typeof inngestAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('inngest', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
