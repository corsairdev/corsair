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
import { siteBase } from './client';
import {
	gravityformsEndpointMeta,
	gravityformsEndpointSchemas,
	gravityformsEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { GravityFormsSchema } from './schema';

export const gravityformsAuthConfig = {
	api_key: { account: ['consumer_secret', 'site_url'] as const },
} as const satisfies PluginAuthConfig;

export type GravityFormsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Gravity Forms consumer key. */
	key?: string;
	consumerSecret?: string;
	/** Public HTTPS WordPress site, including any installation subdirectory. */
	siteUrl?: string;
	hooks?: GravityFormsPlugin<GravityFormsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof gravityformsEndpoints>;
};

export type GravityFormsContext = CorsairPluginContext<
	typeof GravityFormsSchema,
	GravityFormsPluginOptions,
	undefined,
	typeof gravityformsAuthConfig
>;
export type GravityFormsBoundEndpoints = BindEndpoints<
	typeof gravityformsEndpoints
>;

export type GravityFormsPlugin<T extends GravityFormsPluginOptions> =
	CorsairPlugin<
		'gravityforms',
		typeof GravityFormsSchema,
		typeof gravityformsEndpoints,
		{},
		T,
		'api_key',
		typeof gravityformsAuthConfig
	>;

export { gravityformsEndpointSchemas };

export function gravityforms<const T extends GravityFormsPluginOptions>(
	incoming: GravityFormsPluginOptions & T = {} as GravityFormsPluginOptions & T,
): GravityFormsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'gravityforms',
		authConfig: gravityformsAuthConfig,
		schema: GravityFormsSchema,
		options,
		hooks: options.hooks,
		endpoints: gravityformsEndpoints,
		webhooks: {},
		endpointMeta: gravityformsEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof gravityformsEndpoints
		>,
		endpointSchemas: gravityformsEndpointSchemas,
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
				GravityFormsPluginOptions,
				typeof gravityformsAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			async function field(
				read: () => Promise<string | null | undefined> | undefined,
			) {
				let stored: string | null | undefined;
				try {
					stored = await read();
				} catch (error) {
					if (!(error instanceof Error && /no dek found/i.test(error.message)))
						throw error;
				}
				return stored;
			}
			// A saved connection and the factory defaults may identify different accounts.
			// Never complete a partial saved connection with fields from the other source.
			const saved = await Promise.all([
				field(() => ctx.keys?.get_api_key?.()),
				field(() => ctx.keys?.get_consumer_secret?.()),
				field(() => ctx.keys?.get_site_url?.()),
			]);
			const [key, secret, site] =
				fallback && saved.every((field) => field == null)
					? ([options.key, options.consumerSecret, options.siteUrl] as const)
					: saved;

			if (
				!key ||
				!secret ||
				!site ||
				!/^[!-~]+$/.test(key) ||
				key.includes(':') ||
				!/^[!-~]+$/.test(secret)
			)
				throw new AuthMissingError('gravityforms', 'api_key');
			return JSON.stringify({ base: siteBase(site), key, secret });
		},
	};
}
export {
	gravityformsEndpointInputSchemas,
	gravityformsEndpointOutputSchemas,
} from './endpoints/types';
