import type {
	AuthTypes,
	BindEndpoints,
	BindWebhooks,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { attachManagedRefreshAuth, getManagedAccessToken } from 'corsair/hub';
import {
	Albums,
	Artists,
	Audiobooks,
	Library,
	MyData,
	Player,
	Playlists,
	Podcasts,
	Search,
	Tracks,
} from './endpoints';
import { guarded } from './endpoints/call';
import type {
	SpotifyEndpointInputs,
	SpotifyEndpointOutputs,
} from './endpoints/types';
import {
	SpotifyEndpointInputSchemas,
	SpotifyEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SpotifySchema } from './schema';
import { matchSpotifyTenantWebhook } from './webhooks/tenant-matcher';

/**
 * Plugin options type - configure authentication and behavior
 *
 * AUTH CONFIGURATION:
 * - authType: The authentication method to use. Options:
 *   - 'api_key': For API key authentication (most common)
 *   - 'oauth_2': For OAuth 2.0 authentication
 *   - 'bot_token': For bot token authentication
 *   Update PickAuth<'api_key'> to include all auth types your plugin supports.
 *   Example: PickAuth<'api_key' | 'oauth_2'> for plugins that support both.
 *
 * - key: Optional API key to use directly (bypasses key manager)
 * - webhookSecret: Optional webhook secret for signature verification
 */
export type SpotifyPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'api_key' | 'managed'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalSpotifyPlugin['hooks'];
	webhookHooks?: InternalSpotifyPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	/**
	 * Permission configuration for the Spotify plugin.
	 * Controls what the AI agent is allowed to do.
	 * Overrides use dot-notation paths from the Spotify endpoint tree — invalid paths are type errors.
	 */
	permissions?: PluginPermissionsConfig<typeof spotifyEndpointsNested>;
};

export type SpotifyContext = CorsairPluginContext<
	typeof SpotifySchema,
	SpotifyPluginOptions
>;

export type SpotifyKeyBuilderContext = KeyBuilderContext<SpotifyPluginOptions>;

export type SpotifyBoundEndpoints = BindEndpoints<
	typeof spotifyEndpointsNested
>;

type SpotifyEndpoint<K extends keyof SpotifyEndpointOutputs> = CorsairEndpoint<
	SpotifyContext,
	SpotifyEndpointInputs[K],
	SpotifyEndpointOutputs[K]
>;

export type SpotifyEndpoints = {
	[K in keyof SpotifyEndpointOutputs]: SpotifyEndpoint<K>;
};

/**
 * Spotify does not offer a public webhook API, so there are no triggers to
 * register. See https://github.com/spotify/web-api/issues/538
 */
export type SpotifyWebhooks = Record<string, never>;

export type SpotifyBoundWebhooks = BindWebhooks<SpotifyWebhooks>;

