import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { SonosContext } from '../index';
import { routes } from './routes';
import {
	sonosEndpointInputSchemas as inputs,
	sonosEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SonosContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Sonos ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await sendAuthorized(
			ctx,
			id,
			// The selected route determines the JSON shape. Validate it before accessing its fields.
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Sonos ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	audioClip: {
		loadAudioClip: operation('audioClip.loadAudioClip'),
		subscribe: operation('audioClip.subscribe'),
		unsubscribe: operation('audioClip.unsubscribe'),
	},
	favorites: {
		getFavorites: operation('favorites.getFavorites'),
		loadFavorite: operation('favorites.loadFavorite'),
		replaceQueue: operation('favorites.replaceQueue'),
		subscribe: operation('favorites.subscribe'),
		unsubscribe: operation('favorites.unsubscribe'),
	},
	groups: {
		createGroup: operation('groups.createGroup'),
		getGroups: operation('groups.getGroups'),
		modifyGroupMembers: operation('groups.modifyGroupMembers'),
		setGroupMembers: operation('groups.setGroupMembers'),
		subscribe: operation('groups.subscribe'),
		unsubscribe: operation('groups.unsubscribe'),
	},
	groupVolume: {
		getVolume: operation('groupVolume.getVolume'),
		setMute: operation('groupVolume.setMute'),
		setRelativeVolume: operation('groupVolume.setRelativeVolume'),
		setVolume: operation('groupVolume.setVolume'),
		subscribe: operation('groupVolume.subscribe'),
		unsubscribe: operation('groupVolume.unsubscribe'),
	},
	homeTheater: {
		getOptions: operation('homeTheater.getOptions'),
		setOptions: operation('homeTheater.setOptions'),
	},
	households: {
		get: operation('households.get'),
		list: operation('households.list'),
	},
	musicServiceAccounts: { match: operation('musicServiceAccounts.match') },
	playback: {
		getPlaybackStatus: operation('playback.getPlaybackStatus'),
		loadLineIn: operation('playback.loadLineIn'),
		pause: operation('playback.pause'),
		play: operation('playback.play'),
		seek: operation('playback.seek'),
		seekRelative: operation('playback.seekRelative'),
		setPlayModes: operation('playback.setPlayModes'),
		skipToNextTrack: operation('playback.skipToNextTrack'),
		skipToPreviousTrack: operation('playback.skipToPreviousTrack'),
		subscribe: operation('playback.subscribe'),
		togglePlayPause: operation('playback.togglePlayPause'),
		unsubscribe: operation('playback.unsubscribe'),
	},
	playbackMetadata: {
		getMetadataStatus: operation('playbackMetadata.getMetadataStatus'),
		subscribe: operation('playbackMetadata.subscribe'),
		unsubscribe: operation('playbackMetadata.unsubscribe'),
	},
	playbackSession: {
		createSession: operation('playbackSession.createSession'),
		loadCloudQueue: operation('playbackSession.loadCloudQueue'),
		loadStreamUrl: operation('playbackSession.loadStreamUrl'),
		refreshCloudQueue: operation('playbackSession.refreshCloudQueue'),
		seek: operation('playbackSession.seek'),
		seekRelative: operation('playbackSession.seekRelative'),
		skipToItem: operation('playbackSession.skipToItem'),
		subscribe: operation('playbackSession.subscribe'),
		suspend: operation('playbackSession.suspend'),
		unsubscribe: operation('playbackSession.unsubscribe'),
	},
	playerVolume: {
		duck: operation('playerVolume.duck'),
		getVolume: operation('playerVolume.getVolume'),
		setMute: operation('playerVolume.setMute'),
		setRelativeVolume: operation('playerVolume.setRelativeVolume'),
		setVolume: operation('playerVolume.setVolume'),
		subscribe: operation('playerVolume.subscribe'),
		unduck: operation('playerVolume.unduck'),
		unsubscribe: operation('playerVolume.unsubscribe'),
	},
	playlists: {
		getPlaylists: operation('playlists.getPlaylists'),
		loadPlaylist: operation('playlists.loadPlaylist'),
		replaceQueue: operation('playlists.replaceQueue'),
		subscribe: operation('playlists.subscribe'),
		unsubscribe: operation('playlists.unsubscribe'),
	},
};
