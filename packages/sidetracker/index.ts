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
import { SidetrackerSchema } from './schema';
export const sidetrackerAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SidetrackerPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Sidetracker API key. A stored account key takes precedence. */
	key?: string;
	hooks?: SidetrackerPlugin<SidetrackerPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SidetrackerContext = CorsairPluginContext<
	typeof SidetrackerSchema,
	SidetrackerPluginOptions,
	undefined,
	typeof sidetrackerAuthConfig
>;
export type SidetrackerBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SidetrackerPlugin<T extends SidetrackerPluginOptions> =
	CorsairPlugin<
		'sidetracker',
		typeof SidetrackerSchema,
		typeof endpoints,
		{},
		T,
		'api_key',
		typeof sidetrackerAuthConfig
	>;

export { endpointSchemas as sidetrackerEndpointSchemas };
export {
	sidetrackerEndpointInputSchemas,
	sidetrackerEndpointOutputSchemas,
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

export function sidetracker<const T extends SidetrackerPluginOptions>(
	incoming: SidetrackerPluginOptions & T = {} as SidetrackerPluginOptions & T,
): SidetrackerPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sidetracker',
		authConfig: sidetrackerAuthConfig,
		schema: SidetrackerSchema,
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
			ctx: KeyBuilderContext<
				SidetrackerPluginOptions,
				typeof sidetrackerAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('sidetracker', 'api_key');
			return key;
		},
	};
}

export type SidetrackerKeyBuilderContext = KeyBuilderContext<
	SidetrackerPluginOptions,
	typeof sidetrackerAuthConfig
>;
export type BaseSidetrackerPlugin<T extends SidetrackerPluginOptions> =
	SidetrackerPlugin<T>;
export type InternalSidetrackerPlugin =
	SidetrackerPlugin<SidetrackerPluginOptions>;
export type ExternalSidetrackerPlugin<T extends SidetrackerPluginOptions> =
	SidetrackerPlugin<T>;
export { endpointMeta as sidetrackerEndpointMeta };
