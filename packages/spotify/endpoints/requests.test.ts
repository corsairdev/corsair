import { createCorsair } from 'corsair/core';
import { createCorsairOrm } from 'corsair/orm';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { spotify } from '../index';

// What each action sends to Spotify. Only `fetch` is replaced, so the whole
// path from the action to the request runs. The addresses are the ones in
// Spotify's spec for Personal apps, except where `business` says otherwise:
// https://developer.spotify.com/reference/web-api/open-api-schema-personal.yaml

// `unknown` because each action sends another body. The tests compare it whole.
type Sent = { method: string; path: string; body?: unknown; type?: string };

// `unknown` because the actions return 69 different types, and a test that runs
// them from a table uses none.
type Run = () => Promise<unknown>;

const testDb = createTestDatabase();
const { api } = createCorsair({
	plugins: [spotify({ authType: 'oauth_2', key: 'token' })],
	database: testDb.db,
	kek: 'test-kek',
}).spotify;

const realFetch = global.fetch;
let sent: Sent[] = [];
let reply: () => Response;

const json = (body: Sent['body'], status = 200, headers = {}) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json', ...headers },
	});

beforeAll(() => createIntegrationAndAccount(testDb.db, 'spotify', 'default'));
beforeEach(() => {
	sent = [];
	reply = () => json({});
	global.fetch = (async (url: string, init: RequestInit) => {
		const { pathname, search } = new URL(url);
		const type = new Headers(init.headers).get('Content-Type') ?? undefined;
		sent.push({
			method: init.method ?? 'GET',
			path: pathname.replace('/v1/', '') + decodeURIComponent(search),
			...(typeof init.body === 'string' && {
				body: type?.includes('json') ? JSON.parse(init.body) : init.body,
				type,
			}),
		});
		return reply();
	}) as unknown as typeof fetch;
});
afterAll(() => {
	global.fetch = realFetch;
	testDb.cleanup();
});

const ID = '4iV5W9uYEdYUVa79Axb7Rh';
const TRACK = `spotify:track:${ID}`;
const LINK = `https://open.spotify.com/intl-de/track/${ID}?si=abc`;

