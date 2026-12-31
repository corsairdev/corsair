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
import { NinjaFormsSchema } from './schema';

export const ninjaformsAuthConfig = {
	api_key: { account: ['site_url', 'username'] as const },
} as const satisfies PluginAuthConfig;

export type NinjaFormsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	siteUrl?: string;
	username?: string;
	key?: string;
	hooks?: NinjaFormsPlugin<NinjaFormsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type NinjaFormsContext = CorsairPluginContext<
	typeof NinjaFormsSchema,
	NinjaFormsPluginOptions,
	undefined,
	typeof ninjaformsAuthConfig
>;
export type NinjaFormsBoundEndpoints = BindEndpoints<typeof endpoints>;
export type NinjaFormsPlugin<T extends NinjaFormsPluginOptions> = CorsairPlugin<
	'ninjaforms',
	typeof NinjaFormsSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof ninjaformsAuthConfig
>;

export { endpointSchemas as ninjaformsEndpointSchemas };
export {
	ninjaformsEndpointInputSchemas,
	ninjaformsEndpointOutputSchemas,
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

export function ninjaforms<const T extends NinjaFormsPluginOptions>(
	incoming: NinjaFormsPluginOptions & T = {} as NinjaFormsPluginOptions & T,
): NinjaFormsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ninjaforms',
		authConfig: ninjaformsAuthConfig,
		schema: NinjaFormsSchema,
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
			ctx: KeyBuilderContext<
				NinjaFormsPluginOptions,
				typeof ninjaformsAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			// Asked for together, these share one read, so a reconnect in between cannot mix two logins.
			const read = await Promise.all([
				storedValue(() => ctx.keys?.get_site_url?.()),
				storedValue(() => ctx.keys?.get_username?.()),
				storedValue(() => ctx.keys?.get_api_key?.()),
			]);
			const stored = { siteUrl: read[0], username: read[1], key: read[2] };
			// A password belongs to one site, so options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { siteUrl, username, key } = inline ? options : stored;
			// Letters such as ü are fine in an address. The client turns them into what goes on the wire.
			if (!siteUrl || /[\s\x00-\x1f\x7f]/.test(siteUrl))
				throw new AuthMissingError('ninjaforms', 'site_url');
			// A username can hold spaces and accents. Basic auth splits on the first colon.
			if (!username || /[:\x00-\x1f\x7f]/.test(username))
				throw new AuthMissingError('ninjaforms', 'username');
			// Application passwords are shown with spaces between the groups.
			if (!key?.trim() || /[^ -~]/.test(key))
				throw new AuthMissingError('ninjaforms', 'api_key');
			return JSON.stringify({ siteUrl, username, key });
		},
	};
}
