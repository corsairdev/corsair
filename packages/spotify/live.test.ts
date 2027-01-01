import 'dotenv/config';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { SpotifyEndpointOutputSchemas as replies } from './endpoints/types';
import { spotify } from './index';

// Runs every action against Spotify itself, on the account behind
// SPOTIFY_ACCESS_TOKEN. It needs a token with all the plugin's scopes, from a
// Personal app whose owner has Premium.
// It makes one private playlist and removes it. SPOTIFY_LIVE_PLAYER also runs
// the player's controls, which play music: it is the name or the type of the
// device to play on, like "Computer", so no other speaker starts.

const token = process.env.SPOTIFY_ACCESS_TOKEN;
if (!token) {
	console.warn(
		'Skipping the live Spotify tests: SPOTIFY_ACCESS_TOKEN is not set.',
	);
}
const describeLive = token ? describe : describe.skip;
const describePlayer =
	token && process.env.SPOTIFY_LIVE_PLAYER ? describe : describe.skip;

// A 64 x 64 picture. Spotify answers 500 to one of a single pixel.
const JPEG =
	'/9j/4AAQSkZJRgABAQAASABIAAD/4QBMRXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAQKADAAQAAAABAAAAQAAAAAD/7QA4UGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAAA4QklNBCUAAAAAABDUHYzZjwCyBOmACZjs+EJ+/8AAEQgAQABAAwEiAAIRAQMRAf/EAB8AAAEFAQEBAQEBAAAAAAAAAAABAgMEBQYHCAkKC//EALUQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+v/EAB8BAAMBAQEBAQEBAQEAAAAAAAABAgMEBQYHCAkKC//EALURAAIBAgQEAwQHBQQEAAECdwABAgMRBAUhMQYSQVEHYXETIjKBCBRCkaGxwQkjM1LwFWJy0QoWJDThJfEXGBkaJicoKSo1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoKDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uLj5OXm5+jp6vLz9PX29/j5+v/bAEMACQkJCQkJEAkJEBYQEBAWHhYWFhYeJh4eHh4eJi4mJiYmJiYuLi4uLi4uLjc3Nzc3N0BAQEBASEhISEhISEhISP/bAEMBCwwMEhESHxERH0szKjNLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS//dAAQABP/aAAwDAQACEQMRAD8A5XFGKfijFeP7I8S4zFGKfijFHsguMxRin4oxR7ILjMUYp+KMUeyC5//Q5rFGKfijFZeyPBuMxRin4oxR7ILjMUYp+KMUeyC4zFGKfijFHsguf//R5/FGKfijFdvsj564zFGKfijFHsguMxRin4oxR7ILjMUYp+KMUeyC5//SxMUYp+KMV7/sj5u4zFGKfijFHsguMxRin4oxR7ILjMUYp+KMUeyC5//Z';

const testDb = createTestDatabase();
const { api, db } = createCorsair({
	plugins: [spotify({ authType: 'oauth_2', key: token ?? 'none' })],
	database: testDb.db,
	kek: 'test-kek',
}).spotify;

beforeAll(() => createIntegrationAndAccount(testDb.db, 'spotify', 'default'));
afterAll(() => testDb.cleanup());

/** The reply, after it was checked against the schema the docs are made from. */
async function checked<K extends keyof typeof replies, T>(
	name: K,
	reply: Promise<T>,
): Promise<T> {
	const value = await reply;
	const result = replies[name].safeParse(value);
	if (!result.success) {
		// Where it differs, never what it holds: this is a person's account.
		const where = result.error.issues
			.slice(0, 5)
			.map((issue) => `${issue.path.join('.')}: ${issue.message}`);
		throw new Error(`${name} came back in another form: ${where.join('; ')}`);
	}
	return value;
}

const first = <T extends { id?: string | null }>(
	page: { items?: (T | null)[] } | undefined,
) => {
	const id = page?.items?.find((item) => item?.id)?.id;
	if (!id) throw new Error('The search found nothing');
	return id;
};

