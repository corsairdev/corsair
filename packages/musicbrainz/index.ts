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

import {
	musicbrainzEndpointMeta,
	musicbrainzEndpointSchemas,
	musicbrainzEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MusicBrainzSchema } from './schema';

export const musicbrainzAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MusicBrainzPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: MusicBrainzPlugin<MusicBrainzPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof musicbrainzEndpoints>;
};

export type MusicBrainzContext = CorsairPluginContext<
	typeof MusicBrainzSchema,
	MusicBrainzPluginOptions,
	undefined,
	typeof musicbrainzAuthConfig
>;
export type MusicBrainzBoundEndpoints = BindEndpoints<
	typeof musicbrainzEndpoints
>;

export type MusicBrainzPlugin<T extends MusicBrainzPluginOptions> =
	CorsairPlugin<
		'musicbrainz',
		typeof MusicBrainzSchema,
		typeof musicbrainzEndpoints,
		{},
		T,
		'api_key',
		typeof musicbrainzAuthConfig
	>;

export { musicbrainzEndpointSchemas };

export function musicbrainz<const T extends MusicBrainzPluginOptions>(
	incoming: MusicBrainzPluginOptions & T = {} as MusicBrainzPluginOptions & T,
): MusicBrainzPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'musicbrainz',
		authConfig: musicbrainzAuthConfig,
		keyBuilder: async (
			ctx: KeyBuilderContext<
				MusicBrainzPluginOptions,
				typeof musicbrainzAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const key = saved ?? (fallback ? options.key : undefined);
			if (!key) return '';
			if (!/^[A-Za-z0-9._~+/=-]+$/.test(key))
				throw new AuthMissingError('musicbrainz', 'api_key');
			return key;
		},

		schema: MusicBrainzSchema,
		options,
		hooks: options.hooks,
		endpoints: musicbrainzEndpoints,
		webhooks: {},
		endpointMeta: musicbrainzEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof musicbrainzEndpoints
		>,
		endpointSchemas: musicbrainzEndpointSchemas,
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
	};
}

export {
	musicbrainzEndpointInputSchemas,
	musicbrainzEndpointOutputSchemas,
} from './endpoints/types';
