// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Album = {
	albumId?: string | null;
	title?: string | null;
	albumType?:
		| 'album'
		| 'single'
		| 'compilation'
		| 'ep'
		| 'unknown'
		| (string & {})
		| null;
	releaseDate?: string | null;
	releaseDatePrecision?: 'day' | 'month' | 'year' | (string & {}) | null;
	trackCount?: number | null;
	coverArtUrl?: string | null;
	albumUrl?: string | null;
};
export type Album2 = {
	albumId?: string | null;
	title?: string | null;
	coverArtUrl?: string | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type RelatedArtist = {
	artistId?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	profileUrl?: string | null;
};
export type SpotifyInputs = {
	'spotify.getAlbum': {
		albumId?: string | number;
		url?: string;
	};
	'spotify.getArtist': {
		artistId?: string | number;
		url?: string;
	};
	'spotify.getPlaylist': {
		playlistId?: string | number;
		url?: string;
		cursor?: string;
	};
	'spotify.getPodcast': {
		podcastId?: string | number;
		url?: string;
	};
	'spotify.getTrack': {
		trackId?: string | number;
		url?: string;
	};
	'spotify.listPodcastEpisodes': {
		podcastId?: string | number;
		url?: string;
		cursor?: string;
	};
	'spotify.search': {
		query: string;
	};
};
export type SpotifyOutputs = {
	'spotify.getAlbum': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		album?: {
			platform?: 'spotify' | (string & {}) | null;
			albumId?: string | null;
			title?: string | null;
			albumType?:
				| 'album'
				| 'single'
				| 'compilation'
				| 'ep'
				| 'unknown'
				| (string & {})
				| null;
			label?: string | null;
			releaseDate?: string | null;
			releaseDatePrecision?: 'day' | 'month' | 'year' | (string & {}) | null;
			coverArtUrl?: string | null;
			albumUrl?: string | null;
			playable?: boolean | null;
			isPreRelease?: boolean | null;
			copyright?: Array<{
				text?: string | null;
				type?: string | null;
			}> | null;
			artists?: Array<{
				artistId?: string | null;
				displayName?: string | null;
				profileUrl?: string | null;
				avatarUrl?: string | null;
			}> | null;
			trackCount?: number | null;
			tracks?: Array<{
				trackId?: string | null;
				title?: string | null;
				trackNumber?: number | null;
				discNumber?: number | null;
				durationMs?: number | null;
				explicit?: boolean | null;
				playCount?: number | null;
				artists?: Array<{
					artistId?: string | null;
					displayName?: string | null;
				}> | null;
			}> | null;
		} | null;
	}>;
	'spotify.getArtist': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		artist?: {
			platform?: 'spotify' | (string & {}) | null;
			artistId?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			profileUrl?: string | null;
			verified?: boolean | null;
			externalLinks?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
		} | null;
		metrics?: {
			followers?: number | null;
			monthlyListeners?: number | null;
			worldRank?: number | null;
			topCities?: Array<{
				city?: string | null;
				country?: string | null;
				listeners?: number | null;
				region?: string | null;
			}> | null;
		} | null;
		relatedArtists?: Array<RelatedArtist> | null;
		discographySummary?: {
			albumCount?: number | null;
			singleCount?: number | null;
			compilationCount?: number | null;
			moreAlbumsMayExist?: boolean | null;
			moreSinglesMayExist?: boolean | null;
			moreCompilationsMayExist?: boolean | null;
		} | null;
		discography?: {
			albums?: Array<Album> | null;
			singles?: Array<Album> | null;
			compilations?: Array<Album> | null;
		} | null;
	}>;
	'spotify.getPlaylist': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		playlist?: {
			platform?: 'spotify' | (string & {}) | null;
			playlistId?: string | null;
			title?: string | null;
			description?: string | null;
			coverArtUrl?: string | null;
			playlistUrl?: string | null;
			followers?: number | null;
			itemCount?: number | null;
			owner?: {
				userId?: string | null;
				displayName?: string | null;
				profileUrl?: string | null;
			} | null;
		} | null;
		items?: Array<{
			type?: 'track' | 'episode' | (string & {}) | null;
			id?: string | null;
			title?: string | null;
			url?: string | null;
			durationMs?: number | null;
			explicit?: boolean | null;
			playable?: boolean | null;
			playCount?: number | null;
			album?: Album2 | null;
			artists?: Array<{
				artistId?: string | null;
				displayName?: string | null;
			}> | null;
			podcast?: {
				podcastId?: string | null;
				title?: string | null;
			} | null;
		}> | null;
		page?: Page | null;
	}>;
	'spotify.getPodcast': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		podcast?: {
			platform?: 'spotify' | (string & {}) | null;
			podcastId?: string | null;
			title?: string | null;
			publisher?: string | null;
			description?: string | null;
			coverArtUrl?: string | null;
			podcastUrl?: string | null;
			mediaType?:
				| 'audio'
				| 'video'
				| 'mixed'
				| 'unknown'
				| (string & {})
				| null;
			explicit?: boolean | null;
			playable?: boolean | null;
			topics?: Array<string> | null;
			rating?: {
				average?: number | null;
				count?: number | null;
			} | null;
		} | null;
	}>;
	'spotify.getTrack': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		track?: {
			platform?: 'spotify' | (string & {}) | null;
			trackId?: string | null;
			title?: string | null;
			durationMs?: number | null;
			trackNumber?: number | null;
			explicit?: boolean | null;
			playable?: boolean | null;
			playCount?: number | null;
			mediaType?: string | null;
			previewUrl?: string | null;
			trackUrl?: string | null;
		} | null;
		album?: {
			albumId?: string | null;
			title?: string | null;
			albumType?: string | null;
			releaseYear?: number | null;
			releaseDateIso?: string | null;
			coverArtUrl?: string | null;
			albumUrl?: string | null;
			trackCount?: number | null;
		} | null;
		artists?: Array<RelatedArtist> | null;
	}>;
	'spotify.listPodcastEpisodes': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		podcastId?: string | null;
		totalCount?: number | null;
		episodes?: Array<{
			episodeId?: string | null;
			title?: string | null;
			description?: string | null;
			durationMs?: number | null;
			releaseDate?: string | null;
			explicit?: boolean | null;
			playable?: boolean | null;
			paywalled?: boolean | null;
			mediaTypes?: Array<'audio' | 'video' | (string & {})> | null;
			coverArtUrl?: string | null;
			previewUrl?: string | null;
			episodeUrl?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'spotify.search': SocialfetchResult<{
		query?: string | null;
		tracks?: Array<{
			trackId?: string | null;
			title?: string | null;
			trackUrl?: string | null;
			durationMs?: number | null;
			explicit?: boolean | null;
			playable?: boolean | null;
			album?: Album2 | null;
			artists?: Array<{
				artistId?: string | null;
				displayName?: string | null;
			}> | null;
		}> | null;
		artists?: Array<{
			artistId?: string | null;
			displayName?: string | null;
			profileUrl?: string | null;
			avatarUrl?: string | null;
			verified?: boolean | null;
		}> | null;
		albums?: Array<{
			albumId?: string | null;
			title?: string | null;
			albumType?:
				| 'album'
				| 'single'
				| 'compilation'
				| 'ep'
				| 'unknown'
				| (string & {})
				| null;
			releaseYear?: number | null;
			coverArtUrl?: string | null;
			albumUrl?: string | null;
			artists?: Array<{
				artistId?: string | null;
				displayName?: string | null;
			}> | null;
		}> | null;
		playlists?: Array<{
			playlistId?: string | null;
			title?: string | null;
			description?: string | null;
			coverArtUrl?: string | null;
			playlistUrl?: string | null;
			owner?: {
				userId?: string | null;
				displayName?: string | null;
				profileUrl?: string | null;
			} | null;
		}> | null;
		podcasts?: Array<{
			podcastId?: string | null;
			title?: string | null;
			publisher?: string | null;
			coverArtUrl?: string | null;
			podcastUrl?: string | null;
			mediaType?:
				| 'audio'
				| 'video'
				| 'mixed'
				| 'unknown'
				| (string & {})
				| null;
			topics?: Array<string> | null;
		}> | null;
		episodes?: Array<{
			episodeId?: string | null;
			title?: string | null;
			description?: string | null;
			durationMs?: number | null;
			releaseDate?: string | null;
			explicit?: boolean | null;
			coverArtUrl?: string | null;
			episodeUrl?: string | null;
			podcast?: {
				podcastId?: string | null;
				title?: string | null;
				publisher?: string | null;
			} | null;
		}> | null;
		audiobooks?: Array<{
			audiobookId?: string | null;
			title?: string | null;
			authors?: Array<string> | null;
			description?: string | null;
			durationMs?: number | null;
			publishDate?: string | null;
			coverArtUrl?: string | null;
			audiobookUrl?: string | null;
		}> | null;
	}>;
};
