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
import { AivenSchema } from './schema';
export const aivenAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AivenPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Aiven API key. A stored account key takes precedence. */
	key?: string;
	hooks?: AivenPlugin<AivenPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type AivenContext = CorsairPluginContext<
	typeof AivenSchema,
	AivenPluginOptions,
	undefined,
	typeof aivenAuthConfig
>;
export type AivenBoundEndpoints = BindEndpoints<typeof endpoints>;
export type AivenPlugin<T extends AivenPluginOptions> = CorsairPlugin<
	'aiven',
	typeof AivenSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof aivenAuthConfig
>;

export { endpointSchemas as aivenEndpointSchemas };
export {
	aivenEndpointInputSchemas,
	aivenEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function aiven<const T extends AivenPluginOptions>(
	incoming: AivenPluginOptions & T = {} as AivenPluginOptions & T,
): AivenPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'aiven',
		authConfig: aivenAuthConfig,
		schema: AivenSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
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
			ctx: KeyBuilderContext<AivenPluginOptions, typeof aivenAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';

			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('aiven', 'api_key');
			return key;
		},
	};
}