const spotifyEndpointsNested = guarded({
	albums: {
		get: Albums.get,
		getMany: Albums.getMany,
		getNewReleases: Albums.getNewReleases,
		getTracks: Albums.getTracks,
		search: Albums.search,
	},
	artists: {
		get: Artists.get,
		getAlbums: Artists.getAlbums,
		getMany: Artists.getMany,
		getRelatedArtists: Artists.getRelatedArtists,
		getTopTracks: Artists.getTopTracks,
		search: Artists.search,
	},
	audiobooks: {
		get: Audiobooks.getAudiobook,
		getChapters: Audiobooks.getAudiobookChapters,
		getMany: Audiobooks.getAudiobooks,
		search: Audiobooks.searchAudiobooks,
	},
	chapters: {
		get: Audiobooks.getChapter,
		getMany: Audiobooks.getChapters,
	},
	episodes: {
		get: Podcasts.getEpisode,
		getMany: Podcasts.getEpisodes,
		search: Podcasts.searchEpisodes,
	},
	library: {
		check: Library.check,
		getLikedTracks: Library.getLikedTracks,
		getSavedAlbums: Library.getSavedAlbums,
		getSavedAudiobooks: Library.getSavedAudiobooks,
		getSavedEpisodes: Library.getSavedEpisodes,
		getSavedShows: Library.getSavedShows,
		remove: Library.remove,
		save: Library.save,
	},
	myData: {
		getFollowedArtists: MyData.getFollowedArtists,
		getProfile: MyData.getProfile,
		getTopArtists: MyData.getTopArtists,
		getTopTracks: MyData.getTopTracks,
	},
	player: {
		addToQueue: Player.addToQueue,
		getCurrentlyPlaying: Player.getCurrentlyPlaying,
		getDevices: Player.getDevices,
		getQueue: Player.getQueue,
		getRecentlyPlayed: Player.getRecentlyPlayed,
		getState: Player.getState,
		pause: Player.pause,
		resume: Player.resume,
		seek: Player.seek,
		setRepeat: Player.setRepeat,
		setShuffle: Player.setShuffle,
		setVolume: Player.setVolume,
		skipToNext: Player.skipToNext,
		skipToPrevious: Player.skipToPrevious,
		startPlayback: Player.startPlayback,
		transfer: Player.transfer,
	},
	playlists: {
		addItem: Playlists.addItem,
		create: Playlists.create,
		get: Playlists.get,
		getCoverImage: Playlists.getCoverImage,
		getTracks: Playlists.getTracks,
		getUserPlaylists: Playlists.getUserPlaylists,
		removeItem: Playlists.removeItem,
		reorderItems: Playlists.reorderItems,
		replaceItems: Playlists.replaceItems,
		search: Playlists.search,
		setCoverImage: Playlists.setCoverImage,
		update: Playlists.update,
	},
	search: {
		all: Search.all,
	},
	shows: {
		get: Podcasts.getShow,
		getEpisodes: Podcasts.getShowEpisodes,
		getMany: Podcasts.getShows,
		search: Podcasts.searchShows,
	},
	tracks: {
		get: Tracks.get,
		getAudioFeatures: Tracks.getAudioFeatures,
		getMany: Tracks.getMany,
		search: Tracks.search,
	},
} as const);

