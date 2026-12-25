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
import { ConfluentSchema } from './schema';
export const confluentAuthConfig = {
	api_key: { account: ['api_secret'] as const },
} as const satisfies PluginAuthConfig;

export type ConfluentPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Confluent API key. A stored account key takes precedence. */
	key?: string;
	apiSecret?: string;
	hooks?: ConfluentPlugin<ConfluentPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ConfluentContext = CorsairPluginContext<
	typeof ConfluentSchema,
	ConfluentPluginOptions,
	undefined,
	typeof confluentAuthConfig
>;
export type ConfluentBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ConfluentPlugin<T extends ConfluentPluginOptions> = CorsairPlugin<
	'confluent',
	typeof ConfluentSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof confluentAuthConfig
>;

export { endpointSchemas as confluentEndpointSchemas };
export {
	confluentEndpointInputSchemas,
	confluentEndpointOutputSchemas,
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

export function confluent<const T extends ConfluentPluginOptions>(
	incoming: ConfluentPluginOptions & T = {} as ConfluentPluginOptions & T,
): ConfluentPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'confluent',
		authConfig: confluentAuthConfig,
		schema: ConfluentSchema,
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
				ConfluentPluginOptions,
				typeof confluentAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';

			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('confluent', 'api_key');
			const apiSecret =
				(await storedValue(() => ctx.keys?.get_api_secret?.())) ??
				(fallback ? options.apiSecret : undefined);
			if (!apiSecret) throw new AuthMissingError('confluent', 'api_secret');
			return JSON.stringify({ key, apiSecret });
		},
	};
}