const reads: [string, Run, string][] = [
	[
		'albums.get',
		() => api.albums.get({ id: ID, market: 'US' }),
		`albums/${ID}?market=US`,
	],
	[
		'albums.getMany',
		() => api.albums.getMany({ ids: ['a', 'b'] }),
		'albums?ids=a,b',
	],
	[
		'albums.getTracks',
		() => api.albums.getTracks({ id: ID, limit: 2, offset: 4 }),
		`albums/${ID}/tracks?limit=2&offset=4`,
	],
	[
		'albums.search',
		() => api.albums.search({ q: 'x', offset: 10 }),
		'search?q=x&offset=10&type=album',
	],
	['artists.get', () => api.artists.get({ id: ID }), `artists/${ID}`],
	[
		'artists.getMany',
		() => api.artists.getMany({ ids: ['a'] }),
		'artists?ids=a',
	],
	[
		'artists.getAlbums',
		() => api.artists.getAlbums({ id: ID, include_groups: 'single' }),
		`artists/${ID}/albums?include_groups=single`,
	],
	['tracks.get', () => api.tracks.get({ id: ID }), `tracks/${ID}`],
	[
		'tracks.getMany',
		() => api.tracks.getMany({ ids: [TRACK, LINK] }),
		`tracks?ids=${ID},${ID}`,
	],
	['shows.get', () => api.shows.get({ id: ID }), `shows/${ID}`],
	[
		'shows.getMany',
		() => api.shows.getMany({ ids: ['a'], market: 'US' }),
		'shows?ids=a&market=US',
	],
	[
		'shows.getEpisodes',
		() => api.shows.getEpisodes({ id: ID, limit: 1 }),
		`shows/${ID}/episodes?limit=1`,
	],
	['shows.search', () => api.shows.search({ q: 'x' }), 'search?q=x&type=show'],
	['episodes.get', () => api.episodes.get({ id: ID }), `episodes/${ID}`],
	[
		'episodes.getMany',
		() => api.episodes.getMany({ ids: ['a'] }),
		'episodes?ids=a',
	],
	[
		'episodes.search',
		() => api.episodes.search({ q: 'x' }),
		'search?q=x&type=episode',
	],
	['audiobooks.get', () => api.audiobooks.get({ id: ID }), `audiobooks/${ID}`],
	[
		'audiobooks.getMany',
		() => api.audiobooks.getMany({ ids: ['a'] }),
		'audiobooks?ids=a',
	],
	[
		'audiobooks.getChapters',
		() => api.audiobooks.getChapters({ id: ID }),
		`audiobooks/${ID}/chapters`,
	],
	[
		'audiobooks.search',
		() => api.audiobooks.search({ q: 'x' }),
		'search?q=x&type=audiobook',
	],
	['chapters.get', () => api.chapters.get({ id: ID }), `chapters/${ID}`],
	[
		'chapters.getMany',
		() => api.chapters.getMany({ ids: ['a'] }),
		'chapters?ids=a',
	],
	[
		'search.all',
		() =>
			api.search.all({ q: 'x', types: ['track', 'show'], best_match: true }),
		'search?q=x&best_match=true&type=track,show',
	],
	[
		'library.getLikedTracks',
		() => api.library.getLikedTracks({ limit: 5 }),
		'me/tracks?limit=5',
	],
	['library.getSavedAlbums', () => api.library.getSavedAlbums({}), 'me/albums'],
	['library.getSavedShows', () => api.library.getSavedShows({}), 'me/shows'],
	[
		'library.getSavedEpisodes',
		() => api.library.getSavedEpisodes({}),
		'me/episodes',
	],
	[
		'library.getSavedAudiobooks',
		() => api.library.getSavedAudiobooks({}),
		'me/audiobooks',
	],
	['myData.getProfile', () => api.myData.getProfile({}), 'me'],
	[
		'myData.getFollowedArtists',
		() => api.myData.getFollowedArtists({ after: 'a' }),
		'me/following?after=a&type=artist',
	],
	[
		'myData.getTopArtists',
		() => api.myData.getTopArtists({ time_range: 'short_term' }),
		'me/top/artists?time_range=short_term',
	],
	[
		'myData.getTopTracks',
		() => api.myData.getTopTracks({ limit: 3 }),
		'me/top/tracks?limit=3',
	],
	[
		'player.getCurrentlyPlaying',
		() => api.player.getCurrentlyPlaying({ additional_types: 'track,episode' }),
		'me/player/currently-playing?additional_types=track,episode',
	],
	['player.getDevices', () => api.player.getDevices({}), 'me/player/devices'],
	['player.getQueue', () => api.player.getQueue({}), 'me/player/queue'],
	[
		'player.getRecentlyPlayed',
		() => api.player.getRecentlyPlayed({ before: 9 }),
		'me/player/recently-played?before=9',
	],
	['player.getState', () => api.player.getState({}), 'me/player'],
	[
		'playlists.get',
		() =>
			api.playlists.get({
				playlist_id: `https://open.spotify.com/playlist/${ID}`,
			}),
		`playlists/${ID}`,
	],
	[
		'playlists.getCoverImage',
		() => api.playlists.getCoverImage({ playlist_id: ID }),
		`playlists/${ID}/images`,
	],
	[
		'playlists.getTracks',
		() => api.playlists.getTracks({ playlist_id: ID, limit: 5 }),
		`playlists/${ID}/items?limit=5`,
	],
	[
		'playlists.getUserPlaylists',
		() => api.playlists.getUserPlaylists({}),
		'me/playlists',
	],
];

const business: typeof reads = [
	[
		'albums.getNewReleases',
		() => api.albums.getNewReleases({ country: 'US' }),
		'browse/new-releases?country=US',
	],
	[
		'artists.getRelatedArtists',
		() => api.artists.getRelatedArtists({ id: ID }),
		`artists/${ID}/related-artists`,
	],
	[
		'artists.getTopTracks',
		() => api.artists.getTopTracks({ id: ID, market: 'US' }),
		`artists/${ID}/top-tracks?market=US`,
	],
	[
		'tracks.getAudioFeatures',
		() => api.tracks.getAudioFeatures({ id: ID }),
		`audio-features/${ID}`,
	],
];

