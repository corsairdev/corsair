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
import { UmamiSchema } from './schema';
export const umamiAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type UmamiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Umami API key. A stored account key takes precedence. */
	key?: string;
	hooks?: UmamiPlugin<UmamiPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type UmamiContext = CorsairPluginContext<
	typeof UmamiSchema,
	UmamiPluginOptions,
	undefined,
	typeof umamiAuthConfig
>;
export type UmamiBoundEndpoints = BindEndpoints<typeof endpoints>;
export type UmamiPlugin<T extends UmamiPluginOptions> = CorsairPlugin<
	'umami',
	typeof UmamiSchema,
	typeof endpoints,
	Record<string, never>,
	T,
	'api_key',
	typeof umamiAuthConfig
>;

export { endpointSchemas as umamiEndpointSchemas };
export {
	umamiEndpointInputSchemas,
	umamiEndpointOutputSchemas,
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

export function umami<const T extends UmamiPluginOptions>(
	incoming: UmamiPluginOptions & T = {} as UmamiPluginOptions & T,
): UmamiPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'umami',
		authConfig: umamiAuthConfig,
		schema: UmamiSchema,
		options,
		hooks: options.hooks,

		endpoints,
		webhooks: {},
		webhookSchemas: {},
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
			ctx: KeyBuilderContext<UmamiPluginOptions, typeof umamiAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('umami', 'api_key');
			return key;
		},
	};
}