export const spotifyEndpointSchemas = {
	'albums.get': {
		input: SpotifyEndpointInputSchemas.albumsGet,
		output: SpotifyEndpointOutputSchemas.albumsGet,
	},
	'albums.getMany': {
		input: SpotifyEndpointInputSchemas.albumsGetMany,
		output: SpotifyEndpointOutputSchemas.albumsGetMany,
	},
	'albums.getNewReleases': {
		input: SpotifyEndpointInputSchemas.albumsGetNewReleases,
		output: SpotifyEndpointOutputSchemas.albumsGetNewReleases,
	},
	'albums.getTracks': {
		input: SpotifyEndpointInputSchemas.albumsGetTracks,
		output: SpotifyEndpointOutputSchemas.albumsGetTracks,
	},
	'albums.search': {
		input: SpotifyEndpointInputSchemas.albumsSearch,
		output: SpotifyEndpointOutputSchemas.albumsSearch,
	},
	'artists.get': {
		input: SpotifyEndpointInputSchemas.artistsGet,
		output: SpotifyEndpointOutputSchemas.artistsGet,
	},
	'artists.getAlbums': {
		input: SpotifyEndpointInputSchemas.artistsGetAlbums,
		output: SpotifyEndpointOutputSchemas.artistsGetAlbums,
	},
	'artists.getMany': {
		input: SpotifyEndpointInputSchemas.artistsGetMany,
		output: SpotifyEndpointOutputSchemas.artistsGetMany,
	},
	'artists.getRelatedArtists': {
		input: SpotifyEndpointInputSchemas.artistsGetRelatedArtists,
		output: SpotifyEndpointOutputSchemas.artistsGetRelatedArtists,
	},
	'artists.getTopTracks': {
		input: SpotifyEndpointInputSchemas.artistsGetTopTracks,
		output: SpotifyEndpointOutputSchemas.artistsGetTopTracks,
	},
	'artists.search': {
		input: SpotifyEndpointInputSchemas.artistsSearch,
		output: SpotifyEndpointOutputSchemas.artistsSearch,
	},
	'audiobooks.get': {
		input: SpotifyEndpointInputSchemas.audiobooksGet,
		output: SpotifyEndpointOutputSchemas.audiobooksGet,
	},
	'audiobooks.getChapters': {
		input: SpotifyEndpointInputSchemas.audiobooksGetChapters,
		output: SpotifyEndpointOutputSchemas.audiobooksGetChapters,
	},
	'audiobooks.getMany': {
		input: SpotifyEndpointInputSchemas.audiobooksGetMany,
		output: SpotifyEndpointOutputSchemas.audiobooksGetMany,
	},
	'audiobooks.search': {
		input: SpotifyEndpointInputSchemas.audiobooksSearch,
		output: SpotifyEndpointOutputSchemas.audiobooksSearch,
	},
	'chapters.get': {
		input: SpotifyEndpointInputSchemas.chaptersGet,
		output: SpotifyEndpointOutputSchemas.chaptersGet,
	},
	'chapters.getMany': {
		input: SpotifyEndpointInputSchemas.chaptersGetMany,
		output: SpotifyEndpointOutputSchemas.chaptersGetMany,
	},
	'episodes.get': {
		input: SpotifyEndpointInputSchemas.episodesGet,
		output: SpotifyEndpointOutputSchemas.episodesGet,
	},
	'episodes.getMany': {
		input: SpotifyEndpointInputSchemas.episodesGetMany,
		output: SpotifyEndpointOutputSchemas.episodesGetMany,
	},
	'episodes.search': {
		input: SpotifyEndpointInputSchemas.episodesSearch,
		output: SpotifyEndpointOutputSchemas.episodesSearch,
	},
	'library.check': {
		input: SpotifyEndpointInputSchemas.libraryCheck,
		output: SpotifyEndpointOutputSchemas.libraryCheck,
	},
	'library.getLikedTracks': {
		input: SpotifyEndpointInputSchemas.libraryGetLikedTracks,
		output: SpotifyEndpointOutputSchemas.libraryGetLikedTracks,
	},
	'library.getSavedAlbums': {
		input: SpotifyEndpointInputSchemas.libraryGetSavedAlbums,
		output: SpotifyEndpointOutputSchemas.libraryGetSavedAlbums,
	},
	'library.getSavedAudiobooks': {
		input: SpotifyEndpointInputSchemas.libraryGetSavedAudiobooks,
		output: SpotifyEndpointOutputSchemas.libraryGetSavedAudiobooks,
	},
	'library.getSavedEpisodes': {
		input: SpotifyEndpointInputSchemas.libraryGetSavedEpisodes,
		output: SpotifyEndpointOutputSchemas.libraryGetSavedEpisodes,
	},
	'library.getSavedShows': {
		input: SpotifyEndpointInputSchemas.libraryGetSavedShows,
		output: SpotifyEndpointOutputSchemas.libraryGetSavedShows,
	},
	'library.remove': {
		input: SpotifyEndpointInputSchemas.libraryRemove,
		output: SpotifyEndpointOutputSchemas.libraryRemove,
	},
	'library.save': {
		input: SpotifyEndpointInputSchemas.librarySave,
		output: SpotifyEndpointOutputSchemas.librarySave,
	},
	'myData.getFollowedArtists': {
		input: SpotifyEndpointInputSchemas.myDataGetFollowedArtists,
		output: SpotifyEndpointOutputSchemas.myDataGetFollowedArtists,
	},
	'myData.getProfile': {
		input: SpotifyEndpointInputSchemas.myDataGetProfile,
		output: SpotifyEndpointOutputSchemas.myDataGetProfile,
	},
	'myData.getTopArtists': {
		input: SpotifyEndpointInputSchemas.myDataGetTopArtists,
		output: SpotifyEndpointOutputSchemas.myDataGetTopArtists,
	},
	'myData.getTopTracks': {
		input: SpotifyEndpointInputSchemas.myDataGetTopTracks,
		output: SpotifyEndpointOutputSchemas.myDataGetTopTracks,
	},
	'player.addToQueue': {
		input: SpotifyEndpointInputSchemas.playerAddToQueue,
		output: SpotifyEndpointOutputSchemas.playerAddToQueue,
	},
	'player.getCurrentlyPlaying': {
		input: SpotifyEndpointInputSchemas.playerGetCurrentlyPlaying,
		output: SpotifyEndpointOutputSchemas.playerGetCurrentlyPlaying,
	},
	'player.getDevices': {
		input: SpotifyEndpointInputSchemas.playerGetDevices,
		output: SpotifyEndpointOutputSchemas.playerGetDevices,
	},
	'player.getQueue': {
		input: SpotifyEndpointInputSchemas.playerGetQueue,
		output: SpotifyEndpointOutputSchemas.playerGetQueue,
	},
	'player.getRecentlyPlayed': {
		input: SpotifyEndpointInputSchemas.playerGetRecentlyPlayed,
		output: SpotifyEndpointOutputSchemas.playerGetRecentlyPlayed,
	},
	'player.getState': {
		input: SpotifyEndpointInputSchemas.playerGetState,
		output: SpotifyEndpointOutputSchemas.playerGetState,
	},
	'player.pause': {
		input: SpotifyEndpointInputSchemas.playerPause,
		output: SpotifyEndpointOutputSchemas.playerPause,
	},
	'player.resume': {
		input: SpotifyEndpointInputSchemas.playerResume,
		output: SpotifyEndpointOutputSchemas.playerResume,
	},
	'player.seek': {
		input: SpotifyEndpointInputSchemas.playerSeek,
		output: SpotifyEndpointOutputSchemas.playerSeek,
	},
	'player.setRepeat': {
		input: SpotifyEndpointInputSchemas.playerSetRepeat,
		output: SpotifyEndpointOutputSchemas.playerSetRepeat,
	},
	'player.setShuffle': {
		input: SpotifyEndpointInputSchemas.playerSetShuffle,
		output: SpotifyEndpointOutputSchemas.playerSetShuffle,
	},
	'player.setVolume': {
		input: SpotifyEndpointInputSchemas.playerSetVolume,
		output: SpotifyEndpointOutputSchemas.playerSetVolume,
	},
	'player.skipToNext': {
		input: SpotifyEndpointInputSchemas.playerSkipToNext,
		output: SpotifyEndpointOutputSchemas.playerSkipToNext,
	},
	'player.skipToPrevious': {
		input: SpotifyEndpointInputSchemas.playerSkipToPrevious,
		output: SpotifyEndpointOutputSchemas.playerSkipToPrevious,
	},
	'player.startPlayback': {
		input: SpotifyEndpointInputSchemas.playerStartPlayback,
		output: SpotifyEndpointOutputSchemas.playerStartPlayback,
	},
	'player.transfer': {
		input: SpotifyEndpointInputSchemas.playerTransfer,
		output: SpotifyEndpointOutputSchemas.playerTransfer,
	},
	'playlists.addItem': {
		input: SpotifyEndpointInputSchemas.playlistsAddItem,
		output: SpotifyEndpointOutputSchemas.playlistsAddItem,
	},
	'playlists.create': {
		input: SpotifyEndpointInputSchemas.playlistsCreate,
		output: SpotifyEndpointOutputSchemas.playlistsCreate,
	},
	'playlists.get': {
		input: SpotifyEndpointInputSchemas.playlistsGet,
		output: SpotifyEndpointOutputSchemas.playlistsGet,
	},
	'playlists.getCoverImage': {
		input: SpotifyEndpointInputSchemas.playlistsGetCoverImage,
		output: SpotifyEndpointOutputSchemas.playlistsGetCoverImage,
	},
	'playlists.getTracks': {
		input: SpotifyEndpointInputSchemas.playlistsGetTracks,
		output: SpotifyEndpointOutputSchemas.playlistsGetTracks,
	},
	'playlists.getUserPlaylists': {
		input: SpotifyEndpointInputSchemas.playlistsGetUserPlaylists,
		output: SpotifyEndpointOutputSchemas.playlistsGetUserPlaylists,
	},
	'playlists.removeItem': {
		input: SpotifyEndpointInputSchemas.playlistsRemoveItem,
		output: SpotifyEndpointOutputSchemas.playlistsRemoveItem,
	},
	'playlists.reorderItems': {
		input: SpotifyEndpointInputSchemas.playlistsReorderItems,
		output: SpotifyEndpointOutputSchemas.playlistsReorderItems,
	},
	'playlists.replaceItems': {
		input: SpotifyEndpointInputSchemas.playlistsReplaceItems,
		output: SpotifyEndpointOutputSchemas.playlistsReplaceItems,
	},
	'playlists.search': {
		input: SpotifyEndpointInputSchemas.playlistsSearch,
		output: SpotifyEndpointOutputSchemas.playlistsSearch,
	},
	'playlists.setCoverImage': {
		input: SpotifyEndpointInputSchemas.playlistsSetCoverImage,
		output: SpotifyEndpointOutputSchemas.playlistsSetCoverImage,
	},
	'playlists.update': {
		input: SpotifyEndpointInputSchemas.playlistsUpdate,
		output: SpotifyEndpointOutputSchemas.playlistsUpdate,
	},
	'search.all': {
		input: SpotifyEndpointInputSchemas.searchAll,
		output: SpotifyEndpointOutputSchemas.searchAll,
	},
	'shows.get': {
		input: SpotifyEndpointInputSchemas.showsGet,
		output: SpotifyEndpointOutputSchemas.showsGet,
	},
	'shows.getEpisodes': {
		input: SpotifyEndpointInputSchemas.showsGetEpisodes,
		output: SpotifyEndpointOutputSchemas.showsGetEpisodes,
	},
	'shows.getMany': {
		input: SpotifyEndpointInputSchemas.showsGetMany,
		output: SpotifyEndpointOutputSchemas.showsGetMany,
	},
	'shows.search': {
		input: SpotifyEndpointInputSchemas.showsSearch,
		output: SpotifyEndpointOutputSchemas.showsSearch,
	},
	'tracks.get': {
		input: SpotifyEndpointInputSchemas.tracksGet,
		output: SpotifyEndpointOutputSchemas.tracksGet,
	},
	'tracks.getAudioFeatures': {
		input: SpotifyEndpointInputSchemas.tracksGetAudioFeatures,
		output: SpotifyEndpointOutputSchemas.tracksGetAudioFeatures,
	},
	'tracks.getMany': {
		input: SpotifyEndpointInputSchemas.tracksGetMany,
		output: SpotifyEndpointOutputSchemas.tracksGetMany,
	},
	'tracks.search': {
		input: SpotifyEndpointInputSchemas.tracksSearch,
		output: SpotifyEndpointOutputSchemas.tracksSearch,
	},
} as const;

