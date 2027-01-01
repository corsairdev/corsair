import { uriOf } from '../client';
import type { SpotifyEndpoints } from '../index';
import { call, change } from './call';
import type {
	PlayerGetCurrentlyPlayingResponse,
	PlayerGetDevicesResponse,
	PlayerGetQueueResponse,
	PlayerGetRecentlyPlayedResponse,
	PlayerGetStateResponse,
} from './types';
import { SpotifyEndpointOutputSchemas } from './types';

export const addToQueue: SpotifyEndpoints['playerAddToQueue'] = (ctx, input) =>
	change(ctx, 'player.addToQueue', input, 'me/player/queue', {
		method: 'POST',
		query: { uri: uriOf(input.uri), device_id: input.device_id },
	});

// Spotify answers 204 with no body when nothing is playing.
export const getCurrentlyPlaying: SpotifyEndpoints['playerGetCurrentlyPlaying'] =
	async (ctx, input) =>
		(await call<PlayerGetCurrentlyPlayingResponse | undefined>(
			ctx,
			'player.getCurrentlyPlaying',
			input,
			'me/player/currently-playing',
			{
				query: { ...input },
				reply:
					SpotifyEndpointOutputSchemas.playerGetCurrentlyPlaying.optional(),
			},
		)) ?? null;

export const getState: SpotifyEndpoints['playerGetState'] = async (
	ctx,
	input,
) =>
	(await call<PlayerGetStateResponse | undefined>(
		ctx,
		'player.getState',
		input,
		'me/player',
		{
			query: { ...input },
			reply: SpotifyEndpointOutputSchemas.playerGetState.optional(),
		},
	)) ?? null;

export const getDevices: SpotifyEndpoints['playerGetDevices'] = (ctx, input) =>
	call<PlayerGetDevicesResponse>(
		ctx,
		'player.getDevices',
		input,
		'me/player/devices',
	);

export const getQueue: SpotifyEndpoints['playerGetQueue'] = (ctx, input) =>
	call<PlayerGetQueueResponse>(
		ctx,
		'player.getQueue',
		input,
		'me/player/queue',
	);

export const getRecentlyPlayed: SpotifyEndpoints['playerGetRecentlyPlayed'] = (
	ctx,
	input,
) =>
	call<PlayerGetRecentlyPlayedResponse>(
		ctx,
		'player.getRecentlyPlayed',
		input,
		'me/player/recently-played',
		{ query: { ...input } },
	);

export const skipToNext: SpotifyEndpoints['playerSkipToNext'] = (ctx, input) =>
	change(ctx, 'player.skipToNext', input, 'me/player/next', {
		method: 'POST',
		query: { ...input },
	});

export const skipToPrevious: SpotifyEndpoints['playerSkipToPrevious'] = (
	ctx,
	input,
) =>
	change(ctx, 'player.skipToPrevious', input, 'me/player/previous', {
		method: 'POST',
		query: { ...input },
	});

export const pause: SpotifyEndpoints['playerPause'] = (ctx, input) =>
	change(ctx, 'player.pause', input, 'me/player/pause', {
		method: 'PUT',
		query: { ...input },
	});

export const resume: SpotifyEndpoints['playerResume'] = (ctx, input) =>
	change(ctx, 'player.resume', input, 'me/player/play', {
		method: 'PUT',
		query: { ...input },
	});

export const startPlayback: SpotifyEndpoints['playerStartPlayback'] = (
	ctx,
	input,
) => {
	const { device_id, context_uri, uris, offset, position_ms } = input;
	return change(ctx, 'player.startPlayback', input, 'me/player/play', {
		method: 'PUT',
		query: { device_id },
		body: {
			context_uri: context_uri && uriOf(context_uri),
			uris: uris?.map(uriOf),
			offset: offset?.uri ? { ...offset, uri: uriOf(offset.uri) } : offset,
			position_ms,
		},
	});
};

export const seek: SpotifyEndpoints['playerSeek'] = (ctx, input) =>
	change(ctx, 'player.seek', input, 'me/player/seek', {
		method: 'PUT',
		query: { ...input },
	});

export const setRepeat: SpotifyEndpoints['playerSetRepeat'] = (ctx, input) =>
	change(ctx, 'player.setRepeat', input, 'me/player/repeat', {
		method: 'PUT',
		query: { ...input },
	});

export const setShuffle: SpotifyEndpoints['playerSetShuffle'] = (ctx, input) =>
	change(ctx, 'player.setShuffle', input, 'me/player/shuffle', {
		method: 'PUT',
		query: { ...input },
	});

export const setVolume: SpotifyEndpoints['playerSetVolume'] = (ctx, input) =>
	change(ctx, 'player.setVolume', input, 'me/player/volume', {
		method: 'PUT',
		query: { ...input },
	});

export const transfer: SpotifyEndpoints['playerTransfer'] = (ctx, input) =>
	change(ctx, 'player.transfer', input, 'me/player', {
		method: 'PUT',
		body: { device_ids: [input.device_id], play: input.play },
	});
