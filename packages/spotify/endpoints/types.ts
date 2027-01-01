import { z } from 'zod';

// ── Parts ───────────────────────────────────────────────────────────────────

const Links = z.object({ spotify: z.string().optional() }).optional();

const Images = z
	.array(
		z.object({
			url: z.string(),
			height: z.number().nullable().optional(),
			width: z.number().nullable().optional(),
		}),
	)
	.nullable()
	.optional();

const paging = <T extends z.ZodType>(item: T) =>
	z.object({
		href: z.string().optional(),
		limit: z.number().optional(),
		next: z.string().nullable().optional(),
		offset: z.number().optional(),
		previous: z.string().nullable().optional(),
		total: z.number().optional(),
		items: z.array(item).optional(),
	});

export const AlbumSchema = z.object({
	id: z.string(),
	name: z.string(),
	album_type: z.string(),
	total_tracks: z.number().optional(),
	available_markets: z.array(z.string()).optional(),
	external_urls: Links,
	href: z.string().optional(),
	images: Images,
	release_date: z.string().optional(),
	release_date_precision: z.string().optional(),
	artists: z
		.array(
			z.object({
				id: z.string(),
				name: z.string(),
				external_urls: Links,
			}),
		)
		.optional(),
	uri: z.string().optional(),
});

export const ArtistSchema = z.object({
	id: z.string(),
	name: z.string(),
	external_urls: Links,
	followers: z.object({ total: z.number().optional() }).optional(),
	genres: z.array(z.string()).optional(),
	href: z.string().optional(),
	images: Images,
	popularity: z.number().optional(),
	uri: z.string().optional(),
});

export const TrackSchema = z.object({
	// A local file in a playlist has no ID.
	id: z.string().nullable(),
	name: z.string(),
	artists: z
		.array(z.object({ id: z.string().nullable(), name: z.string() }))
		.optional(),
	album: AlbumSchema.partial().optional(),
	duration_ms: z.number().optional(),
	explicit: z.boolean().optional(),
	external_urls: Links,
	href: z.string().nullable().optional(),
	is_local: z.boolean().optional(),
	is_playable: z.boolean().optional(),
	popularity: z.number().optional(),
	preview_url: z.string().nullable().optional(),
	track_number: z.number().optional(),
	type: z.string().optional(),
	uri: z.string().optional(),
});

const ResumePoint = z
	.object({
		fully_played: z.boolean().optional(),
		resume_position_ms: z.number().optional(),
	})
	.optional();

const ShowSchema = z.object({
	id: z.string(),
	name: z.string(),
	description: z.string().optional(),
	publisher: z.string().optional(),
	total_episodes: z.number().nullable().optional(),
	languages: z.array(z.string()).optional(),
	explicit: z.boolean().optional(),
	media_type: z.string().optional(),
	external_urls: Links,
	href: z.string().optional(),
	images: Images,
	uri: z.string().optional(),
});

const EpisodeSchema = z.object({
	id: z.string(),
	name: z.string(),
	description: z.string().optional(),
	duration_ms: z.number().optional(),
	release_date: z.string().optional(),
	explicit: z.boolean().optional(),
	is_playable: z.boolean().optional(),
	languages: z.array(z.string()).optional(),
	resume_point: ResumePoint,
	external_urls: Links,
	href: z.string().optional(),
	images: Images,
	type: z.string().optional(),
	uri: z.string().optional(),
});

const AudiobookSchema = z.object({
	id: z.string(),
	name: z.string(),
	authors: z.array(z.object({ name: z.string().optional() })).optional(),
	narrators: z.array(z.object({ name: z.string().optional() })).optional(),
	description: z.string().optional(),
	publisher: z.string().optional(),
	edition: z.string().optional(),
	total_chapters: z.number().nullable().optional(),
	languages: z.array(z.string()).optional(),
	explicit: z.boolean().optional(),
	external_urls: Links,
	href: z.string().optional(),
	images: Images,
	uri: z.string().optional(),
});