const spotifyWebhooksNested = {} as const;

const spotifyWebhookSchemas =
	{} as const satisfies RequiredPluginWebhookSchemas<
		typeof spotifyWebhooksNested
	>;

const defaultAuthType: AuthTypes = 'oauth_2';

/**
 * Risk-level metadata for each Spotify endpoint.
 * Used by the MCP server permission system to decide allow / deny / require_approval.
 */
const spotifyEndpointMeta = {
	'albums.get': { riskLevel: 'read', description: 'Get an album' },
	'albums.getMany': {
		riskLevel: 'read',
		description: 'Get up to 20 albums at once',
	},
	'albums.getNewReleases': {
		riskLevel: 'read',
		description:
			'Get new album releases. Only for a Spotify app with Business access.',
	},
	'albums.getTracks': {
		riskLevel: 'read',
		description: 'Get the tracks of an album',
	},
	'albums.search': { riskLevel: 'read', description: 'Search for albums' },
	'artists.get': { riskLevel: 'read', description: 'Get an artist' },
	'artists.getAlbums': {
		riskLevel: 'read',
		description: 'Get the albums of an artist',
	},
	'artists.getMany': {
		riskLevel: 'read',
		description: 'Get up to 50 artists at once',
	},
	'artists.getRelatedArtists': {
		riskLevel: 'read',
		description:
			'Get artists like this one. Only for a Spotify app with Business access.',
	},
	'artists.getTopTracks': {
		riskLevel: 'read',
		description:
			"Get an artist's most popular tracks. Only for a Spotify app with Business access.",
	},
	'artists.search': { riskLevel: 'read', description: 'Search for artists' },
	'audiobooks.get': { riskLevel: 'read', description: 'Get an audiobook' },
	'audiobooks.getChapters': {
		riskLevel: 'read',
		description: 'Get the chapters of an audiobook',
	},
	'audiobooks.getMany': {
		riskLevel: 'read',
		description: 'Get up to 50 audiobooks at once',
	},
	'audiobooks.search': {
		riskLevel: 'read',
		description: 'Search for audiobooks',
	},
	'chapters.get': {
		riskLevel: 'read',
		description: 'Get a chapter of an audiobook',
	},
	'chapters.getMany': {
		riskLevel: 'read',
		description: 'Get up to 50 chapters at once',
	},
	'episodes.get': { riskLevel: 'read', description: 'Get a podcast episode' },
	'episodes.getMany': {
		riskLevel: 'read',
		description: 'Get up to 50 podcast episodes at once',
	},
	'episodes.search': {
		riskLevel: 'read',
		description: 'Search for podcast episodes',
	},
	'library.check': {
		riskLevel: 'read',
		description: 'Check which items you saved or follow',
	},
	'library.getLikedTracks': {
		riskLevel: 'read',
		description: 'Get your liked songs',
	},
	'library.getSavedAlbums': {
		riskLevel: 'read',
		description: 'Get your saved albums',
	},
	'library.getSavedAudiobooks': {
		riskLevel: 'read',
		description: 'Get your saved audiobooks',
	},
	'library.getSavedEpisodes': {
		riskLevel: 'read',
		description: 'Get your saved podcast episodes',
	},
	'library.getSavedShows': {
		riskLevel: 'read',
		description: 'Get the podcasts you follow',
	},
	'library.remove': {
		riskLevel: 'destructive',
		description:
			'Unlike or unfollow up to 40 items. A playlist of your own is removed from your library',
	},
	'library.save': {
		riskLevel: 'write',
		description:
			'Like or follow up to 40 tracks, albums, podcasts, episodes, audiobooks, artists or playlists',
	},
	'myData.getFollowedArtists': {
		riskLevel: 'read',
		description: 'Get the artists you follow',
	},
	'myData.getProfile': {
		riskLevel: 'read',
		description: 'Get the name and ID of the signed-in account',
	},
	'myData.getTopArtists': {
		riskLevel: 'read',
		description: 'Get the artists you play most',
	},
	'myData.getTopTracks': {
		riskLevel: 'read',
		description: 'Get the songs you play most',
	},
	'player.addToQueue': {
		riskLevel: 'write',
		description: 'Add a track or episode to the queue',
	},
	'player.getCurrentlyPlaying': {
		riskLevel: 'read',
		description: 'Get what is playing now, or null',
	},
	'player.getDevices': {
		riskLevel: 'read',
		description: 'Get the devices you can play on',
	},
	'player.getQueue': { riskLevel: 'read', description: 'Get what plays next' },
	'player.getRecentlyPlayed': {
		riskLevel: 'read',
		description: 'Get recently played tracks',
	},
	'player.getState': {
		riskLevel: 'read',
		description:
			'Get the device, volume, shuffle, repeat and what is playing, or null',
	},
	'player.pause': { riskLevel: 'write', description: 'Pause playback' },
	'player.resume': { riskLevel: 'write', description: 'Resume playback' },
	'player.seek': {
		riskLevel: 'write',
		description: 'Go to a position in what is playing',
	},
	'player.setRepeat': {
		riskLevel: 'write',
		description: 'Repeat the song, the album or playlist, or nothing',
	},
	'player.setShuffle': {
		riskLevel: 'write',
		description: 'Turn shuffle on or off',
	},
	'player.setVolume': {
		riskLevel: 'write',
		description: 'Set the volume, 0 to 100',
	},
	'player.skipToNext': {
		riskLevel: 'write',
		description: 'Skip to the next track',
	},
	'player.skipToPrevious': {
		riskLevel: 'write',
		description: 'Go back to the previous track',
	},
	'player.startPlayback': {
		riskLevel: 'write',
		description: 'Play an album, artist, playlist or list of tracks',
	},
	'player.transfer': {
		riskLevel: 'write',
		description: 'Move playback to another device',
	},
	'playlists.addItem': {
		riskLevel: 'write',
		description: 'Add up to 100 tracks or episodes to a playlist',
	},
	'playlists.create': { riskLevel: 'write', description: 'Create a playlist' },
	'playlists.get': { riskLevel: 'read', description: 'Get a playlist' },
	'playlists.getCoverImage': {
		riskLevel: 'read',
		description: 'Get the cover image of a playlist',
	},
	'playlists.getTracks': {
		riskLevel: 'read',
		description: 'Get the tracks and episodes in a playlist',
	},
	'playlists.getUserPlaylists': {
		riskLevel: 'read',
		description: 'Get your playlists',
	},
	'playlists.removeItem': {
		riskLevel: 'write',
		description: 'Remove tracks or episodes from a playlist',
	},
	'playlists.reorderItems': {
		riskLevel: 'write',
		description: 'Move items to another place in a playlist',
	},
	'playlists.replaceItems': {
		riskLevel: 'destructive',
		description: 'Replace everything in a playlist',
	},
	'playlists.search': {
		riskLevel: 'read',
		description: 'Search for playlists',
	},
	'playlists.setCoverImage': {
		riskLevel: 'write',
		description:
			'Set the cover image of a playlist. Spotify can answer 502 just after its songs changed: send it again',
	},
	'playlists.update': {
		riskLevel: 'write',
		description: 'Change the name, description or visibility of a playlist',
	},
	'search.all': {
		riskLevel: 'read',
		description:
			'Search songs, albums, artists, playlists, podcasts, episodes and audiobooks at once',
	},
	'shows.get': { riskLevel: 'read', description: 'Get a podcast' },
	'shows.getEpisodes': {
		riskLevel: 'read',
		description: 'Get the episodes of a podcast',
	},
	'shows.getMany': {
		riskLevel: 'read',
		description: 'Get up to 50 podcasts at once',
	},
	'shows.search': { riskLevel: 'read', description: 'Search for podcasts' },
	'tracks.get': { riskLevel: 'read', description: 'Get a track' },
	'tracks.getAudioFeatures': {
		riskLevel: 'read',
		description:
			'Get the tempo, key and mood of a track. Only for a Spotify app with Business access.',
	},
	'tracks.getMany': {
		riskLevel: 'read',
		description: 'Get up to 50 tracks at once',
	},
	'tracks.search': { riskLevel: 'read', description: 'Search for tracks' },
} satisfies RequiredPluginEndpointMeta<typeof spotifyEndpointsNested>;