describeLive('reads', () => {
	const market = 'US';
	let found: Awaited<ReturnType<typeof api.search.all>>;

	beforeAll(async () => {
		found = await checked(
			'searchAll',
			api.search.all({
				q: 'history',
				types: [
					'album',
					'artist',
					'track',
					'playlist',
					'show',
					'episode',
					'audiobook',
				],
				market,
				limit: 5,
				best_match: true,
			}),
		);
	});

	it('albums', async () => {
		const id = first(found.albums);
		await checked('albumsGet', api.albums.get({ id }));
		await checked('albumsGetMany', api.albums.getMany({ ids: [id] }));
		await checked('albumsGetTracks', api.albums.getTracks({ id, limit: 2 }));
		await checked('albumsSearch', api.albums.search({ q: 'nevermind' }));
		expect(await db.albums.findByEntityId(id)).not.toBeNull();
	});

	it('artists', async () => {
		const id = first(found.artists);
		await checked('artistsGet', api.artists.get({ id }));
		await checked('artistsGetMany', api.artists.getMany({ ids: [id] }));
		await checked('artistsGetAlbums', api.artists.getAlbums({ id }));
		await checked('artistsSearch', api.artists.search({ q: 'nirvana' }));
	});

	it('tracks', async () => {
		const id = first(found.tracks);
		await checked('tracksGet', api.tracks.get({ id }));
		await checked('tracksGetMany', api.tracks.getMany({ ids: [id] }));
		await checked('tracksSearch', api.tracks.search({ q: 'polly', limit: 10 }));
	});

	it('podcasts', async () => {
		const id = first(found.shows);
		const episode = first(found.episodes);
		await checked('showsGet', api.shows.get({ id, market }));
		await checked('showsGetMany', api.shows.getMany({ ids: [id], market }));
		await checked(
			'showsGetEpisodes',
			api.shows.getEpisodes({ id, limit: 2, market }),
		);
		await checked('showsSearch', api.shows.search({ q: 'history', market }));
		await checked('episodesGet', api.episodes.get({ id: episode, market }));
		await checked(
			'episodesGetMany',
			api.episodes.getMany({ ids: [episode], market }),
		);
		await checked(
			'episodesSearch',
			api.episodes.search({ q: 'history', market }),
		);
	});

	it('the account', async () => {
		await checked('myDataGetProfile', api.myData.getProfile({}));
		await checked(
			'myDataGetFollowedArtists',
			api.myData.getFollowedArtists({ limit: 2 }),
		);
		await checked(
			'myDataGetTopArtists',
			api.myData.getTopArtists({ limit: 2 }),
		);
		await checked(
			'myDataGetTopTracks',
			api.myData.getTopTracks({ time_range: 'long_term', limit: 2 }),
		);
		await checked(
			'libraryGetLikedTracks',
			api.library.getLikedTracks({ limit: 2 }),
		);
		await checked(
			'libraryGetSavedAlbums',
			api.library.getSavedAlbums({ limit: 2 }),
		);
		await checked(
			'libraryGetSavedShows',
			api.library.getSavedShows({ limit: 2 }),
		);
		await checked(
			'libraryGetSavedEpisodes',
			api.library.getSavedEpisodes({ limit: 2 }),
		);
		await checked(
			'libraryGetSavedAudiobooks',
			api.library.getSavedAudiobooks({ limit: 2 }),
		);
		await checked(
			'playlistsGetUserPlaylists',
			api.playlists.getUserPlaylists({ limit: 2 }),
		);
		await checked('playlistsSearch', api.playlists.search({ q: 'focus' }));
	});

	it('the player', async () => {
		await checked('playerGetState', api.player.getState({}));
		await checked('playerGetDevices', api.player.getDevices({}));
		await checked('playerGetQueue', api.player.getQueue({}));
		await checked(
			'playerGetCurrentlyPlaying',
			api.player.getCurrentlyPlaying({ additional_types: 'track,episode' }),
		);
		await checked(
			'playerGetRecentlyPlayed',
			api.player.getRecentlyPlayed({ limit: 2 }),
		);
	});

	// Spotify has audiobooks in a few countries only.
	it('audiobooks', async () => {
		const books = await checked(
			'audiobooksSearch',
			api.audiobooks.search({ q: 'history', market }),
		);
		const id = books.audiobooks?.items?.find((book) => book?.id)?.id;
		if (!id) return console.warn('No audiobooks for this account');
		await checked('audiobooksGet', api.audiobooks.get({ id, market }));
		await checked(
			'audiobooksGetMany',
			api.audiobooks.getMany({ ids: [id], market }),
		);
		const chapters = await checked(
			'audiobooksGetChapters',
			api.audiobooks.getChapters({ id, limit: 2, market }),
		);
		const chapter = chapters.items?.find((item) => item?.id)?.id;
		if (!chapter) return console.warn('No chapters for this account');
		await checked('chaptersGet', api.chapters.get({ id: chapter, market }));
		await checked(
			'chaptersGetMany',
			api.chapters.getMany({ ids: [chapter], market }),
		);
	});

	it.each([
		['albums.getNewReleases', () => api.albums.getNewReleases({ limit: 1 })],
		[
			'artists.getTopTracks',
			() => api.artists.getTopTracks({ id: first(found.artists), market }),
		],
		[
			'artists.getRelatedArtists',
			() => api.artists.getRelatedArtists({ id: first(found.artists) }),
		],
		[
			'tracks.getAudioFeatures',
			() => api.tracks.getAudioFeatures({ id: first(found.tracks) }),
		],
	])('%s is refused for a Personal app', async (name, run) => {
		const error = await run().then(
			() => undefined,
			(refused) => refused,
		);
		console.info(name, error ? `${error.status} ${error.message}` : 'works');
		if (error) expect([403, 404]).toContain(error.status);
	});
});