const ChapterSchema = z.object({
	id: z.string(),
	name: z.string(),
	chapter_number: z.number().optional(),
	description: z.string().optional(),
	duration_ms: z.number().optional(),
	release_date: z.string().optional(),
	is_playable: z.boolean().optional(),
	resume_point: ResumePoint,
	external_urls: Links,
	href: z.string().optional(),
	images: Images,
	uri: z.string().optional(),
});

/** What a player or a playlist holds: a track or a podcast episode. */
const PlayableSchema = TrackSchema.extend({
	show: ShowSchema.partial().optional(),
	description: z.string().optional(),
	release_date: z.string().optional(),
	resume_point: ResumePoint,
	images: Images,
});

const PlaylistTrackSchema = z.object({
	added_at: z.string().nullable().optional(),
	added_by: z.object({ id: z.string().optional() }).nullable().optional(),
	is_local: z.boolean().optional(),
	item: PlayableSchema.nullable()
		.optional()
		.describe('The track or episode. Null when Spotify no longer has it'),
	track: PlayableSchema.nullable()
		.optional()
		.describe('The old name of `item`. Use `item`'),
});

export const PlaylistSchema = z.object({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	public: z.boolean().nullable().optional(),
	collaborative: z.boolean().optional(),
	owner: z
		.object({
			id: z.string(),
			display_name: z.string().nullable().optional(),
			external_urls: Links,
		})
		.optional(),
	followers: z.object({ total: z.number().optional() }).optional(),
	images: Images,
	snapshot_id: z.string().optional(),
	items: z
		.object({
			href: z.string().optional(),
			total: z.number().optional(),
			next: z.string().nullable().optional(),
			items: z.array(PlaylistTrackSchema).optional(),
		})
		.optional()
		.describe('How many items it has. playlists.get also gives the first 100'),
	tracks: z
		.object({
			href: z.string().optional(),
			total: z.number().optional(),
		})
		.optional()
		.describe('The old name of `items`. Use `items`'),
	external_urls: Links,
	href: z.string().optional(),
	uri: z.string().optional(),
});

const AudioFeaturesSchema = z.object({
	id: z.string(),
	danceability: z.number().optional(),
	energy: z.number().optional(),
	key: z.number().optional(),
	loudness: z.number().optional(),
	mode: z.number().optional(),
	speechiness: z.number().optional(),
	acousticness: z.number().optional(),
	instrumentalness: z.number().optional(),
	liveness: z.number().optional(),
	valence: z.number().optional(),
	tempo: z.number().optional(),
	duration_ms: z.number().optional(),
	time_signature: z.number().optional(),
});

const ContextSchema = z
	.object({
		external_urls: Links,
		href: z.string().optional(),
		type: z.string().optional(),
		uri: z.string().optional(),
	})
	.nullable()
	.optional();

const CurrentlyPlayingSchema = z.object({
	timestamp: z.number().optional(),
	context: ContextSchema,
	progress_ms: z.number().nullable().optional(),
	is_playing: z.boolean().optional(),
	item: PlayableSchema.nullable().optional(),
	currently_playing_type: z.string().optional(),
	actions: z
		.object({
			disallows: z.object({ resuming: z.boolean().optional() }).optional(),
		})
		.optional(),
});

const DeviceSchema = z.object({
	id: z.string().nullable().optional(),
	name: z.string().optional(),
	type: z.string().optional(),
	is_active: z.boolean().optional(),
	is_private_session: z.boolean().optional(),
	is_restricted: z.boolean().optional(),
	volume_percent: z.number().nullable().optional(),
	supports_volume: z.boolean().optional(),
});

export const ProfileSchema = z.object({
	id: z.string(),
	account_id: z.string().optional(),
	display_name: z.string().nullable().optional(),
	external_urls: Links,
	href: z.string().optional(),
	images: Images,
	type: z.string().optional(),
	uri: z.string().optional(),
});

const Done = z.object({ success: z.literal(true) });
const Snapshot = z.object({
	snapshot_id: z
		.string()
		.optional()
		.describe('The version of the playlist after this change'),
});

// ── Inputs ──────────────────────────────────────────────────────────────────

const id = (kind: string) =>
	z.string().describe(`Spotify ID of the ${kind}. Its URI or link works too`);
const ids = (kind: string, max: number) =>
	z
		.array(z.string())
		.min(1)
		.max(max)
		.describe(`Spotify IDs, URIs or links of the ${kind}. At most ${max}`);
