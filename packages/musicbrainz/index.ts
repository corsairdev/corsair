import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';

import {
	musicbrainzEndpointMeta,
	musicbrainzEndpointSchemas,
	musicbrainzEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MusicBrainzSchema } from './schema';

export type MusicBrainzPluginOptions = {
	hooks?: MusicBrainzPlugin<MusicBrainzPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof musicbrainzEndpoints>;
};

export type MusicBrainzContext = CorsairPluginContext<
	typeof MusicBrainzSchema,
	MusicBrainzPluginOptions,
	undefined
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
		undefined
	>;

export { musicbrainzEndpointSchemas };

export function musicbrainz<const T extends MusicBrainzPluginOptions>(
	incoming: MusicBrainzPluginOptions & T = {} as MusicBrainzPluginOptions & T,
): MusicBrainzPlugin<T> {
	const options = incoming;
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'musicbrainz',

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
