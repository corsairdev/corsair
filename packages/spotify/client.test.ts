import { request } from 'corsair/http';
import { idOf, makeSpotifyRequest, uriOf } from './client';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(async () => ({})),
}));

const mockRequest = jest.mocked(request);

describe('makeSpotifyRequest body forwarding', () => {
	beforeEach(() => mockRequest.mockClear());

	it.each(['POST', 'PUT', 'PATCH', 'DELETE'] as const)(
		'sends the body on %s',
		async (method) => {
			const body = { tracks: [{ uri: 'spotify:track:1' }] };
			await makeSpotifyRequest('playlists/p/tracks', 'token', {
				method,
				body,
			});

			expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({ method, body });
		},
	);

	it('does not send a body on GET', async () => {
		await makeSpotifyRequest('me', 'token', {
			method: 'GET',
			body: { a: 1 },
		});

		expect(mockRequest.mock.calls[0]?.[1].body).toBeUndefined();
	});
});

describe('makeSpotifyRequest query forwarding', () => {
	beforeEach(() => mockRequest.mockClear());

	it.each(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] as const)(
		'sends the query on %s',
		async (method) => {
			const query = { device_id: 'device-1' };
			await makeSpotifyRequest('me/player', 'token', { method, query });

			expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({ method, query });
		},
	);
});

describe('IDs, URIs and links', () => {
	it.each([
		['spotify:track:a1', 'spotify:track:a1', 'a1'],
		['https://open.spotify.com/track/a1?si=x', 'spotify:track:a1', 'a1'],
		['https://open.spotify.com/intl-de/album/a1', 'spotify:album:a1', 'a1'],
		['https://open.spotify.com/embed/show/a1#t', 'spotify:show:a1', 'a1'],
		// The playlist, never the person who owns it.
		['spotify:user:ana:playlist:p1', 'spotify:playlist:p1', 'p1'],
		[
			'https://open.spotify.com/user/ana/playlist/p1?si=x',
			'spotify:playlist:p1',
			'p1',
		],
		['spotify:user:ana', 'spotify:user:ana', 'ana'],
	])('reads %s', (value, uri, id) => {
		expect(uriOf(value)).toBe(uri);
		expect(uriOf(` ${value} `)).toBe(uri);
		expect(idOf(value)).toBe(id);
	});

	it.each([
		'spotify:user:ana:collection',
		'spotify:user:ana:playlist',
		'https://open.spotify.com/collection/tracks',
		'https://example.com/track/a1',
		'a1',
	])('leaves %s as it is', (value) => {
		expect(uriOf(value)).toBe(value);
		expect(idOf(value)).toBe(encodeURIComponent(value));
	});
});
