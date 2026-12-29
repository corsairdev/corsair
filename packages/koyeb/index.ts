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
import { KoyebSchema } from './schema';
export const koyebAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type KoyebPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Koyeb API key. A stored account key takes precedence. */
	key?: string;
	hooks?: KoyebPlugin<KoyebPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type KoyebContext = CorsairPluginContext<
	typeof KoyebSchema,
	KoyebPluginOptions,
	undefined,
	typeof koyebAuthConfig
>;
export type KoyebBoundEndpoints = BindEndpoints<typeof endpoints>;
export type KoyebPlugin<T extends KoyebPluginOptions> = CorsairPlugin<
	'koyeb',
	typeof KoyebSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof koyebAuthConfig
>;

export { endpointSchemas as koyebEndpointSchemas };
export {
	koyebEndpointInputSchemas,
	koyebEndpointOutputSchemas,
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

export function koyeb<const T extends KoyebPluginOptions>(
	incoming: KoyebPluginOptions & T = {} as KoyebPluginOptions & T,
): KoyebPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'koyeb',
		authConfig: koyebAuthConfig,
		schema: KoyebSchema,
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
			ctx: KeyBuilderContext<KoyebPluginOptions, typeof koyebAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';

			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('koyeb', 'api_key');
			return key;
		},
	};
}
