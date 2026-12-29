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
import { CodecovSchema } from './schema';

export const codecovAuthConfig = {
	api_key: { account: [] },
} as const satisfies PluginAuthConfig;

export type CodecovPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: CodecovPlugin<CodecovPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type CodecovContext = CorsairPluginContext<
	typeof CodecovSchema,
	CodecovPluginOptions,
	undefined,
	typeof codecovAuthConfig
>;
export type CodecovBoundEndpoints = BindEndpoints<typeof endpoints>;
export type CodecovPlugin<T extends CodecovPluginOptions> = CorsairPlugin<
	'codecov',
	typeof CodecovSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof codecovAuthConfig
>;

export { endpointSchemas as codecovEndpointSchemas };
export {
	codecovEndpointInputSchemas,
	codecovEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function codecov<const T extends CodecovPluginOptions>(
	incoming: CodecovPluginOptions & T = {} as CodecovPluginOptions & T,
): CodecovPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'codecov',
		authConfig: codecovAuthConfig,
		schema: CodecovSchema,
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
			ctx: KeyBuilderContext<CodecovPluginOptions, typeof codecovAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[\r\n]/.test(key))
				throw new AuthMissingError('codecov', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
