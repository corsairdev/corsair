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
	listenbrainzEndpointMeta,
	listenbrainzEndpointSchemas,
	listenbrainzEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ListenBrainzSchema } from './schema';

export const listenbrainzAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ListenBrainzPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: ListenBrainzPlugin<ListenBrainzPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof listenbrainzEndpoints>;
};

export type ListenBrainzContext = CorsairPluginContext<
	typeof ListenBrainzSchema,
	ListenBrainzPluginOptions,
	undefined,
	typeof listenbrainzAuthConfig
>;
export type ListenBrainzBoundEndpoints = BindEndpoints<
	typeof listenbrainzEndpoints
>;

export type ListenBrainzPlugin<T extends ListenBrainzPluginOptions> =
	CorsairPlugin<
		'listenbrainz',
		typeof ListenBrainzSchema,
		typeof listenbrainzEndpoints,
		{},
		T,
		'api_key',
		typeof listenbrainzAuthConfig
	>;

export { listenbrainzEndpointSchemas };

export function listenbrainz<const T extends ListenBrainzPluginOptions>(
	incoming: ListenBrainzPluginOptions & T = {} as ListenBrainzPluginOptions & T,
): ListenBrainzPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'listenbrainz',
		authConfig: listenbrainzAuthConfig,

		schema: ListenBrainzSchema,
		options,
		hooks: options.hooks,
		endpoints: listenbrainzEndpoints,
		webhooks: {},
		endpointMeta: listenbrainzEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof listenbrainzEndpoints
		>,
		endpointSchemas: listenbrainzEndpointSchemas,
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
				ListenBrainzPluginOptions,
				typeof listenbrainzAuthConfig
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
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (key == null) return '';
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('listenbrainz', 'api_key');
			return key;
		},
	};
}

export {
	listenbrainzEndpointInputSchemas,
	listenbrainzEndpointOutputSchemas,
} from './endpoints/types';