const market = z
	.string()
	.optional()
	.describe('Two-letter country code, like "US"');
const offset = z
	.number()
	.optional()
	.describe('How many to skip, to read the next page');
const limit = (max: number, usual = 20) =>
	z.number().optional().describe(`How many to return, 1 to ${max} (${usual})`);
const device_id = z
	.string()
	.optional()
	.describe(
		'Device to use, from player.getDevices. The active one when left out',
	);
const additional_types = z
	.string()
	.optional()
	.describe('"track,episode" to get podcast episodes as episodes');
const uris = (max: number, what: string) =>
	z
		.array(z.string())
		.min(1)
		.max(max)
		.describe(`${what}, as Spotify URIs or links. At most ${max}`);

const page = { limit: limit(50), offset };
const byId = (kind: string) => z.object({ id: id(kind), market });
const byIds = (kind: string, max: number) =>
	z.object({ ids: ids(kind, max), market });

const search = {
	q: z
		.string()
		.describe(
			'Words to look for. Filters work too, like "artist:Nirvana year:1991"',
		),
	market,
	limit: z
		.number()
		.optional()
		.describe(
			'How many to return, 1 to 10 (5). Apps with Business access: up to 50',
		),
	offset,
};

const TIME_RANGE = z
	.enum(['short_term', 'medium_term', 'long_term'])
	.optional()
	.describe(
		'short_term: about 4 weeks. medium_term: about 6 months (used when left out). long_term: about a year',
	);

const playlist_id = id('playlist');
const onDevice = z.object({ device_id });
const inLibrary = z.object({
	uris: uris(
		40,
		'Tracks, albums, episodes, shows, audiobooks, artists, users or playlists',
	),
});