const changes: [string, Run, string, string, Sent['body']?][] = [
	[
		'library.save',
		() => api.library.save({ uris: [TRACK, LINK] }),
		'PUT',
		`me/library?uris=${TRACK},${TRACK}`,
	],
	[
		'library.remove',
		() => api.library.remove({ uris: [TRACK] }),
		'DELETE',
		`me/library?uris=${TRACK}`,
	],
	[
		'player.addToQueue',
		() => api.player.addToQueue({ uri: LINK, device_id: 'd' }),
		'POST',
		`me/player/queue?uri=${TRACK}&device_id=d`,
	],
	[
		'player.pause',
		() => api.player.pause({ device_id: 'd' }),
		'PUT',
		'me/player/pause?device_id=d',
	],
	['player.resume', () => api.player.resume({}), 'PUT', 'me/player/play'],
	[
		'player.seek',
		() => api.player.seek({ position_ms: 0 }),
		'PUT',
		'me/player/seek?position_ms=0',
	],
	[
		'player.setRepeat',
		() => api.player.setRepeat({ state: 'off' }),
		'PUT',
		'me/player/repeat?state=off',
	],
	[
		'player.setShuffle',
		() => api.player.setShuffle({ state: false }),
		'PUT',
		'me/player/shuffle?state=false',
	],
	[
		'player.setVolume',
		() => api.player.setVolume({ volume_percent: 0 }),
		'PUT',
		'me/player/volume?volume_percent=0',
	],
	[
		'player.skipToNext',
		() => api.player.skipToNext({}),
		'POST',
		'me/player/next',
	],
	[
		'player.skipToPrevious',
		() => api.player.skipToPrevious({}),
		'POST',
		'me/player/previous',
	],
	[
		'player.startPlayback',
		() =>
			api.player.startPlayback({
				device_id: 'd',
				uris: [LINK],
				position_ms: 5,
			}),
		'PUT',
		'me/player/play?device_id=d',
		{ uris: [TRACK], position_ms: 5 },
	],
	[
		'player.transfer',
		() => api.player.transfer({ device_id: 'd', play: true }),
		'PUT',
		'me/player',
		{ device_ids: ['d'], play: true },
	],
	[
		'playlists.addItem',
		() => api.playlists.addItem({ playlist_id: ID, uris: [LINK], position: 0 }),
		'POST',
		`playlists/${ID}/items`,
		{ uris: [TRACK], position: 0 },
	],
	[
		'playlists.create',
		() => api.playlists.create({ name: 'n', user_id: 'me' }),
		'POST',
		'me/playlists',
		{ name: 'n' },
	],
	[
		'playlists.removeItem',
		() =>
			api.playlists.removeItem({ playlist_id: ID, tracks: [{ uri: LINK }] }),
		'DELETE',
		`playlists/${ID}/items`,
		{ items: [{ uri: TRACK }] },
	],
	[
		'playlists.reorderItems',
		() =>
			api.playlists.reorderItems({
				playlist_id: ID,
				range_start: 0,
				insert_before: 3,
			}),
		'PUT',
		`playlists/${ID}/items`,
		{ range_start: 0, insert_before: 3 },
	],
	[
		'playlists.replaceItems',
		() => api.playlists.replaceItems({ playlist_id: ID, uris: [] }),
		'PUT',
		`playlists/${ID}/items`,
		{ uris: [] },
	],
	[
		'playlists.update',
		() => api.playlists.update({ playlist_id: ID, public: false }),
		'PUT',
		`playlists/${ID}`,
		{ public: false },
	],
	[
		'playlists.setCoverImage',
		() =>
			api.playlists.setCoverImage({
				playlist_id: ID,
				image_base64: 'data:image/jpeg;base64,/9j/4A==',
			}),
		'PUT',
		`playlists/${ID}/images`,
		'/9j/4A==',
	],
];

// Only the request matters here. The reply is empty, which most actions refuse.
const sends = (run: Run) => run().catch(() => undefined);

describe('what each action sends', () => {
	it.each([...reads, ...business])('%s', async (_name, run, path) => {
		await sends(run);
		expect(sent).toEqual([{ method: 'GET', path }]);
	});

	// Rest arguments: jest hands a `done` callback to a function that takes more
	// arguments than its row has.
	it.each(changes)('%s', async (...[, run, method, path, body]) => {
		await sends(run);
		expect(sent).toHaveLength(1);
		expect(sent[0]).toMatchObject({ method, path });
		expect(sent[0]?.body).toEqual(body);
	});

	it('sends a cover image as a JPEG, not as JSON', async () => {
		await api.playlists.setCoverImage({
			playlist_id: ID,
			image_base64: '/9j/4A==',
		});
		expect(sent[0]?.type).toBe('image/jpeg');
	});

	it('makes a collaborative playlist private, as Spotify asks', async () => {
		await sends(() => api.playlists.create({ name: 'n', collaborative: true }));
		expect(sent[0]?.body).toEqual({
			name: 'n',
			public: false,
			collaborative: true,
		});
	});

	it('takes an old playlist link for the playlist, not for its owner', async () => {
		await api.library.remove({ uris: [`spotify:user:ana:playlist:${ID}`] });
		expect(sent[0]?.path).toBe(`me/library?uris=spotify:playlist:${ID}`);
	});

	it('keeps an ID from leaving its place in the address', async () => {
		await sends(() => api.playlists.get({ playlist_id: '../me?x=' }));
		expect(sent[0]?.path).toBe('playlists/..%2Fme%3Fx%3D');
	});

	it('covers every action', () => {
		const named = [...reads, ...business, ...changes].map(([name]) => name);
		const searches = ['artists.search', 'playlists.search', 'tracks.search'];
		const plugin = spotify({ authType: 'oauth_2' });
		expect([...named, ...searches, 'library.check'].sort()).toEqual(
			Object.keys(plugin.endpointSchemas ?? {}).sort(),
		);
	});
});

