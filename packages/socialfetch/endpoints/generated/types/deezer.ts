// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Album = {
	id?: number | null;
	title?: string | null;
	url?: string | null;
	images?: Image | null;
};
export type Artist = {
	id?: number | null;
	name?: string | null;
	url?: string | null;
	images?: Image | null;
};
export type Artist2 = {
	id?: number | null;
	name?: string | null;
	url?: string | null;
	images?: Image | null;
	fanCount?: number | null;
};
export type Credit = {
	role?: string | null;
	names?: Array<string> | null;
};
export type Data = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	requestedId?: string | null;
	album?: {
		id?: number | null;
		title?: string | null;
		url?: string | null;
		images?: Image | null;
		recordType?:
			| 'album'
			| 'ep'
			| 'single'
			| 'compilation'
			| (string & {})
			| null
			| null;
		releasedAt?: string | null;
		trackCount?: number | null;
		fanCount?: number | null;
		explicit?: boolean | null;
		artist?: Artist | null;
		upc?: string | null;
		label?: string | null;
		durationMs?: number | null;
		originalReleasedAt?: string | null;
		physicalReleasedAt?: string | null;
		subtypes?: {
			studio?: boolean | null;
			live?: boolean | null;
			compilation?: boolean | null;
			karaoke?: boolean | null;
		} | null;
		genres?: Array<{
			id?: number | null;
			name?: string | null;
		}> | null;
		primaryGenreId?: number | null;
		explicitness?: Explicitness | null;
		available?: boolean | null;
		copyright?: string | null;
		phonogramCopyright?: string | null;
		artists?: Array<{
			id?: number | null;
			name?: string | null;
			url?: string | null;
			images?: Image | null;
			role?: string | null;
		}> | null;
		credits?: Array<Credit> | null;
		tracks?: Array<Track> | null;
		tracksComplete?: boolean | null;
	} | null;
};
export type Data2 = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	track?: Track2 | null;
};
export type Episode = {
	id?: number | null;
	title?: string | null;
	url?: string | null;
	images?: Image | null;
	description?: string | null;
	durationMs?: number | null;
	releasedAt?: string | null;
	available?: boolean | null;
	explicit?: boolean | null;
	show?: {
		id?: number | null;
		title?: string | null;
	} | null;
};
export type Event = {
	id?: number | null;
	name?: string | null;
	url?: string | null;
	startAt?: string | null;
	hasTime?: boolean | null;
	status?: string | null;
	venue?: string | null;
	city?: string | null;
	countryCode?: string | null;
	coordinates?: {
		latitude?: number | null;
		longitude?: number | null;
	} | null;
	types?: Type | null;
	performers?: Array<Performer> | null;
	performersTruncated?: boolean | null;
};
export type Explicitness = {
	lyrics?: number | null;
	cover?: number | null;
};
export type FeaturedPlaylist = {
	id?: number | null;
	title?: string | null;
	url?: string | null;
	images?: Image | null;
	trackCount?: number | null;
	fanCount?: number | null;
	durationMs?: number | null;
	description?: string | null;
	isPublic?: boolean | null;
	creator?: {
		id?: number | null;
		name?: string | null;
	} | null;
};
export type Image = {
	id?: string | null;
	small?: string | null;
	medium?: string | null;
	big?: string | null;
	xl?: string | null;
};
export type MostPopularRelease = {
	id?: number | null;
	title?: string | null;
	url?: string | null;
	images?: Image | null;
	recordType?:
		| 'album'
		| 'ep'
		| 'single'
		| 'compilation'
		| (string & {})
		| null
		| null;
	releasedAt?: string | null;
	trackCount?: number | null;
	fanCount?: number | null;
	explicit?: boolean | null;
	artist?: Artist | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Performer = {
	artist?: Artist | null;
	fanCount?: number | null;
	isMain?: boolean | null;
	isSupport?: boolean | null;
	order?: number | null;
};
export type Podcast = {
	id?: number | null;
	title?: string | null;
	url?: string | null;
	images?: Image | null;
	description?: string | null;
	fanCount?: number | null;
	available?: boolean | null;
};
export type Track = {
	id?: number | null;
	title?: string | null;
	titleShort?: string | null;
	version?: string | null;
	isrc?: string | null;
	url?: string | null;
	durationMs?: number | null;
	trackNumber?: number | null;
	discNumber?: number | null;
	rank?: number | null;
	explicit?: boolean | null;
	available?: boolean | null;
	previewUrl?: string | null;
	previewExpiresAt?: string | null;
	addedAt?: string | null;
	artist?: Artist | null;
	album?: Album | null;
};
export type Track2 = {
	id?: number | null;
	title?: string | null;
	titleShort?: string | null;
	version?: string | null;
	isrc?: string | null;
	url?: string | null;
	durationMs?: number | null;
	trackNumber?: number | null;
	discNumber?: number | null;
	rank?: number | null;
	explicit?: boolean | null;
	available?: boolean | null;
	previewUrl?: string | null;
	previewExpiresAt?: string | null;
	addedAt?: string | null;
	artist?: Artist | null;
	album?: Album | null;
	bpm?: number | null;
	replayGain?: number | null;
	releasedAt?: string | null;
	physicalReleasedAt?: string | null;
	explicitness?: Explicitness | null;
	availableCountries?: Array<string> | null;
	subscriptionOnlyCountries?: Array<string> | null;
	availability?: {
		freeFrom?: string | null;
		premiumFrom?: string | null;
		freeAvailable?: boolean | null;
		premiumAvailable?: boolean | null;
	} | null;
	qualities?: Array<string> | null;
	artists?: Array<{
		id?: number | null;
		name?: string | null;
		url?: string | null;
		images?: Image | null;
		role?: string | null;
		rank?: number | null;
		names?: Record<string, string> | null;
	}> | null;
	credits?: Array<Credit> | null;
	copyright?: string | null;
	otherReleases?: Array<{
		albumId?: number | null;
		title?: string | null;
		releasedAt?: string | null;
		artistName?: string | null;
	}> | null;
	updatedAt?: string | null;
};
export type Type = {
	concert?: boolean | null;
	festival?: boolean | null;
	livestreamConcert?: boolean | null;
	livestreamFestival?: boolean | null;
};
export type User = {
	id?: number | null;
	name?: string | null;
	url?: string | null;
	images?: Image | null;
	country?: string | null;
};
export type DeezerInputs = {
	'deezer.getAlbum': {
		albumId: string | number;
		language?: string | null;
	};
	'deezer.getAlbumByUpc': {
		upc: string;
		language?: string | null;
	};
	'deezer.getAlbums': {
		ids: Array<string | number> | string;
	};
	'deezer.getArtist': {
		artistId: string | number;
		language?: string | null;
	};
	'deezer.getArtistMix': {
		artistId: string | number;
	};
	'deezer.getArtists': {
		ids: Array<string | number> | string;
	};
	'deezer.getCharts': {
		type?: 'tracks' | 'albums' | 'artists' | 'playlists' | 'podcasts';
		genreId?: string | number;
		country?: string | null;
		limit?: number;
	};
	'deezer.getEpisode': {
		episodeId: string | number;
	};
	'deezer.getEvent': {
		eventId: string | number;
	};
	'deezer.getOembed': {
		url: string;
	};
	'deezer.getPages': {
		path?: string;
		language?: string | null;
	};
	'deezer.getPlaylist': {
		playlistId: string | number;
		language?: string | null;
	};
	'deezer.getPlaylists': {
		ids: Array<string | number> | string;
	};
	'deezer.getShow': {
		showId: string | number;
		language?: string | null;
	};
	'deezer.getStation': {
		stationId: string | number;
	};
	'deezer.getTrack': {
		trackId: string | number;
		language?: string | null;
	};
	'deezer.getTrackByIsrc': {
		isrc: string;
		language?: string | null;
	};
	'deezer.getTrackLyrics': {
		trackId: string | number;
	};
	'deezer.getTracks': {
		ids: Array<string | number> | string;
	};
	'deezer.getUser': {
		userId: string | number;
	};
	'deezer.listArtistAlbums': {
		artistId: string | number;
		role?: 'main' | 'featured';
		includeNonOfficial?: boolean;
		recordType?: 'album' | 'ep' | 'single';
		subType?: 'studio' | 'live' | 'compilation' | 'karaoke';
		sort?: 'title' | 'newest' | 'popular';
		limit?: number;
		cursor?: string;
	};
	'deezer.listArtistEvents': {
		artistId: string | number;
		type?: 'concert' | 'festival';
		near?: string;
		limit?: number;
		cursor?: string;
	};
	'deezer.listArtistPlaylists': {
		artistId: string | number;
		limit?: number;
		cursor?: string;
	};
	'deezer.listArtistTopTracks': {
		artistId: string | number;
		limit?: number;
	};
	'deezer.listEvents': {
		query?: string;
		type?: 'concert' | 'festival';
		limit?: number;
		cursor?: string;
	};
	'deezer.listGenreArtists': {
		genreId: string | number;
	};
	'deezer.listGenres': {
		language?: string | null;
	};
	'deezer.listPlaylistTracks': {
		playlistId: string | number;
		limit?: number;
		cursor?: string;
	};
	'deezer.listRadioTracks': {
		radioId: string | number;
	};
	'deezer.listRadios': {
		genreId?: string | number;
	};
	'deezer.listRelatedArtists': {
		artistId: string | number;
	};
	'deezer.listShowEpisodes': {
		showId: string | number;
		limit?: number;
		cursor?: string;
	};
	'deezer.listUserConnections': {
		userId: string | number;
		kind: 'followers' | 'following';
		limit?: number;
		cursor?: string;
	};
	'deezer.listUserLibrary': {
		userId: string | number;
		kind: 'albums' | 'artists' | 'tracks';
		limit?: number;
		cursor?: string;
	};
	'deezer.listUserPlaylists': {
		userId: string | number;
		limit?: number;
		cursor?: string;
	};
	'deezer.search': {
		query: string;
		type?:
			| 'track'
			| 'artist'
			| 'album'
			| 'playlist'
			| 'show'
			| 'episode'
			| 'station'
			| 'user';
		limit?: number;
		cursor?: string;
	};
};
export type DeezerOutputs = {
	'deezer.getAlbum': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		requestedId?: string | null;
		album?: {
			id?: number | null;
			title?: string | null;
			url?: string | null;
			images?: Image | null;
			recordType?:
				| 'album'
				| 'ep'
				| 'single'
				| 'compilation'
				| (string & {})
				| null
				| null;
			releasedAt?: string | null;
			trackCount?: number | null;
			fanCount?: number | null;
			explicit?: boolean | null;
			artist?: Artist | null;
			upc?: string | null;
			label?: string | null;
			durationMs?: number | null;
			originalReleasedAt?: string | null;
			physicalReleasedAt?: string | null;
			subtypes?: {
				studio?: boolean | null;
				live?: boolean | null;
				compilation?: boolean | null;
				karaoke?: boolean | null;
			} | null;
			genres?: Array<{
				id?: number | null;
				name?: string | null;
			}> | null;
			primaryGenreId?: number | null;
			explicitness?: Explicitness | null;
			available?: boolean | null;
			copyright?: string | null;
			phonogramCopyright?: string | null;
			artists?: Array<{
				id?: number | null;
				name?: string | null;
				url?: string | null;
				images?: Image | null;
				role?: string | null;
			}> | null;
			credits?: Array<Credit> | null;
			tracks?: Array<Track> | null;
			tracksComplete?: boolean | null;
		} | null;
	}>;
	'deezer.getAlbumByUpc': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		requestedId?: string | null;
		album?: {
			id?: number | null;
			title?: string | null;
			url?: string | null;
			images?: Image | null;
			recordType?:
				| 'album'
				| 'ep'
				| 'single'
				| 'compilation'
				| (string & {})
				| null
				| null;
			releasedAt?: string | null;
			trackCount?: number | null;
			fanCount?: number | null;
			explicit?: boolean | null;
			artist?: Artist | null;
			upc?: string | null;
			label?: string | null;
			durationMs?: number | null;
			originalReleasedAt?: string | null;
			physicalReleasedAt?: string | null;
			subtypes?: {
				studio?: boolean | null;
				live?: boolean | null;
				compilation?: boolean | null;
				karaoke?: boolean | null;
			} | null;
			genres?: Array<{
				id?: number | null;
				name?: string | null;
			}> | null;
			primaryGenreId?: number | null;
			explicitness?: Explicitness | null;
			available?: boolean | null;
			copyright?: string | null;
			phonogramCopyright?: string | null;
			artists?: Array<{
				id?: number | null;
				name?: string | null;
				url?: string | null;
				images?: Image | null;
				role?: string | null;
			}> | null;
			credits?: Array<Credit> | null;
			tracks?: Array<Track> | null;
			tracksComplete?: boolean | null;
		} | null;
	}>;
	'deezer.getAlbums': SocialfetchResult<{
		requested?: number | null;
		albums?: Array<{
			id?: number | null;
			title?: string | null;
			url?: string | null;
			images?: Image | null;
			recordType?:
				| 'album'
				| 'ep'
				| 'single'
				| 'compilation'
				| (string & {})
				| null
				| null;
			releasedAt?: string | null;
			trackCount?: number | null;
			fanCount?: number | null;
			explicit?: boolean | null;
			artist?: Artist | null;
			label?: string | null;
			mostPopularTrackId?: number | null;
			subtypes?: {
				studio?: boolean | null;
				live?: boolean | null;
				compilation?: boolean | null;
				karaoke?: boolean | null;
			} | null;
			hasAiContent?: boolean | null;
			isDolbyAtmos?: boolean | null;
			isExclusive?: boolean | null;
			copyright?: string | null;
			durationMs?: number | null;
		}> | null;
		notFoundIds?: Array<number> | null;
	}>;
	'deezer.getArtist': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		artist?: {
			id?: number | null;
			name?: string | null;
			url?: string | null;
			images?: Image | null;
			fanCount?: number | null;
			albumCount?: number | null;
			biography?: {
				html?: string | null;
				summary?: string | null;
			} | null;
			links?: {
				website?: string | null;
				twitter?: string | null;
				facebook?: string | null;
			} | null;
			banner?: {
				image?: Image | null;
				backgroundColor?: string | null;
				credit?: string | null;
			} | null;
			names?: Record<string, string> | null;
			hasMix?: boolean | null;
			mostPopularRelease?: MostPopularRelease | null;
			featuredPlaylists?: Array<FeaturedPlaylist> | null;
		} | null;
	}>;
	'deezer.getArtistMix': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		tracks?: Array<Track> | null;
	}>;
	'deezer.getArtists': SocialfetchResult<{
		requested?: number | null;
		artists?: Array<{
			id?: number | null;
			name?: string | null;
			url?: string | null;
			images?: Image | null;
			fanCount?: number | null;
			onTour?: boolean | null;
			isPlaceholder?: boolean | null;
			hasPartialDiscography?: boolean | null;
			biography?: {
				html?: string | null;
			} | null;
			links?: {
				website?: string | null;
				twitter?: string | null;
				facebook?: string | null;
				instagram?: string | null;
			} | null;
		}> | null;
		notFoundIds?: Array<number> | null;
	}>;
	'deezer.getCharts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		type?:
			| 'tracks'
			| 'albums'
			| 'artists'
			| 'playlists'
			| 'podcasts'
			| (string & {})
			| null;
		genreId?: number | null;
		country?: string | null;
		tracks?: Array<Track> | null;
		albums?: Array<MostPopularRelease> | null;
		artists?: Array<Artist2> | null;
		playlists?: Array<FeaturedPlaylist> | null;
		podcasts?: Array<Podcast> | null;
		windowLimited?: boolean | null;
	}>;
	'deezer.getEpisode': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		episode?: {
			id?: number | null;
			title?: string | null;
			url?: string | null;
			images?: Image | null;
			description?: string | null;
			durationMs?: number | null;
			releasedAt?: string | null;
			available?: boolean | null;
			explicit?: boolean | null;
			show?: {
				id?: number | null;
				title?: string | null;
			} | null;
			audioUrl?: string | null;
			showTitle?: string | null;
			isDirectStream?: boolean | null;
		} | null;
	}>;
	'deezer.getEvent': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		event?: {
			id?: number | null;
			name?: string | null;
			url?: string | null;
			startAt?: string | null;
			hasTime?: boolean | null;
			status?: string | null;
			venue?: string | null;
			city?: string | null;
			countryCode?: string | null;
			coordinates?: {
				latitude?: number | null;
				longitude?: number | null;
			} | null;
			types?: Type | null;
			performers?: Array<Performer> | null;
			performersTruncated?: boolean | null;
			description?: string | null;
			durationMinutes?: number | null;
		} | null;
	}>;
	'deezer.getOembed': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		embed?: {
			entity?: string | null;
			id?: number | null;
			url?: string | null;
			title?: string | null;
			authorName?: string | null;
			thumbnailUrl?: string | null;
			thumbnailWidth?: number | null;
			thumbnailHeight?: number | null;
			html?: string | null;
			width?: number | null;
			height?: number | null;
		} | null;
	}>;
	'deezer.getPages': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		path?: string | null;
		title?: string | null;
		sections?: Array<{
			id?: string | null;
			title?: string | null;
			layout?: string | null;
			hasMore?: boolean | null;
			moreTarget?: string | null;
			items?: Array<{
				kind?:
					| 'playlist'
					| 'album'
					| 'artist'
					| 'show'
					| 'channel'
					| 'station'
					| 'other'
					| (string & {})
					| null;
				id?: string | null;
				title?: string | null;
				subtitle?: string | null;
				url?: string | null;
				images?: Image | null;
				trackCount?: number | null;
				fanCount?: number | null;
			}> | null;
		}> | null;
	}>;
	'deezer.getPlaylist': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		playlist?: {
			id?: number | null;
			title?: string | null;
			url?: string | null;
			images?: Image | null;
			trackCount?: number | null;
			fanCount?: number | null;
			durationMs?: number | null;
			description?: string | null;
			isPublic?: boolean | null;
			creator?: {
				id?: number | null;
				name?: string | null;
			} | null;
			isCollaborative?: boolean | null;
			isEditorial?: boolean | null;
			isSponsored?: boolean | null;
			hasLinkedArtist?: boolean | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		} | null;
	}>;
	'deezer.getPlaylists': SocialfetchResult<{
		requested?: number | null;
		playlists?: Array<{
			id?: number | null;
			title?: string | null;
			url?: string | null;
			images?: Image | null;
			trackCount?: number | null;
			fanCount?: number | null;
			durationMs?: number | null;
			description?: string | null;
			isPublic?: boolean | null;
			creator?: {
				id?: number | null;
				name?: string | null;
			} | null;
			isEditorial?: boolean | null;
			isSponsored?: boolean | null;
			isAlgorithmic?: boolean | null;
			isChart?: boolean | null;
		}> | null;
		notFoundIds?: Array<number> | null;
	}>;
	'deezer.getShow': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		show?: {
			id?: number | null;
			title?: string | null;
			url?: string | null;
			images?: Image | null;
			description?: string | null;
			fanCount?: number | null;
			available?: boolean | null;
			episodeCount?: number | null;
			isExplicit?: boolean | null;
			language?: string | null;
			publisher?: string | null;
			genres?: Array<{
				id?: number | null;
				name?: string | null;
			}> | null;
			isAdvertisingAllowed?: boolean | null;
		} | null;
	}>;
	'deezer.getStation': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		station?: {
			id?: number | null;
			name?: string | null;
			images?: Image | null;
			country?: string | null;
			description?: string | null;
			streams?: Array<{
				url?: string | null;
				codec?: string | null;
				bitrateKbps?: number | null;
			}> | null;
		} | null;
	}>;
	'deezer.getTrack': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		track?: Track2 | null;
	}>;
	'deezer.getTrackByIsrc': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		track?: Track2 | null;
	}>;
	'deezer.getTrackLyrics': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		trackId?: number | null;
		lyrics?: {
			text?: string | null;
			lines?: Array<{
				text?: string | null;
				translation?: string | null;
				startMs?: number | null;
				durationMs?: number | null;
				timestamp?: string | null;
			}> | null;
			wordTimedLines?: Array<{
				startMs?: number | null;
				endMs?: number | null;
				words?: Array<{
					text?: string | null;
					startMs?: number | null;
					endMs?: number | null;
				}> | null;
			}> | null;
			writers?: string | null;
			copyright?: string | null;
			licence?: string | null;
			hasSyncedLyrics?: boolean | null;
		} | null;
	}>;
	'deezer.getTracks': SocialfetchResult<{
		requested?: number | null;
		tracks?: Array<Track2> | null;
		notFoundIds?: Array<number> | null;
	}>;
	'deezer.getUser': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: User | null;
	}>;
	'deezer.listArtistAlbums': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		albums?: Array<MostPopularRelease> | null;
		page?: Page | null;
		windowLimited?: boolean | null;
	}>;
	'deezer.listArtistEvents': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		onTour?: boolean | null;
		events?: Array<Event> | null;
		page?: Page | null;
	}>;
	'deezer.listArtistPlaylists': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		playlists?: Array<FeaturedPlaylist> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'deezer.listArtistTopTracks': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		tracks?: Array<Track> | null;
		total?: number | null;
	}>;
	'deezer.listEvents': SocialfetchResult<{
		region?: string | null;
		events?: Array<Event> | null;
		page?: Page | null;
	}>;
	'deezer.listGenreArtists': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		artists?: Array<Artist2> | null;
	}>;
	'deezer.listGenres': SocialfetchResult<{
		genres?: Array<{
			id?: number | null;
			name?: string | null;
			images?: Image | null;
		}> | null;
	}>;
	'deezer.listPlaylistTracks': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		tracks?: Array<Track> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'deezer.listRadioTracks': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		tracks?: Array<Track> | null;
	}>;
	'deezer.listRadios': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		radios?: Array<{
			id?: number | null;
			title?: string | null;
			description?: string | null;
			images?: Image | null;
		}> | null;
	}>;
	'deezer.listRelatedArtists': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		artists?: Array<Artist2> | null;
	}>;
	'deezer.listShowEpisodes': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		episodes?: Array<Episode> | null;
		total?: number | null;
		available?: boolean | null;
		page?: Page | null;
	}>;
	'deezer.listUserConnections': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		kind?: 'followers' | 'following' | (string & {}) | null;
		users?: Array<User> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'deezer.listUserLibrary': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		kind?: 'albums' | 'artists' | 'tracks' | (string & {}) | null;
		albums?: Array<MostPopularRelease> | null;
		artists?: Array<Artist2> | null;
		tracks?: Array<Track> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'deezer.listUserPlaylists': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		playlists?: Array<FeaturedPlaylist> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'deezer.search': SocialfetchResult<{
		query?: string | null;
		type?:
			| 'track'
			| 'artist'
			| 'album'
			| 'playlist'
			| 'show'
			| 'episode'
			| 'station'
			| 'user'
			| (string & {})
			| null;
		tracks?: Array<Track> | null;
		artists?: Array<Artist2> | null;
		albums?: Array<MostPopularRelease> | null;
		playlists?: Array<FeaturedPlaylist> | null;
		shows?: Array<Podcast> | null;
		episodes?: Array<Episode> | null;
		stations?: Array<{
			id?: number | null;
			name?: string | null;
			images?: Image | null;
			country?: string | null;
			description?: string | null;
		}> | null;
		users?: Array<User> | null;
		total?: number | null;
		page?: Page | null;
		windowLimited?: boolean | null;
	}>;
};
