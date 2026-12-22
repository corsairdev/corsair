// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type AppleMusicInputs = {
	'appleMusic.getAlbum': {
		albumId?: string | number;
		url?: string;
	};
	'appleMusic.getArtist': {
		artistId?: string | number;
		url?: string;
	};
	'appleMusic.getTrack': {
		trackId?: string | number;
		url?: string;
	};
	'appleMusic.search': {
		query: string;
		type?:
			| 'all'
			| 'song'
			| 'album'
			| 'artist'
			| 'playlist'
			| 'station'
			| 'music_video'
			| 'radio_episode';
	};
};
export type AppleMusicOutputs = {
	'appleMusic.getAlbum': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		album?: {
			platform?: 'apple_music' | (string & {}) | null;
			albumId?: string | null;
			title?: string | null;
			coverArtUrl?: string | null;
			albumUrl?: string | null;
			artists?: Array<{
				artistId?: string | null;
				displayName?: string | null;
				profileUrl?: string | null;
			}> | null;
			trackCount?: number | null;
			releaseInfo?: string | null;
			tracks?: Array<{
				trackId?: string | null;
				title?: string | null;
				trackNumber?: number | null;
				durationMs?: number | null;
				discNumber?: number | null;
				explicit?: boolean | null;
				albumId?: string | null;
			}> | null;
		} | null;
	}>;
	'appleMusic.getArtist': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		artist?: {
			platform?: 'apple_music' | (string & {}) | null;
			artistId?: string | null;
			displayName?: string | null;
			profileUrl?: string | null;
			artworkUrl?: string | null;
			editorialNotes?: string | null;
		} | null;
		topSongs?: Array<{
			songId?: string | null;
			title?: string | null;
			artistName?: string | null;
			songUrl?: string | null;
			durationMs?: number | null;
		}> | null;
		albums?: Array<{
			albumId?: string | null;
			title?: string | null;
			subtitle?: string | null;
			trackCount?: number | null;
			albumUrl?: string | null;
		}> | null;
		musicVideos?: Array<{
			videoId?: string | null;
			title?: string | null;
			videoUrl?: string | null;
		}> | null;
		playlists?: Array<{
			playlistId?: string | null;
			title?: string | null;
			playlistUrl?: string | null;
		}> | null;
	}>;
	'appleMusic.getTrack': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		track?: {
			platform?: 'apple_music' | (string & {}) | null;
			trackId?: string | null;
			title?: string | null;
			durationMs?: number | null;
			trackNumber?: number | null;
			explicit?: boolean | null;
			artistName?: string | null;
			albumTitle?: string | null;
			artworkUrl?: string | null;
			previewUrl?: string | null;
			trackUrl?: string | null;
		} | null;
	}>;
	'appleMusic.search': SocialfetchResult<{
		query?: string | null;
		type?:
			| 'all'
			| 'song'
			| 'album'
			| 'artist'
			| 'playlist'
			| 'station'
			| 'music_video'
			| 'radio_episode'
			| (string & {})
			| null;
		artists?: Array<{
			artistId?: string | null;
			displayName?: string | null;
			url?: string | null;
			artworkUrl?: string | null;
		}> | null;
		albums?: Array<{
			albumId?: string | null;
			title?: string | null;
			artistName?: string | null;
			url?: string | null;
			trackCount?: number | null;
			artworkUrl?: string | null;
			explicit?: boolean | null;
		}> | null;
		songs?: Array<{
			trackId?: string | null;
			title?: string | null;
			artistName?: string | null;
			url?: string | null;
			durationMs?: number | null;
			artworkUrl?: string | null;
			explicit?: boolean | null;
			previewUrl?: string | null;
		}> | null;
		playlists?: Array<{
			playlistId?: string | null;
			title?: string | null;
			url?: string | null;
			artworkUrl?: string | null;
		}> | null;
		stations?: Array<{
			stationId?: string | null;
			title?: string | null;
			url?: string | null;
			artworkUrl?: string | null;
		}> | null;
		musicVideos?: Array<{
			musicVideoId?: string | null;
			title?: string | null;
			artistName?: string | null;
			url?: string | null;
			artworkUrl?: string | null;
			explicit?: boolean | null;
		}> | null;
		radioEpisodes?: Array<{
			radioEpisodeId?: string | null;
			title?: string | null;
			artistName?: string | null;
			url?: string | null;
			artworkUrl?: string | null;
			explicit?: boolean | null;
		}> | null;
		totalResults?: number | null;
	}>;
};