export type BaseSpotifyPlugin<T extends SpotifyPluginOptions> = CorsairPlugin<
	'spotify',
	typeof SpotifySchema,
	typeof spotifyEndpointsNested,
	typeof spotifyWebhooksNested,
	T,
	typeof defaultAuthType
>;

/**
 * We have to type the internal plugin separately from the external plugin
 * Because the internal plugin has to provide options for all possible auth methods
 * The external plugin has to provide options for the auth method the user has selected
 */
export type InternalSpotifyPlugin = BaseSpotifyPlugin<SpotifyPluginOptions>;

export type ExternalSpotifyPlugin<T extends SpotifyPluginOptions> =
	BaseSpotifyPlugin<T>;

export function spotify<const T extends SpotifyPluginOptions>(
	incomingOptions: SpotifyPluginOptions & T = {} as SpotifyPluginOptions & T,
): ExternalSpotifyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'spotify',
		schema: SpotifySchema,
		options: options,
		oauthConfig: {
			providerName: 'Spotify',
			authUrl: 'https://accounts.spotify.com/authorize',
			tokenUrl: 'https://accounts.spotify.com/api/token',
			scopes: [
				'user-read-private',
				'user-read-email',
				'user-read-playback-state',
				'user-modify-playback-state',
				'user-read-currently-playing',
				'user-read-recently-played',
				'user-top-read',
				'user-library-read',
				'user-library-modify',
				'user-follow-read',
				'user-follow-modify',
				'playlist-read-private',
				'playlist-read-collaborative',
				'playlist-modify-public',
				'playlist-modify-private',
				'ugc-image-upload',
			],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
			authParams: { show_dialog: 'true' },
		},
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: spotifyEndpointsNested,
		webhooks: spotifyWebhooksNested,
		endpointMeta: spotifyEndpointMeta,
		endpointSchemas: spotifyEndpointSchemas,
		webhookSchemas: spotifyWebhookSchemas,
		// Spotify has no public webhook API, so never claim incoming webhook traffic.
		pluginWebhookMatcher: () => false,
		pluginTenantWebhookMatcher: matchSpotifyTenantWebhook,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		/**
		 * Key builder function - retrieves the appropriate key/secret for API calls or webhook verification
		 *
		 * AUTH CONFIGURATION:
		 * This function determines which key to use based on:
		 * - source: 'endpoint' (for API calls) or 'webhook' (for webhook verification)
		 * - ctx.authType: The authentication type being used
		 *
		 * Priority order:
		 * 1. Direct options (options.key, options.webhookSecret)
		 * 2. Key manager (ctx.keys.get_api_key(), ctx.keys.get_access_token(), etc.)
		 *
		 * For OAuth 2.0, you'll need to add:
		 * } else if (ctx.authType === 'oauth_2') {
		 *   const res = await ctx.keys.get_access_token();
		 *   if (!res) return '';
		 *   return res;
		 * }
		 *
		 * For bot_token, you'll need to add:
		 * } else if (ctx.authType === 'bot_token') {
		 *   const res = await ctx.keys.get_bot_token();
		 *   if (!res) return '';
		 *   return res;
		 * }
		 */
		keyBuilder: async (ctx: SpotifyKeyBuilderContext, source) => {
			const authType = ctx.authType;

			if (source === 'webhook' && options.webhookSecret) {
				return options.webhookSecret;
			}

			if (source === 'webhook') {
				const res = await ctx.keys.get_webhook_signature();

				if (!res) {
					throw new Error(
						'[auth-missing:spotify:webhook_signature]: Spotify webhook signature is missing',
					);
				}

				return res;
			}

			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (!res) {
					throw new AuthMissingError('spotify', 'api_key');
				}
				return res;
			}

			if (source === 'endpoint' && ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'spotify',
					tokenUrl: 'https://accounts.spotify.com/api/token',
					tokenAuthMethod: 'basic',
				});
			}

			if (ctx.authType === 'managed') {
				if (!ctx.hub) {
					throw new Error(
						'[auth-missing:spotify:managed]: Hub config is required for managed auth. Pass hub: { ... } to createCorsair().',
					);
				}

				const managedContext = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'spotify',
					tenantId: ctx.tenantId,
				};

				const result = await getManagedAccessToken(managedContext);
				await attachManagedRefreshAuth(ctx, managedContext);
				return result.accessToken;
			}

			throw new AuthMissingError('spotify', 'oauth_2');
		},
	} satisfies InternalSpotifyPlugin;
}

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type { SpotifyWebhookOutputs } from './webhooks/types';