const refused = (run: Run) =>
	run().then(
		() => undefined,
		(error) => error,
	);

describe('what an action refuses', () => {
	it.each([
		['too many', () => api.albums.getMany({ ids: Array(21).fill('a') })],
		['none', () => api.library.save({ uris: [] })],
		// @ts-expect-error a caller without types can send this
		['another kind', () => api.tracks.get({ id: 7 })],
		// @ts-expect-error a caller without types can send this
		['nothing', () => api.playlists.create()],
	])('an input with %s, before it calls Spotify', async (_what, run) => {
		expect(await refused(run)).toMatchObject({ status: 400 });
		expect(sent).toEqual([]);
	});

	it('an answer without what it needs, by name and not by value', async () => {
		reply = () => json({ tracks: [{ id: 'a', title: 'private' }] });
		const error = await refused(() => api.tracks.getMany({ ids: ['a'] }));
		expect(error.status).toBe(502);
		expect(error.message).toBe("Spotify's answer has no usable tracks.name.");
	});

	it('says so when the change was made all the same', async () => {
		reply = () => json({}, 201);
		const error = await refused(() => api.playlists.create({ name: 'n' }));
		expect(error.status).toBe(502);
		expect(error.message).toMatch(/was made, so check/);
	});

	it('not an odd field that may be missing', async () => {
		reply = () => json({ tracks: [{ id: 'a', name: 'n', explicit: 'no' }] });
		const { tracks } = await api.tracks.getMany({ ids: ['a'] });
		expect(tracks).toHaveLength(1);
	});

	it('a list whose entries lack what they need', async () => {
		reply = () => json({ items: [{ id: 'a' }] });
		const error = await refused(() => api.myData.getTopArtists({}));
		expect(error.message).toBe("Spotify's answer has no usable items.name.");
	});

	it('a search over all kinds with a group that lacks what it needs', async () => {
		const search = () => api.search.all({ q: 'x', types: ['artist', 'track'] });
		reply = () => json({ tracks: { items: [] } });
		expect(await search()).toEqual({ tracks: { items: [] } });
		reply = () => json({ artists: { items: [{ id: 'a' }] } });
		expect((await refused(search)).message).toBe(
			"Spotify's answer has no usable artists.items.name.",
		);
		reply = () => json({ artists: {} });
		expect((await refused(search)).status).toBe(502);
	});

	it('a library check with fewer answers than items', async () => {
		reply = () => json([true]);
		const uris = ['spotify:album:a', 'spotify:album:b'];
		expect(await refused(() => api.library.check({ uris }))).toMatchObject({
			status: 502,
		});
	});

	it('a wrong value for a field that was asked for', async () => {
		reply = () => json({ name: 7 });
		const named = { playlist_id: ID, fields: 'name' };
		expect((await refused(() => api.playlists.get(named))).status).toBe(502);
		reply = () => json({ items: 'none' });
		const items = { playlist_id: ID, fields: 'items' };
		expect((await refused(() => api.playlists.getTracks(items))).status).toBe(
			502,
		);
	});

	it('not a playlist with only the fields asked for', async () => {
		reply = () => json({ name: 'n' });
		expect(
			await api.playlists.get({ playlist_id: ID, fields: 'name' }),
		).toEqual({ name: 'n' });
		reply = () => json({ items: [{ item: { name: 'n' } }] });
		const page = await api.playlists.getTracks({
			playlist_id: ID,
			fields: 'items(item(name))',
		});
		expect(page.items).toHaveLength(1);
	});
});

describe('the event log', () => {
	it("holds which items, and only the names of the person's own text", async () => {
		await api.playlists.update({
			playlist_id: ID,
			name: 'For Ana',
			description: 'Our songs',
			public: false,
		});
		await sends(() => api.tracks.search({ q: 'a private search', limit: 3 }));
		const events = await createCorsairOrm(testDb.database).events.findMany({});
		const payloadOf = (type: string) =>
			events
				.filter((event) => event.event_type === type)
				.map(({ payload }) =>
					typeof payload === 'string' ? JSON.parse(payload) : payload,
				)
				.at(-1);
		expect(payloadOf('spotify.playlists.update')).toEqual({
			playlist_id: ID,
			public: false,
			also_given: ['name', 'description'],
		});
		expect(payloadOf('spotify.tracks.search')).toEqual({
			limit: 3,
			also_given: ['q'],
		});
	});
});

