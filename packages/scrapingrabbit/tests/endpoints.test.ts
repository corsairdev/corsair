import { createCorsair } from 'corsair/core';
import { scrapingrabbit } from '../index';
import * as recordings from './recordings';

const key = 'test-key';
const { api } = createCorsair({
	plugins: [scrapingrabbit({ key })],
}).scrapingrabbit;

let fetchMock: jest.SpyInstance<
	ReturnType<typeof fetch>,
	Parameters<typeof fetch>
>;

beforeEach(() => {
	fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
});

afterEach(() => jest.restoreAllMocks());

const answerWith = (body: object) =>
	fetchMock.mockResolvedValueOnce(Response.json(body));

/** Checks the one request sent: GET, with the key in the header and nowhere else. */
function expectRequest(path: string, query: Record<string, string>) {
	expect(fetchMock).toHaveBeenCalledTimes(1);
	const [target, init] = fetchMock.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		`https://api.scrapingrabbit.com/v1/${path}`,
	);
	expect(Object.fromEntries(url.searchParams)).toEqual(query);
	expect(init?.method).toBe('GET');
	expect(new Headers(init?.headers).get('x-api-key')).toBe(key);
	expect(url.href).not.toContain(key);
}

it('account.credits reads the balance', async () => {
	answerWith(recordings.accountCredits);
	const result = await api.account.credits({});
	expect(result).toEqual(recordings.accountCredits.data);
	expectRequest('account/credits', {});
});

