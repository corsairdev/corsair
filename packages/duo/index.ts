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
import { DuoSchema } from './schema';
export const duoAuthConfig = {
	api_key: { account: ['integration_key', 'api_host'] },
} as const satisfies PluginAuthConfig;

export type DuoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Duo API key. A stored account key takes precedence. */
	key?: string;
	integrationKey?: string;
	apiHost?: string;
	hooks?: DuoPlugin<DuoPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type DuoContext = CorsairPluginContext<
	typeof DuoSchema,
	DuoPluginOptions,
	undefined,
	typeof duoAuthConfig
>;
export type DuoBoundEndpoints = BindEndpoints<typeof endpoints>;
export type DuoPlugin<T extends DuoPluginOptions> = CorsairPlugin<
	'duo',
	typeof DuoSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof duoAuthConfig
>;

export { endpointSchemas as duoEndpointSchemas };
export {
	duoEndpointInputSchemas,
	duoEndpointOutputSchemas,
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

export function duo<const T extends DuoPluginOptions>(
	incoming: DuoPluginOptions & T = {} as DuoPluginOptions & T,
): DuoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'duo',
		authConfig: duoAuthConfig,
		schema: DuoSchema,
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
			ctx: KeyBuilderContext<DuoPluginOptions, typeof duoAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('duo', 'api_key');
			const integrationKey =
				(await storedValue(() => ctx.keys?.get_integration_key?.())) ??
				(fallback ? options.integrationKey?.trim() : undefined);
			if (!integrationKey) throw new AuthMissingError('duo', 'integration_key');
			const apiHost =
				(await storedValue(() => ctx.keys?.get_api_host?.())) ??
				(fallback ? options.apiHost?.trim() : undefined);
			if (!apiHost) throw new AuthMissingError('duo', 'api_host');
			return JSON.stringify({ key, integrationKey, apiHost });
		},
	};
}