describeLive('changes', () => {
	// Only this run's playlist has it, so the cleanup can go by the name.
	const name = `Corsair test ${Date.now()}`;
	let playlist_id = '';
	let uris: string[] = [];

	const held = async () => {
		const page = await checked(
			'playlistsGetTracks',
			api.playlists.getTracks({ playlist_id }),
		);
		return (page.items ?? []).map(({ item }) => item?.uri);
	};

	beforeAll(async () => {
		const { tracks } = await api.tracks.search({
			q: 'artist:nirvana',
			limit: 10,
		});
		// A search can give fewer songs than asked for.
		uris = (tracks.items ?? [])
			.flatMap((track) => track?.uri ?? [])
			.slice(0, 3);
		expect(uris).toHaveLength(3);
		const playlist = await checked(
			'playlistsCreate',
			api.playlists.create({ name, public: false }),
		);
		playlist_id = playlist.id;
	});

	afterAll(async () => {
		const ids = [playlist_id];
		if (!playlist_id) {
			// A refused reply to `create` leaves no ID here, so go by the name.
			const mine = await api.playlists.getUserPlaylists({ limit: 50 });
			const made = mine.items.filter((item) => item?.name.startsWith(name));
			ids.splice(0, 1, ...made.flatMap((item) => item?.id ?? []));
		}
		if (ids.length === 0) return;
		const uris = ids.map((id) => `spotify:playlist:${id}`);
		await checked('libraryRemove', api.library.remove({ uris }));
		const { items } = await api.library.check({ uris });
		expect(items.filter((item) => item.saved)).toEqual([]);
	});

	it('fills, orders and empties a playlist', async () => {
		const [a = '', b = '', c = ''] = uris;
		await checked(
			'playlistsAddItem',
			api.playlists.addItem({ playlist_id, uris: [a, b] }),
		);
		await checked(
			'playlistsAddItem',
			api.playlists.addItem({ playlist_id, uris: [c], position: 0 }),
		);
		expect(await held()).toEqual([c, a, b]);

		await checked(
			'playlistsReorderItems',
			api.playlists.reorderItems({
				playlist_id,
				range_start: 0,
				insert_before: 3,
			}),
		);
		expect(await held()).toEqual([a, b, c]);

		await checked(
			'playlistsRemoveItem',
			api.playlists.removeItem({ playlist_id, tracks: [{ uri: b }] }),
		);
		expect(await held()).toEqual([a, c]);

		await checked(
			'playlistsReplaceItems',
			api.playlists.replaceItems({ playlist_id, uris: [b] }),
		);
		expect(await held()).toEqual([b]);
	});

	it('changes its name and its cover', async () => {
		await checked(
			'playlistsUpdate',
			api.playlists.update({
				playlist_id,
				name: `${name} 2`,
				description: 'Made by a test',
			}),
		);
		const playlist = await checked(
			'playlistsGet',
			api.playlists.get({ playlist_id }),
		);
		expect(playlist.name).toBe(`${name} 2`);
		// Spotify answers some uploads with 502 just after the songs changed.
		const upload = () =>
			api.playlists.setCoverImage({ playlist_id, image_base64: JPEG });
		const again = (error: { status?: number }) => {
			if (error.status === 502) return upload();
			throw error;
		};
		await checked('playlistsSetCoverImage', upload().catch(again).catch(again));
		await checked(
			'playlistsGetCoverImage',
			api.playlists.getCoverImage({ playlist_id }),
		);
	});

	it('likes a song and takes it back', async () => {
		const { items } = await checked(
			'libraryCheck',
			api.library.check({ uris }),
		);
		// Only a song the person hasn't liked, so their library stays as it was.
		const uri = items.find((item) => !item.saved)?.uri;
		if (!uri) return console.warn('The account likes all three songs already');
		const saved = async () =>
			(await api.library.check({ uris: [uri] })).items[0]?.saved;
		try {
			await checked('librarySave', api.library.save({ uris: [uri] }));
			expect(await saved()).toBe(true);
		} finally {
			await checked('libraryRemove', api.library.remove({ uris: [uri] }));
		}
		expect(await saved()).toBe(false);
	});
});