describe('youtube.transcript', () => {
	const url = 'https://www.youtube.com/watch?v=exampleVid1';

	it('returns timed lines', async () => {
		answerWith(recordings.youtubeTranscriptSegments);
		const result = await api.youtube.transcript({ url, language: 'en' });
		expect(result).toEqual(recordings.youtubeTranscriptSegments.data);
		expect(result.transcript?.[0]).toEqual({
			start: 27.103,
			duration: 2.575,
			text: 'Welcome to the harbour.',
		});
		expectRequest('youtube/transcript', { url, language: 'en' });
	});

	it('returns one page of the text and where the next one starts', async () => {
		answerWith(recordings.youtubeTranscriptText);
		const result = await api.youtube.transcript({
			url,
			format: 'text',
			offset: 0,
			max_chars: 1000,
		});
		expect(result.transcript).toBeUndefined();
		expect(result.nextOffset).toBe(result.text?.length);
		expect(result.textLength).toBeGreaterThan(result.nextOffset!);
		expectRequest('youtube/transcript', {
			url,
			format: 'text',
			offset: '0',
			max_chars: '1000',
		});
	});

	it('refuses paging without format text, before any request', async () => {
		await expect(
			api.youtube.transcript({ url, max_chars: 1000 }),
		).rejects.toThrow('only work with format');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('refuses an answer with neither lines nor text', async () => {
		answerWith({ success: true, data: { videoId: 'exampleVid1' } });
		await expect(api.youtube.transcript({ url })).rejects.toThrow(
			'neither a transcript nor a text',
		);
	});
});

it('tiktok.profile returns the profile and its counts', async () => {
	answerWith(recordings.tiktokProfile);
	const result = await api.tiktok.profile({ username: 'natgeo' });
	expect(result).toEqual(recordings.tiktokProfile.data);
	expect(result.stats.videos).toBe(1632);
	expectRequest('tiktok/profile', { username: 'natgeo' });
});

describe('instagram.profile', () => {
	it('returns the profile and its counts', async () => {
		answerWith(recordings.instagramProfile);
		const result = await api.instagram.profile({ username: '@nasa' });
		expect(result).toEqual(recordings.instagramProfile.data);
		expect(result.bioLinks[0]?.title).toBe('NASA.gov Homepage');
		expectRequest('instagram/profile', { username: '@nasa' });
	});

	it('accepts an unread post count and a field it does not know', async () => {
		answerWith({
			success: true,
			data: {
				...recordings.instagramProfile.data,
				posts: null,
				addedLater: [{ id: '1' }],
			},
		});
		const result = await api.instagram.profile({ username: 'nasa' });
		expect(result.posts).toBeNull();
		expect(result.followers).toBeGreaterThan(0);
	});
});

it('google.searchLight returns a page of results', async () => {
	answerWith(recordings.googleSearchLight);
	const result = await api.google.searchLight({
		query: 'nasa artemis program',
		page: 2,
		country: 'us',
		language: 'en',
	});
	expect(result).toEqual(recordings.googleSearchLight.data);
	expect(result.organic_results[0]?.resolved_url).toBe(
		'https://www.nasa.gov/humans-in-space/artemis/',
	);
	expect(result.organic_results[2]?.resolved_url).toBeNull();
	expectRequest('google/search/light', {
		query: 'nasa artemis program',
		page: '2',
		country: 'us',
		language: 'en',
	});
});

it('google.mapsSearch returns a page of places, with and without opening hours', async () => {
	answerWith(recordings.googleMapsSearch);
	const result = await api.google.mapsSearch({
		query: 'museums in washington dc',
		page: 1,
	});
	expect(result).toEqual(recordings.googleMapsSearch.data);
	expect(result.has_more).toBe(true);
	expect(result.local_results.map((place) => place.title)).toEqual([
		"Smithsonian's National Air and Space Museum",
		"Ford's Theatre",
	]);
	expect(result.local_results[1]?.operating_hours).toBeUndefined();
	expectRequest('google/maps', {
		query: 'museums in washington dc',
		page: '1',
	});
});

describe('google.mapsPlace', () => {
	it('returns the place a name matches', async () => {
		answerWith(recordings.googleMapsPlace);
		const result = await api.google.mapsPlace({ query: 'Eiffel Tower Paris' });
		expect(result).toEqual(recordings.googleMapsPlace.data);
		expect(result.rating).toBe(4.7);
		expectRequest('google/maps/place', { query: 'Eiffel Tower Paris' });
	});

	it.each([
		['none', {}],
		['two', { query: 'Eiffel Tower', data_id: '0x47e6:0x8ddc' }],
	])('refuses %s of query, data_id and url', async (_, input) => {
		await expect(api.google.mapsPlace(input)).rejects.toThrow(
			'exactly one of query, data_id or url',
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('google.mapsReviews', () => {
	const data_id = '0x47e66e2964e34e2d:0x8ddca9ee380ef7e0';

	it('returns reviews and the token that gets the next page', async () => {
		answerWith(recordings.googleMapsReviews);
		const first = await api.google.mapsReviews({ data_id, sort: 'newest' });
		expect(first).toEqual(recordings.googleMapsReviews.data);
		expect(first.reviews[2]?.text).toBeNull();
		expectRequest('google/maps/reviews', { data_id, sort: 'newest' });

		fetchMock.mockClear();
		answerWith({
			success: true,
			data: { ...first, reviews: [], next_page_token: null },
		});
		const last = await api.google.mapsReviews({
			data_id,
			sort: 'newest',
			next_page_token: first.next_page_token!,
		});
		expect(last.reviews).toEqual([]);
		expect(last.next_page_token).toBeNull();
		expectRequest('google/maps/reviews', {
			data_id,
			sort: 'newest',
			next_page_token: 'ExampleNextPageToken_1',
		});
	});

	it("accepts an owner's reply", async () => {
		const [review] = recordings.googleMapsReviews.data.reviews;
		const owner_response = { text: 'Thank you!', relative_date: 'a day ago' };
		answerWith({
			success: true,
			data: {
				...recordings.googleMapsReviews.data,
				reviews: [{ ...review, owner_response }],
			},
		});
		const result = await api.google.mapsReviews({ data_id });
		expect(result.reviews[0]?.owner_response).toEqual(owner_response);
	});

	it('refuses a call without data_id or url', async () => {
		await expect(api.google.mapsReviews({ sort: 'newest' })).rejects.toThrow(
			'exactly one of data_id or url',
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

it('refuses a parameter the API does not have, before any request', async () => {
	const input = { username: 'nasa', user: 'nasa' };
	await expect(api.instagram.profile(input)).rejects.toThrow('user');
	expect(fetchMock).not.toHaveBeenCalled();
});

it('refuses a malformed answer instead of passing it on', async () => {
	const { stats: _, ...withoutStats } = recordings.tiktokProfile.data;
	answerWith({ success: true, data: withoutStats });
	await expect(api.tiktok.profile({ username: 'natgeo' })).rejects.toThrow(
		'stats',
	);
});
