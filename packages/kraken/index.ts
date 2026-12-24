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
import { KrakenSchema } from './schema';
export const krakenAuthConfig = {
	api_key: { account: ['private_key', 'market'] },
} as const satisfies PluginAuthConfig;

export type KrakenPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Kraken API key. A stored account key takes precedence. */
	key?: string;
	privateKey?: string;
	market?: 'spot' | 'futures';
	hooks?: KrakenPlugin<KrakenPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type KrakenContext = CorsairPluginContext<
	typeof KrakenSchema,
	KrakenPluginOptions,
	undefined,
	typeof krakenAuthConfig
>;
export type KrakenBoundEndpoints = BindEndpoints<typeof endpoints>;
export type KrakenPlugin<T extends KrakenPluginOptions> = CorsairPlugin<
	'kraken',
	typeof KrakenSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof krakenAuthConfig
>;

export { endpointSchemas as krakenEndpointSchemas };
export {
	krakenEndpointInputSchemas,
	krakenEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function kraken<const T extends KrakenPluginOptions>(
	incoming: KrakenPluginOptions & T = {} as KrakenPluginOptions & T,
): KrakenPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'kraken',
		authConfig: krakenAuthConfig,
		schema: KrakenSchema,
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
			ctx: KeyBuilderContext<KrakenPluginOptions, typeof krakenAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = await storedValue(() => ctx.keys?.get_api_key?.());
			const key = stored ?? (fallback ? options.key : undefined);
			const privateKey =
				(await storedValue(() => ctx.keys?.get_private_key?.())) ??
				(fallback ? options.privateKey : undefined);
			const market =
				(await storedValue(() => ctx.keys?.get_market?.())) ??
				(fallback ? options.market : undefined) ??
				'spot';
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('kraken', 'api_key');
			if (
				!privateKey ||
				!/^[A-Za-z0-9+/]+={0,2}$/.test(privateKey) ||
				Buffer.from(privateKey, 'base64').toString('base64') !== privateKey
			)
				throw new AuthMissingError('kraken', 'private_key');
			if (market !== 'spot' && market !== 'futures')
				throw new Error('Choose spot or futures for the Kraken market.');
			return JSON.stringify({ key, privateKey, market });
		},
	};
}