export const SpotifyEndpointInputSchemas = {
	albumsGet: byId('album'),
	albumsGetMany: byIds('albums', 20),
	albumsGetNewReleases: z.object({ ...page, country: market }),
	albumsGetTracks: z.object({ id: id('album'), ...page, market }),
	albumsSearch: z.object({ ...search, type: z.literal('album').optional() }),

	artistsGet: z.object({ id: id('artist') }),
	artistsGetMany: z.object({ ids: ids('artists', 50) }),
	artistsGetAlbums: z.object({
		id: id('artist'),
		include_groups: z
			.string()
			.optional()
			.describe('Any of album, single, appears_on, compilation, with commas'),
		market,
		limit: limit(10, 5),
		offset,
	}),
	artistsGetRelatedArtists: z.object({ id: id('artist') }),
	artistsGetTopTracks: byId('artist'),
	artistsSearch: z.object({ ...search, type: z.literal('artist').optional() }),

	tracksGet: byId('track'),
	tracksGetMany: byIds('tracks', 50),
	tracksGetAudioFeatures: z.object({ id: id('track') }),
	tracksSearch: z.object({ ...search, type: z.literal('track').optional() }),

	showsGet: byId('podcast'),
	showsGetMany: byIds('podcasts', 50),
	showsGetEpisodes: z.object({ id: id('podcast'), ...page, market }),
	showsSearch: z.object(search),

	episodesGet: byId('episode'),
	episodesGetMany: byIds('episodes', 50),
	episodesSearch: z.object(search),

	audiobooksGet: byId('audiobook'),
	audiobooksGetMany: byIds('audiobooks', 50),
	audiobooksGetChapters: z.object({ id: id('audiobook'), ...page, market }),
	audiobooksSearch: z.object(search),

	chaptersGet: byId('chapter'),
	chaptersGetMany: byIds('chapters', 50),

	searchAll: z.object({
		...search,
		types: z
			.array(
				z.enum([
					'album',
					'artist',
					'playlist',
					'track',
					'show',
					'episode',
					'audiobook',
				]),
			)
			.min(1)
			.describe('Kinds to look in. Each gives its own list'),
		best_match: z
			.boolean()
			.optional()
			.describe('Also give the one best match over all kinds'),
		include_external: z.literal('audio').optional(),
	}),

	libraryGetLikedTracks: z.object({ ...page, market }),
	libraryGetSavedAlbums: z.object({ ...page, market }),
	libraryGetSavedShows: z.object(page),
	libraryGetSavedEpisodes: z.object({ ...page, market }),
	libraryGetSavedAudiobooks: z.object(page),
	libraryCheck: inLibrary,
	librarySave: inLibrary,
	libraryRemove: inLibrary,

	myDataGetProfile: z.object({}),
	myDataGetFollowedArtists: z.object({
		type: z.literal('artist').optional(),
		limit: limit(50),
		after: z
			.string()
			.optional()
			.describe('ID of the last artist of the page before'),
	}),
	myDataGetTopArtists: z.object({ time_range: TIME_RANGE, ...page }),
	myDataGetTopTracks: z.object({ time_range: TIME_RANGE, ...page }),

	playerAddToQueue: z.object({
		uri: z.string().describe('URI or link of a track or episode'),
		device_id,
	}),
	playerGetCurrentlyPlaying: z.object({ market, additional_types }),
	playerGetDevices: z.object({}),
	playerGetQueue: z.object({}),
	playerGetRecentlyPlayed: z.object({
		limit: limit(50),
		after: z
			.number()
			.optional()
			.describe('Unix time in milliseconds. Not together with `before`'),
		before: z
			.number()
			.optional()
			.describe('Unix time in milliseconds. Not together with `after`'),
	}),
	playerGetState: z.object({ market, additional_types }),
	playerPause: onDevice,
	playerResume: onDevice,
	playerSeek: z.object({
		position_ms: z.number().min(0).describe('Where to go, in milliseconds'),
		device_id,
	}),
	playerSetRepeat: z.object({
		state: z
			.enum(['track', 'context', 'off'])
			.describe('track: this song. context: the whole album or playlist'),
		device_id,
	}),
	playerSetShuffle: z.object({ state: z.boolean(), device_id }),
	playerSetVolume: z.object({
		volume_percent: z.number().min(0).max(100),
		device_id,
	}),
	playerSkipToNext: onDevice,
	playerSkipToPrevious: onDevice,
	playerStartPlayback: z.object({
		device_id,
		context_uri: z
			.string()
			.optional()
			.describe('URI or link of an album, artist or playlist to play'),
		uris: z
			.array(z.string())
			.optional()
			.describe('URIs or links of tracks to play, in place of context_uri'),
		offset: z
			.object({
				position: z.number().optional(),
				uri: z.string().optional(),
			})
			.optional()
			.describe('Where in the album or playlist to start, the first is 0'),
		position_ms: z.number().optional(),
	}),
	playerTransfer: z.object({
		device_id: z.string().describe('The device to move to, from getDevices'),
		play: z
			.boolean()
			.optional()
			.describe('true starts playing there. Otherwise it stays as it is'),
	}),

	playlistsAddItem: z.object({
		playlist_id,
		uris: uris(100, 'Tracks or episodes'),
		position: z
			.number()
			.optional()
			.describe('Where to put them, the top is 0. The end when left out'),
	}),
	playlistsCreate: z.object({
		name: z.string(),
		description: z.string().optional(),
		public: z
			.boolean()
			.optional()
			.describe('Whether it shows on the profile. Spotify takes true'),
		collaborative: z
			.boolean()
			.optional()
			.describe('Lets others change it. It is then not public'),
		user_id: z
			.string()
			.optional()
			.describe('Not used: a playlist is always made for the signed-in user'),
	}),
	playlistsGet: z.object({
		playlist_id,
		market,
		fields: z
			.string()
			.optional()
			.describe('Only these fields, like "name,owner(display_name)"'),
		additional_types,
	}),
	playlistsGetCoverImage: z.object({ playlist_id }),
	playlistsGetTracks: z.object({
		playlist_id,
		market,
		fields: z
			.string()
			.optional()
			.describe('Only these fields, like "total,items(item(name,uri))"'),
		limit: limit(100, 100),
		offset,
		additional_types,
	}),
	playlistsGetUserPlaylists: z.object({
		user_id: z
			.string()
			.optional()
			.describe(
				'Leave out for your own. Another person needs an app with Business access',
			),
		...page,
	}),
	playlistsRemoveItem: z.object({
		playlist_id,
		tracks: z
			.array(z.object({ uri: z.string() }))
			.min(1)
			.max(100)
			.describe('Every copy of these tracks or episodes goes. At most 100'),
		snapshot_id: z.string().optional(),
	}),
	playlistsReorderItems: z.object({
		playlist_id,
		range_start: z
			.number()
			.describe('Position of the first item to move, the top is 0'),
		insert_before: z.number().describe('Position to move it in front of'),
		range_length: z
			.number()
			.optional()
			.describe('How many items to move. One when left out'),
		snapshot_id: z.string().optional(),
	}),
	playlistsReplaceItems: z.object({
		playlist_id,
		uris: z
			.array(z.string())
			.max(100)
			.describe(
				'What the playlist holds from now on, as URIs or links. An empty list empties it. At most 100',
			),
	}),
	playlistsSearch: z.object({
		...search,
		type: z.literal('playlist').optional(),
	}),
	playlistsSetCoverImage: z.object({
		playlist_id,
		image_base64: z
			.string()
			.describe('A JPEG as base64 text, at most 256 KB of text'),
	}),
	playlistsUpdate: z.object({
		playlist_id,
		name: z.string().optional(),
		description: z.string().optional(),
		public: z.boolean().optional(),
		collaborative: z
			.boolean()
			.optional()
			.describe('Only a playlist that is not public can be collaborative'),
	}),
} as const;