describePlayer('the player controls', () => {
	const settle = () => new Promise((resolve) => setTimeout(resolve, 1_500));

	it('plays, skips, pauses and puts the volume back', async () => {
		const { devices } = await api.player.getDevices({});
		const wanted = process.env.SPOTIFY_LIVE_PLAYER;
		const before = devices.find(
			({ id, name, type, is_restricted }) =>
				id && !is_restricted && (name === wanted || type === wanted),
		);
		const device_id = before?.id;
		if (!device_id) throw new Error(`Open Spotify on "${wanted}" first`);
		const { tracks } = await api.tracks.search({
			q: 'artist:nirvana',
			limit: 2,
		});
		const uris = (tracks.items ?? []).flatMap((track) => track?.uri ?? []);

		try {
			await checked('playerTransfer', api.player.transfer({ device_id }));
			await settle();
			await checked(
				'playerStartPlayback',
				api.player.startPlayback({ device_id, uris }),
			);
			await settle();
			await checked(
				'playerSetVolume',
				api.player.setVolume({ volume_percent: 20 }),
			);
			await checked(
				'playerAddToQueue',
				api.player.addToQueue({ uri: uris[0] ?? '' }),
			);
			await checked('playerSeek', api.player.seek({ position_ms: 30_000 }));
			await checked(
				'playerSetShuffle',
				api.player.setShuffle({ state: false }),
			);
			await checked('playerSetRepeat', api.player.setRepeat({ state: 'off' }));
			await settle();
			const state = await checked('playerGetState', api.player.getState({}));
			expect(state?.is_playing).toBe(true);
			if (before?.supports_volume)
				expect(state?.device?.volume_percent).toBe(20);
			expect(state?.progress_ms ?? 0).toBeGreaterThan(29_000);
			await checked('playerSkipToNext', api.player.skipToNext({}));
			await settle();
			await checked('playerSkipToPrevious', api.player.skipToPrevious({}));
			await settle();
			await checked('playerPause', api.player.pause({}));
			await settle();
			await checked('playerResume', api.player.resume({}));
			await settle();
		} finally {
			const volume_percent = before?.volume_percent;
			await Promise.allSettled([api.player.pause({})]);
			if (typeof volume_percent === 'number') {
				await api.player.setVolume({ volume_percent });
			}
		}
	});
});