describe('what each action returns', () => {
	it('pairs library.check answers with what was asked', async () => {
		reply = () => json([true, false]);
		expect(
			await api.library.check({ uris: [LINK, 'spotify:album:b'] }),
		).toEqual({
			items: [
				{ uri: TRACK, saved: true },
				{ uri: 'spotify:album:b', saved: false },
			],
		});
		expect(sent[0]?.path).toBe(
			`me/library/contains?uris=${TRACK},spotify:album:b`,
		);
	});

	it('gives null when nothing is playing', async () => {
		reply = () => new Response(null, { status: 204 });
		expect(await api.player.getCurrentlyPlaying({})).toBeNull();
		expect(await api.player.getState({})).toBeNull();
	});

	it("says a change worked, whatever Spotify's body holds", async () => {
		reply = () =>
			new Response('AAB3x', { headers: { 'Content-Type': 'text/plain' } });
		expect(await api.player.pause({})).toEqual({ success: true });
	});
});

describe('refusals', () => {
	it.each([
		['no words', () => new Response(null, { status: 403 })],
		[
			'the allowlist text',
			() =>
				new Response(
					'Check settings on https://developer.spotify.com/dashboard, the user may not be registered.',
					{ status: 403, headers: { 'Content-Type': 'text/plain' } },
				),
		],
		[
			'"Forbidden"',
			() => json({ error: { status: 403, message: 'Forbidden' } }, 403),
		],
	])('a 403 with %s says what the Spotify app needs', async (_what, answer) => {
		reply = answer;
		const error = await refused(() => api.myData.getProfile({}));
		expect(error).toMatchObject({ status: 403 });
		expect(error.body.error.message).toMatch(/Premium.*User Management/);
		expect(error.body.error.message.length).toBeLessThanOrEqual(200);
	});

	it.each(business)(
		'a 403 on %s says it needs Business access',
		async (_name, run) => {
			reply = () => json({ error: { status: 403 } }, 403);
			const error = await refused(run);
			expect(error.body.error.message).toMatch(/Business access/);
		},
	);

	it("keeps Spotify's own words", async () => {
		reply = () =>
			json(
				{ error: { status: 403, message: 'Insufficient client scope' } },
				403,
			);
		const error = await refused(() => api.library.getLikedTracks({}));
		expect(error.body.error.message).toBe('Insufficient client scope');
		expect(error.message).toBe('Forbidden: Insufficient client scope');
	});

	it("keeps the player's reason", async () => {
		reply = () =>
			json(
				{
					error: {
						status: 404,
						message: 'Player command failed: No active device found',
						reason: 'NO_ACTIVE_DEVICE',
					},
				},
				404,
			);
		const error = await refused(() => api.player.pause({}));
		expect(error).toMatchObject({
			status: 404,
			body: { error: { reason: 'NO_ACTIVE_DEVICE' } },
		});
		expect(error.message).toMatch(/No active device/);
	});

	it('repeats after a short wait', async () => {
		let calls = 0;
		reply = () =>
			calls++ ? json({ id: 'me' }) : json({}, 429, { 'Retry-After': '1' });
		expect(await api.myData.getProfile({})).toMatchObject({ id: 'me' });
		expect(sent).toHaveLength(2);
	});

	it('does not sit out a long wait', async () => {
		reply = () =>
			json({ error: { status: 429, message: 'Too many requests' } }, 429, {
				'Retry-After': '3600',
			});
		const error = await refused(() => api.myData.getProfile({}));
		expect(error).toMatchObject({ status: 429 });
		expect(sent).toHaveLength(1);
	});

	it('does not repeat when the quota is used up', async () => {
		reply = () =>
			json(
				{
					error: {
						status: 429,
						message: 'Too many requests',
						reason: 'QUOTA_EXCEEDED',
					},
				},
				429,
				{ 'Retry-After': '1' },
			);
		const error = await refused(() => api.myData.getProfile({}));
		expect(error.body.error.message).toMatch(/quota/);
		expect(sent).toHaveLength(1);
	});

	it('leaves an answer that never came without a status', async () => {
		reply = () => {
			throw new TypeError('fetch failed');
		};
		const error = await refused(() => api.playlists.create({ name: 'n' }));
		expect(error.status).toBeUndefined();
		expect(sent).toHaveLength(1);
	});
});
