import { logEventFromContext } from 'corsair/core';
import { Photos, Videos } from './endpoints';
import { imagePage, videoPage } from './test-fixtures';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const mockLog = jest.mocked(logEventFromContext);
const API_KEY = '12345678-abcdef0123456789abcdef012';
const ctx = { key: API_KEY, options: {} } as never;

let fetchMock: jest.SpyInstance;

// unknown: response bodies are arbitrary JSON.
const respond = (body: unknown) =>
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			headers: { 'Content-Type': 'application/json' },
		}),
	);

/** The one request sent: its address, and its parameters without the key. */
function sent() {
	expect(fetchMock).toHaveBeenCalledTimes(1);
	const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
	const { origin, pathname, searchParams } = new URL(url);
	const { key, ...query } = Object.fromEntries(searchParams);
	expect(key).toBe(API_KEY);
	return { method: init.method, address: origin + pathname, query };
}

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch').mockImplementation(() => {
		throw new Error('unmocked fetch in a unit test');
	});
	mockLog.mockClear();
});
afterEach(() => fetchMock.mockRestore());

describe('photos.search', () => {
	it("sends every filter under Pixabay's names", async () => {
		respond(imagePage);
		await Photos.search(ctx, {
			query: 'gelbe Blumen & more',
			lang: 'de',
			image_type: 'photo',
			orientation: 'landscape',
			category: 'nature',
			min_width: 1920,
			min_height: 1080,
			color: ['yellow', 'green'],
			editors_choice: true,
			safesearch: true,
			order: 'latest',
			page: 2,
			per_page: 50,
		});
		expect(sent()).toEqual({
			method: 'GET',
			address: 'https://pixabay.com/api/',
			query: {
				q: 'gelbe Blumen & more',
				lang: 'de',
				image_type: 'photo',
				orientation: 'horizontal',
				category: 'nature',
				min_width: '1920',
				min_height: '1080',
				colors: 'yellow,green',
				editors_choice: 'true',
				safesearch: 'true',
				order: 'latest',
				page: '2',
				per_page: '50',
			},
		});
	});

	it('sends only the page size when nothing is asked for', async () => {
		respond(imagePage);
		await Photos.search(ctx, {});
		expect(sent().query).toEqual({ per_page: '20' });
	});

	it.each([
		['landscape', 'horizontal'],
		['portrait', 'vertical'],
		['horizontal', 'horizontal'],
		['vertical', 'vertical'],
		['all', 'all'],
	] as const)('sends orientation %s as %s', async (orientation, wire) => {
		respond(imagePage);
		await Photos.search(ctx, { orientation });
		expect(sent().query.orientation).toBe(wire);
	});

	it('takes one colour as well as a list', async () => {
		respond(imagePage);
		await Photos.search(ctx, { color: 'red' });
		expect(sent().query.colors).toBe('red');
	});
});

describe('videos.search', () => {
	it('sends the filters to the videos address', async () => {
		respond(videoPage);
		await Videos.search(ctx, {
			query: 'ocean waves',
			video_type: 'film',
			min_width: 1920,
			per_page: 3,
		});
		expect(sent()).toEqual({
			method: 'GET',
			address: 'https://pixabay.com/api/videos/',
			query: {
				q: 'ocean waves',
				video_type: 'film',
				min_width: '1920',
				per_page: '3',
			},
		});
	});
});

describe('lookups by id', () => {
	it('photos.get asks for the id and nothing else', async () => {
		respond(imagePage);
		await Photos.get(ctx, { photoId: 195893 });
		expect(sent()).toEqual({
			method: 'GET',
			address: 'https://pixabay.com/api/',
			query: { id: '195893' },
		});
	});

	it('videos.get asks for the id and nothing else', async () => {
		respond(videoPage);
		await Videos.get(ctx, { videoId: 125 });
		expect(sent()).toEqual({
			method: 'GET',
			address: 'https://pixabay.com/api/videos/',
			query: { id: '125' },
		});
	});

	it('says so when an answer holds no result', async () => {
		respond({ total: 0, totalHits: 0, hits: [] });
		await expect(Photos.get(ctx, { photoId: 9 })).rejects.toThrow(
			'there is no image 9',
		);
		respond({ total: 0, totalHits: 0, hits: [] });
		await expect(Videos.get(ctx, { videoId: 9 })).rejects.toThrow(
			'there is no video 9',
		);
	});
});

describe('what is logged', () => {
	it('counts and ids, not the search, a link or the key', async () => {
		respond(imagePage);
		await Photos.search(ctx, { query: 'private search probe' });
		respond(videoPage);
		await Videos.get(ctx, { videoId: 125 });
		expect(mockLog.mock.calls.map(([, name, data]) => [name, data])).toEqual([
			['pixabay.photos.search', { count: 1, total: 4692 }],
			['pixabay.videos.get', { videoId: 125 }],
		]);
	});
});

describe("the words under Pixabay's own name, q", () => {
	// never: an input the types refuse on purpose, as an agent's script is not
	// type checked.
	const untyped = (input: Record<string, unknown>) => input as never;

	it.each([
		['photos', Photos.search, imagePage],
		['videos', Videos.search, videoPage],
	] as const)(
		'sends the same %s request as query does',
		async (_, search, page) => {
			const asked = [];
			for (const words of [{ query: 'ocean waves' }, { q: 'ocean waves' }]) {
				fetchMock.mockClear();
				respond(page);
				await search(ctx, untyped({ ...words, per_page: 5 }));
				asked.push(sent());
			}
			expect(asked[1]).toEqual(asked[0]);
			expect(asked[1]?.query).toMatchObject({
				q: 'ocean waves',
				per_page: '5',
			});
		},
	);

	it('still refuses both at once, and a name it does not know', async () => {
		for (const input of [{ q: 'a', query: 'b' }, { search: 'a' }])
			await expect(Photos.search(ctx, untyped(input))).rejects.toThrow(
				/Unrecognized key/,
			);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});
