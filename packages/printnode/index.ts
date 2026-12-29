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
import { PrintnodeSchema } from './schema';
export const printnodeAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type PrintnodePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Printnode API key. A stored account key takes precedence. */
	key?: string;
	hooks?: PrintnodePlugin<PrintnodePluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PrintnodeContext = CorsairPluginContext<
	typeof PrintnodeSchema,
	PrintnodePluginOptions,
	undefined,
	typeof printnodeAuthConfig
>;
export type PrintnodeBoundEndpoints = BindEndpoints<typeof endpoints>;
export type PrintnodePlugin<T extends PrintnodePluginOptions> = CorsairPlugin<
	'printnode',
	typeof PrintnodeSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof printnodeAuthConfig
>;

export { endpointSchemas as printnodeEndpointSchemas };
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

export function printnode<const T extends PrintnodePluginOptions>(
	incoming: PrintnodePluginOptions & T = {} as PrintnodePluginOptions & T,
): PrintnodePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'printnode',
		authConfig: printnodeAuthConfig,
		schema: PrintnodeSchema,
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
			ctx: KeyBuilderContext<
				PrintnodePluginOptions,
				typeof printnodeAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('printnode', 'api_key');
			return key;
		},
	};
}

export {
	printnodeEndpointInputSchemas,
	printnodeEndpointOutputSchemas,
} from './endpoints/types';
