import type { SpotifyEndpoints } from '../index';
import { call, keep } from './call';
import type {
	MyDataGetFollowedArtistsResponse,
	MyDataGetProfileResponse,
	MyDataGetTopArtistsResponse,
	MyDataGetTopTracksResponse,
} from './types';

export const getProfile: SpotifyEndpoints['myDataGetProfile'] = async (
	ctx,
	input,
) =>
	keep(
		ctx.db.users,
		await call<MyDataGetProfileResponse>(ctx, 'myData.getProfile', input, 'me'),
	);

export const getFollowedArtists: SpotifyEndpoints['myDataGetFollowedArtists'] =
	(ctx, input) =>
		call<MyDataGetFollowedArtistsResponse>(
			ctx,
			'myData.getFollowedArtists',
			input,
			'me/following',
			{ query: { ...input, type: input.type || 'artist' } },
		);

export const getTopArtists: SpotifyEndpoints['myDataGetTopArtists'] = (
	ctx,
	input,
) =>
	call<MyDataGetTopArtistsResponse>(
		ctx,
		'myData.getTopArtists',
		input,
		'me/top/artists',
		{ query: { ...input } },
	);

export const getTopTracks: SpotifyEndpoints['myDataGetTopTracks'] = (
	ctx,
	input,
) =>
	call<MyDataGetTopTracksResponse>(
		ctx,
		'myData.getTopTracks',
		input,
		'me/top/tracks',
		{ query: { ...input } },
	);