export type SpotifyEndpointInputs = {
	[K in keyof typeof SpotifyEndpointInputSchemas]: z.infer<
		(typeof SpotifyEndpointInputSchemas)[K]
	>;
};

// ── Replies ─────────────────────────────────────────────────────────────────

const saved = <K extends string, T extends z.ZodType>(name: K, item: T) =>
	paging(
		z.object({
			added_at: z.string().optional(),
			[name]: item.optional(),
		} as { added_at: z.ZodOptional<z.ZodString> } & Record<
			K,
			z.ZodOptional<T>
		>),
	);

// A search can hold empty places where Spotify removed something.
const AlbumPage = paging(AlbumSchema.nullable());
const ArtistPage = paging(ArtistSchema.nullable());
const TrackPage = paging(TrackSchema.nullable());
const PlaylistPage = paging(PlaylistSchema.nullable());
const ShowPage = paging(ShowSchema.nullable());
const EpisodePage = paging(EpisodeSchema.nullable());
const AudiobookPage = paging(AudiobookSchema.nullable());

export const SpotifyEndpointOutputSchemas = {
	albumsGet: AlbumSchema.extend({ tracks: paging(TrackSchema).optional() }),
	albumsGetMany: z.object({ albums: z.array(AlbumSchema.nullable()) }),
	albumsGetNewReleases: z.object({ albums: paging(AlbumSchema) }),
	albumsGetTracks: paging(TrackSchema),
	albumsSearch: z.object({ albums: AlbumPage }),

	artistsGet: ArtistSchema,
	artistsGetMany: z.object({ artists: z.array(ArtistSchema.nullable()) }),
	artistsGetAlbums: paging(
		AlbumSchema.extend({ album_group: z.string().optional() }),
	),
	artistsGetRelatedArtists: z.object({
		artists: z.array(ArtistSchema).optional(),
	}),
	artistsGetTopTracks: z.object({ tracks: z.array(TrackSchema).optional() }),
	artistsSearch: z.object({ artists: ArtistPage }),

	tracksGet: TrackSchema.extend({ id: z.string() }),
	tracksGetMany: z.object({ tracks: z.array(TrackSchema.nullable()) }),
	tracksGetAudioFeatures: AudioFeaturesSchema,
	tracksSearch: z.object({ tracks: TrackPage }),

	showsGet: ShowSchema.extend({ episodes: EpisodePage.optional() }),
	showsGetMany: z.object({ shows: z.array(ShowSchema.nullable()) }),
	showsGetEpisodes: EpisodePage,
	showsSearch: z.object({ shows: ShowPage }),

	episodesGet: EpisodeSchema.extend({ show: ShowSchema.optional() }),
	episodesGetMany: z.object({ episodes: z.array(EpisodeSchema.nullable()) }),
	episodesSearch: z.object({ episodes: EpisodePage }),

	audiobooksGet: AudiobookSchema.extend({
		chapters: paging(ChapterSchema.nullable()).optional(),
	}),
	audiobooksGetMany: z.object({
		audiobooks: z.array(AudiobookSchema.nullable()),
	}),
	audiobooksGetChapters: paging(ChapterSchema.nullable()),
	audiobooksSearch: z.object({ audiobooks: AudiobookPage }),

	chaptersGet: ChapterSchema.extend({ audiobook: AudiobookSchema.optional() }),
	chaptersGetMany: z.object({ chapters: z.array(ChapterSchema.nullable()) }),

	searchAll: z.object({
		albums: AlbumPage.optional(),
		artists: ArtistPage.optional(),
		tracks: TrackPage.optional(),
		playlists: PlaylistPage.optional(),
		shows: ShowPage.optional(),
		episodes: EpisodePage.optional(),
		audiobooks: AudiobookPage.optional(),
		best_match: z
			.object({
				items: z
					.array(
						z.object({
							id: z.string().optional(),
							name: z.string().optional(),
							type: z.string().optional(),
							uri: z.string().optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),

	libraryGetLikedTracks: saved('track', TrackSchema),
	libraryGetSavedAlbums: saved('album', AlbumSchema),
	libraryGetSavedShows: saved('show', ShowSchema),
	libraryGetSavedEpisodes: saved('episode', EpisodeSchema),
	libraryGetSavedAudiobooks: AudiobookPage,
	libraryCheck: z.object({
		items: z.array(z.object({ uri: z.string(), saved: z.boolean() })),
	}),
	librarySave: Done,
	libraryRemove: Done,

	myDataGetProfile: ProfileSchema,
	myDataGetFollowedArtists: z.object({
		artists: z.object({
			href: z.string().optional(),
			limit: z.number().optional(),
			next: z.string().nullable().optional(),
			cursors: z
				.object({ after: z.string().nullable().optional() })
				.nullable()
				.optional(),
			total: z.number().optional(),
			items: z.array(ArtistSchema).optional(),
		}),
	}),
	myDataGetTopArtists: paging(ArtistSchema),
	myDataGetTopTracks: paging(TrackSchema),

	playerAddToQueue: Done,
	playerGetCurrentlyPlaying: CurrentlyPlayingSchema.nullable(),
	playerGetDevices: z.object({ devices: z.array(DeviceSchema) }),
	playerGetQueue: z.object({
		currently_playing: PlayableSchema.nullable().optional(),
		queue: z.array(PlayableSchema).optional(),
	}),
	playerGetRecentlyPlayed: z.object({
		items: z
			.array(
				z.object({
					track: TrackSchema.optional(),
					played_at: z.string().optional(),
					context: ContextSchema,
				}),
			)
			.optional(),
		next: z.string().nullable().optional(),
		cursors: z
			.object({ after: z.string().optional(), before: z.string().optional() })
			.nullable()
			.optional(),
		limit: z.number().optional(),
	}),
	playerGetState: CurrentlyPlayingSchema.extend({
		device: DeviceSchema.optional(),
		repeat_state: z.string().optional(),
		shuffle_state: z.boolean().optional(),
		smart_shuffle: z.boolean().optional(),
	}).nullable(),
	playerPause: Done,
	playerResume: Done,
	playerSeek: Done,
	playerSetRepeat: Done,
	playerSetShuffle: Done,
	playerSetVolume: Done,
	playerSkipToNext: Done,
	playerSkipToPrevious: Done,
	playerStartPlayback: Done,
	playerTransfer: Done,

	playlistsAddItem: Snapshot,
	playlistsCreate: PlaylistSchema,
	playlistsGet: PlaylistSchema,
	playlistsGetCoverImage: z.object({ images: Images }),
	playlistsGetTracks: paging(PlaylistTrackSchema),
	playlistsGetUserPlaylists: PlaylistPage,
	playlistsRemoveItem: Snapshot,
	playlistsReorderItems: Snapshot,
	playlistsReplaceItems: Snapshot,
	playlistsSearch: z.object({ playlists: PlaylistPage }),
	playlistsSetCoverImage: Done,
	playlistsUpdate: Done,
} as const;

export type SpotifyEndpointOutputs = {
	[K in keyof typeof SpotifyEndpointOutputSchemas]: z.infer<
		(typeof SpotifyEndpointOutputSchemas)[K]
	>;
};

export type Album = z.infer<typeof AlbumSchema>;
export type Artist = z.infer<typeof ArtistSchema>;
export type AudioFeatures = z.infer<typeof AudioFeaturesSchema>;
export type Audiobook = z.infer<typeof AudiobookSchema>;
export type Chapter = z.infer<typeof ChapterSchema>;
export type CurrentlyPlaying = z.infer<typeof CurrentlyPlayingSchema>;
export type Device = z.infer<typeof DeviceSchema>;
export type Episode = z.infer<typeof EpisodeSchema>;
export type Playlist = z.infer<typeof PlaylistSchema>;
export type PlaylistTrack = z.infer<typeof PlaylistTrackSchema>;
export type Show = z.infer<typeof ShowSchema>;
export type Track = z.infer<typeof TrackSchema>;

export type AlbumsGetManyResponse = SpotifyEndpointOutputs['albumsGetMany'];
export type AlbumsGetNewReleasesResponse =
	SpotifyEndpointOutputs['albumsGetNewReleases'];
export type AlbumsGetResponse = SpotifyEndpointOutputs['albumsGet'];
export type AlbumsGetTracksResponse = SpotifyEndpointOutputs['albumsGetTracks'];
export type AlbumsSearchResponse = SpotifyEndpointOutputs['albumsSearch'];
export type ArtistsGetAlbumsResponse =
	SpotifyEndpointOutputs['artistsGetAlbums'];
export type ArtistsGetManyResponse = SpotifyEndpointOutputs['artistsGetMany'];
export type ArtistsGetRelatedArtistsResponse =
	SpotifyEndpointOutputs['artistsGetRelatedArtists'];
export type ArtistsGetResponse = SpotifyEndpointOutputs['artistsGet'];
export type ArtistsGetTopTracksResponse =
	SpotifyEndpointOutputs['artistsGetTopTracks'];
export type ArtistsSearchResponse = SpotifyEndpointOutputs['artistsSearch'];
export type AudiobooksGetChaptersResponse =
	SpotifyEndpointOutputs['audiobooksGetChapters'];
export type AudiobooksGetManyResponse =
	SpotifyEndpointOutputs['audiobooksGetMany'];
export type AudiobooksGetResponse = SpotifyEndpointOutputs['audiobooksGet'];
export type AudiobooksSearchResponse =
	SpotifyEndpointOutputs['audiobooksSearch'];
export type ChaptersGetManyResponse = SpotifyEndpointOutputs['chaptersGetMany'];
export type ChaptersGetResponse = SpotifyEndpointOutputs['chaptersGet'];
export type EpisodesGetManyResponse = SpotifyEndpointOutputs['episodesGetMany'];
export type EpisodesGetResponse = SpotifyEndpointOutputs['episodesGet'];
export type EpisodesSearchResponse = SpotifyEndpointOutputs['episodesSearch'];
export type LibraryCheckResponse = SpotifyEndpointOutputs['libraryCheck'];
export type LibraryGetLikedTracksResponse =
	SpotifyEndpointOutputs['libraryGetLikedTracks'];
export type LibraryGetSavedAlbumsResponse =
	SpotifyEndpointOutputs['libraryGetSavedAlbums'];
export type LibraryGetSavedAudiobooksResponse =
	SpotifyEndpointOutputs['libraryGetSavedAudiobooks'];
export type LibraryGetSavedEpisodesResponse =
	SpotifyEndpointOutputs['libraryGetSavedEpisodes'];
export type LibraryGetSavedShowsResponse =
	SpotifyEndpointOutputs['libraryGetSavedShows'];
export type LibraryRemoveResponse = SpotifyEndpointOutputs['libraryRemove'];
export type LibrarySaveResponse = SpotifyEndpointOutputs['librarySave'];
export type MyDataGetFollowedArtistsResponse =
	SpotifyEndpointOutputs['myDataGetFollowedArtists'];
export type MyDataGetProfileResponse =
	SpotifyEndpointOutputs['myDataGetProfile'];
export type MyDataGetTopArtistsResponse =
	SpotifyEndpointOutputs['myDataGetTopArtists'];
export type MyDataGetTopTracksResponse =
	SpotifyEndpointOutputs['myDataGetTopTracks'];
export type PlayerAddToQueueResponse =
	SpotifyEndpointOutputs['playerAddToQueue'];
export type PlayerGetCurrentlyPlayingResponse =
	SpotifyEndpointOutputs['playerGetCurrentlyPlaying'];
export type PlayerGetDevicesResponse =
	SpotifyEndpointOutputs['playerGetDevices'];
export type PlayerGetQueueResponse = SpotifyEndpointOutputs['playerGetQueue'];
export type PlayerGetRecentlyPlayedResponse =
	SpotifyEndpointOutputs['playerGetRecentlyPlayed'];
export type PlayerGetStateResponse = SpotifyEndpointOutputs['playerGetState'];
export type PlayerPauseResponse = SpotifyEndpointOutputs['playerPause'];
export type PlayerResumeResponse = SpotifyEndpointOutputs['playerResume'];
export type PlayerSeekResponse = SpotifyEndpointOutputs['playerSeek'];
export type PlayerSetRepeatResponse = SpotifyEndpointOutputs['playerSetRepeat'];
export type PlayerSetShuffleResponse =
	SpotifyEndpointOutputs['playerSetShuffle'];
export type PlayerSetVolumeResponse = SpotifyEndpointOutputs['playerSetVolume'];
export type PlayerSkipToNextResponse =
	SpotifyEndpointOutputs['playerSkipToNext'];
export type PlayerSkipToPreviousResponse =
	SpotifyEndpointOutputs['playerSkipToPrevious'];
export type PlayerStartPlaybackResponse =
	SpotifyEndpointOutputs['playerStartPlayback'];
export type PlayerTransferResponse = SpotifyEndpointOutputs['playerTransfer'];
export type PlaylistsAddItemResponse =
	SpotifyEndpointOutputs['playlistsAddItem'];
export type PlaylistsCreateResponse = SpotifyEndpointOutputs['playlistsCreate'];
export type PlaylistsGetCoverImageResponse =
	SpotifyEndpointOutputs['playlistsGetCoverImage'];
export type PlaylistsGetResponse = SpotifyEndpointOutputs['playlistsGet'];
export type PlaylistsGetTracksResponse =
	SpotifyEndpointOutputs['playlistsGetTracks'];
export type PlaylistsGetUserPlaylistsResponse =
	SpotifyEndpointOutputs['playlistsGetUserPlaylists'];
export type PlaylistsRemoveItemResponse =
	SpotifyEndpointOutputs['playlistsRemoveItem'];
export type PlaylistsReorderItemsResponse =
	SpotifyEndpointOutputs['playlistsReorderItems'];
export type PlaylistsReplaceItemsResponse =
	SpotifyEndpointOutputs['playlistsReplaceItems'];
export type PlaylistsSearchResponse = SpotifyEndpointOutputs['playlistsSearch'];
export type PlaylistsSetCoverImageResponse =
	SpotifyEndpointOutputs['playlistsSetCoverImage'];
export type PlaylistsUpdateResponse = SpotifyEndpointOutputs['playlistsUpdate'];
export type SearchAllResponse = SpotifyEndpointOutputs['searchAll'];
export type ShowsGetEpisodesResponse =
	SpotifyEndpointOutputs['showsGetEpisodes'];
export type ShowsGetManyResponse = SpotifyEndpointOutputs['showsGetMany'];
export type ShowsGetResponse = SpotifyEndpointOutputs['showsGet'];
export type ShowsSearchResponse = SpotifyEndpointOutputs['showsSearch'];
export type TracksGetAudioFeaturesResponse =
	SpotifyEndpointOutputs['tracksGetAudioFeatures'];
export type TracksGetManyResponse = SpotifyEndpointOutputs['tracksGetMany'];
export type TracksGetResponse = SpotifyEndpointOutputs['tracksGet'];
export type TracksSearchResponse = SpotifyEndpointOutputs['tracksSearch'];
