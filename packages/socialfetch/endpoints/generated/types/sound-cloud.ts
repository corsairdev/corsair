// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Track = {
	id?: string | null;
	title?: string | null;
	url?: string | null;
	permalink?: string | null;
	description?: string | null;
	genre?: string | null;
	tags?: Array<string> | null;
	artworkUrl?: string | null;
	durationMs?: number | null;
	createdAt?: string | null;
	releaseDate?: string | null;
	labelName?: string | null;
	license?: string | null;
	isrc?: string | null;
	albumTitle?: string | null;
	artistName?: string | null;
	explicit?: boolean | null;
	downloadable?: boolean | null;
	artist?: {
		platform?: 'soundcloud' | (string & {}) | null;
		platformUserId?: string | null;
		handle?: string | null;
		displayName?: string | null;
		avatarUrl?: string | null;
		profileUrl?: string | null;
		verified?: boolean | null;
		followers?: number | null;
	} | null;
	metrics?: {
		plays?: number | null;
		likes?: number | null;
		reposts?: number | null;
		comments?: number | null;
		downloads?: number | null;
	} | null;
};
export type SoundCloudInputs = {
	'soundCloud.getProfile': {
		handle: string;
	};
	'soundCloud.getTrack': {
		url: string;
	};
	'soundCloud.listProfileTracks': {
		handle: string;
		cursor?: string;
	};
};
export type SoundCloudOutputs = {
	'soundCloud.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			platform?: 'soundcloud' | (string & {}) | null;
			handle?: string | null;
			platformUserId?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			bannerUrl?: string | null;
			profileUrl?: string | null;
			verified?: boolean | null;
			city?: string | null;
			countryCode?: string | null;
			createdAt?: string | null;
		} | null;
		metrics?: {
			followers?: number | null;
			following?: number | null;
			tracks?: number | null;
			playlists?: number | null;
			likes?: number | null;
			comments?: number | null;
			reposts?: number | null;
		} | null;
	}>;
	'soundCloud.getTrack': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		track?: Track | null;
	}>;
	'soundCloud.listProfileTracks': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		tracks?: Array<Track> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
};
