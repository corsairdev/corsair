import { BlueskyAPIError, makeBlueskyRequest, signInHandle } from './client';

describe('signing in to Bluesky', () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	afterEach(() => wire.mockReset());
	afterAll(() => wire.mockRestore());

	it.each([
		['ada.bsky.social', 'ada.bsky.social'],
		['@ada.bsky.social', 'ada.bsky.social'],
		[' @ada.example.org ', 'ada.example.org'],
		['https://bsky.app/profile/ada.bsky.social', 'ada.bsky.social'],
		['https://bsky.app/profile/ada.bsky.social/post/3k', 'ada.bsky.social'],
		[
			'https://bsky.app/profile/ada.bsky.social?utm_source=share',
			'ada.bsky.social',
		],
		['https://bsky.app/profile/ada.bsky.social#top', 'ada.bsky.social'],
		['bsky.app/profile/@ada.bsky.social/', 'ada.bsky.social'],
		['ada@example.org', 'ada@example.org'],
		['ada#tag/a?b@example.org', 'ada#tag/a?b@example.org'],
		['did:plc:abc123', 'did:plc:abc123'],
	])('reads "%s" as %s', (typed, handle) => {
		expect(signInHandle(typed)).toBe(handle);
	});

	it('signs in without the "@" the person typed', async () => {
		wire
			.mockResolvedValueOnce(Response.json({ accessJwt: 'a', did: 'did:1' }))
			.mockResolvedValueOnce(Response.json({ feed: [] }));
		await makeBlueskyRequest(
			'app.bsky.feed.getTimeline',
			'pass-1',
			'@ada.bsky.social',
		);
		expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual({
			identifier: 'ada.bsky.social',
			password: 'pass-1',
		});
	});

	it("keeps Bluesky's own words for a refused password", async () => {
		const body = {
			error: 'AuthenticationRequired',
			message: 'Invalid identifier or password',
		};
		wire.mockResolvedValueOnce(Response.json(body, { status: 401 }));
		const refused = makeBlueskyRequest('x', 'pass-2', 'ada.bsky.social');
		await expect(refused).rejects.toBeInstanceOf(BlueskyAPIError);
		await expect(refused).rejects.toMatchObject({ status: 401, body });
	});
});
