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
import { AdaptySchema } from './schema';

export const adaptyAuthConfig = {
	api_key: { account: ['mail_key', 'public_key', 'region'] as const },
} as const satisfies PluginAuthConfig;

export type AdaptyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	mailKey?: string;
	publicKey?: string;
	region?: string;
	hooks?: AdaptyPlugin<AdaptyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type AdaptyContext = CorsairPluginContext<
	typeof AdaptySchema,
	AdaptyPluginOptions,
	undefined,
	typeof adaptyAuthConfig
>;
export type AdaptyBoundEndpoints = BindEndpoints<typeof endpoints>;
export type AdaptyPlugin<T extends AdaptyPluginOptions> = CorsairPlugin<
	'adapty',
	typeof AdaptySchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof adaptyAuthConfig
>;

export { endpointSchemas as adaptyEndpointSchemas };
export {
	adaptyEndpointInputSchemas,
	adaptyEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function adapty<const T extends AdaptyPluginOptions>(
	incoming: AdaptyPluginOptions & T = {} as AdaptyPluginOptions & T,
): AdaptyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'adapty',
		authConfig: adaptyAuthConfig,
		schema: AdaptySchema,
		options,
		hooks: options.hooks,
		endpoints,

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
			ctx: KeyBuilderContext<AdaptyPluginOptions, typeof adaptyAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = await storedValue(() => ctx.keys?.get_api_key?.());
			// Everything comes from where the key is, so it belongs to one account.
			const own = fallback && stored === undefined ? options : undefined;
			const key = stored ?? own?.key;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('adapty', 'api_key');
			const mailKey = own
				? own.mailKey
				: await storedValue(() => ctx.keys?.get_mail_key?.());
			const publicKey = own
				? own.publicKey
				: await storedValue(() => ctx.keys?.get_public_key?.());
			const region = own
				? own.region
				: await storedValue(() => ctx.keys?.get_region?.());
			if (region && /[^!-~]/.test(region))
				throw new AuthMissingError('adapty', 'region');
			return JSON.stringify({ key, mailKey, publicKey, region });
		},
	};
}
