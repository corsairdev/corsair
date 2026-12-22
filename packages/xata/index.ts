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
import { XataSchema } from './schema';
export const xataAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type XataPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Xata API key. A stored account key takes precedence. */
	key?: string;
	hooks?: XataPlugin<XataPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type XataContext = CorsairPluginContext<
	typeof XataSchema,
	XataPluginOptions,
	undefined,
	typeof xataAuthConfig
>;
export type XataBoundEndpoints = BindEndpoints<typeof endpoints>;
export type XataPlugin<T extends XataPluginOptions> = CorsairPlugin<
	'xata',
	typeof XataSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof xataAuthConfig
>;

export { endpointSchemas as xataEndpointSchemas };
export {
	xataEndpointInputSchemas,
	xataEndpointOutputSchemas,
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

export function xata<const T extends XataPluginOptions>(
	incoming: XataPluginOptions & T = {} as XataPluginOptions & T,
): XataPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'xata',
		authConfig: xataAuthConfig,
		schema: XataSchema,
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
			ctx: KeyBuilderContext<XataPluginOptions, typeof xataAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('xata', 'api_key');
			return key;
		},
	};
}

export type XataKeyBuilderContext = KeyBuilderContext<
	XataPluginOptions,
	typeof xataAuthConfig
>;
export type BaseXataPlugin<T extends XataPluginOptions> = XataPlugin<T>;
export type InternalXataPlugin = XataPlugin<XataPluginOptions>;
export type ExternalXataPlugin<T extends XataPluginOptions> = XataPlugin<T>;
export { endpointMeta as xataEndpointMeta };