// ─────────────────────────────────────────────────────────────────────────────
// Endpoint Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	Album,
	AlbumsGetManyResponse,
	AlbumsGetNewReleasesResponse,
	AlbumsGetResponse,
	AlbumsGetTracksResponse,
	AlbumsSearchResponse,
	Artist,
	ArtistsGetAlbumsResponse,
	ArtistsGetManyResponse,
	ArtistsGetRelatedArtistsResponse,
	ArtistsGetResponse,
	ArtistsGetTopTracksResponse,
	ArtistsSearchResponse,
	Audiobook,
	AudiobooksGetChaptersResponse,
	AudiobooksGetManyResponse,
	AudiobooksGetResponse,
	AudiobooksSearchResponse,
	AudioFeatures,
	Chapter,
	ChaptersGetManyResponse,
	ChaptersGetResponse,
	CurrentlyPlaying,
	Device,
	Episode,
	EpisodesGetManyResponse,
	EpisodesGetResponse,
	EpisodesSearchResponse,
	LibraryCheckResponse,
	LibraryGetLikedTracksResponse,
	LibraryGetSavedAlbumsResponse,
	LibraryGetSavedAudiobooksResponse,
	LibraryGetSavedEpisodesResponse,
	LibraryGetSavedShowsResponse,
	LibraryRemoveResponse,
	LibrarySaveResponse,
	MyDataGetFollowedArtistsResponse,
	MyDataGetProfileResponse,
	MyDataGetTopArtistsResponse,
	MyDataGetTopTracksResponse,
	PlayerAddToQueueResponse,
	PlayerGetCurrentlyPlayingResponse,
	PlayerGetDevicesResponse,
	PlayerGetQueueResponse,
	PlayerGetRecentlyPlayedResponse,
	PlayerGetStateResponse,
	PlayerPauseResponse,
	PlayerResumeResponse,
	PlayerSeekResponse,
	PlayerSetRepeatResponse,
	PlayerSetShuffleResponse,
	PlayerSetVolumeResponse,
	PlayerSkipToNextResponse,
	PlayerSkipToPreviousResponse,
	PlayerStartPlaybackResponse,
	PlayerTransferResponse,
	Playlist,
	PlaylistsAddItemResponse,
	PlaylistsCreateResponse,
	PlaylistsGetCoverImageResponse,
	PlaylistsGetResponse,
	PlaylistsGetTracksResponse,
	PlaylistsGetUserPlaylistsResponse,
	PlaylistsRemoveItemResponse,
	PlaylistsReorderItemsResponse,
	PlaylistsReplaceItemsResponse,
	PlaylistsSearchResponse,
	PlaylistsSetCoverImageResponse,
	PlaylistsUpdateResponse,
	PlaylistTrack,
	SearchAllResponse,
	Show,
	ShowsGetEpisodesResponse,
	ShowsGetManyResponse,
	ShowsGetResponse,
	ShowsSearchResponse,
	SpotifyEndpointInputs,
	SpotifyEndpointOutputs,
	Track,
	TracksGetAudioFeaturesResponse,
	TracksGetManyResponse,
	TracksGetResponse,
	TracksSearchResponse,
} from './endpoints/types';
