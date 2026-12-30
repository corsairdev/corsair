import { Photos, Videos } from './endpoints';
import { profileUrl } from './endpoints/shape';
import {
	documentedImage,
	image,
	imagePage,
	video,
	videoPage,
} from './test-fixtures';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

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

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch').mockImplementation(() => {
		throw new Error('unmocked fetch in a unit test');
	});
});
afterEach(() => fetchMock.mockRestore());

describe('images', () => {
	it('carry the creator, their profile and the page, under the Pexels names', async () => {
		respond(imagePage);
		const page = await Photos.search(ctx, { query: 'flower' });
		expect(page.photos[0]).toEqual({
			id: 195893,
			type: 'photo',
			width: 4000,
			height: 2250,
			file_size: 4731420,
			url: 'https://pixabay.com/en/blossom-bloom-flower-195893/',
			photographer: 'Josch13',
			photographer_url: 'https://pixabay.com/users/Josch13-48777/',
			photographer_id: 48777,
			alt: 'Close-up of a yellow blossom.',
			tags: ['blossom', 'bloom', 'flower'],
			src: {
				large: image.largeImageURL,
				medium: image.webformatURL,
				tiny: image.previewURL,
			},
			views: 7671,
			downloads: 6439,
			likes: 5,
			comments: 2,
			is_ai_generated: false,
			no_ai_training: false,
		});
	});

	it('the documented answer of an approved account has the larger sizes', async () => {
		respond({ ...imagePage, hits: [documentedImage] });
		const photo = await Photos.get(ctx, { photoId: 195893 });
		expect(photo.src.original).toBe(documentedImage.imageURL);
		expect(photo.src.full_hd).toBe(documentedImage.fullHDURL);
		expect(photo.alt).toBeUndefined();
	});

	it('a vector graphic keeps its type and its file', async () => {
		const vectorURL = 'https://pixabay.com/get/abc.svg';
		respond({
			...imagePage,
			hits: [{ ...image, type: 'vector/svg', vectorURL }],
		});
		const photo = await Photos.get(ctx, { photoId: 195893 });
		expect(photo.type).toBe('vector/svg');
		expect(photo.src.vector).toBe(vectorURL);
	});

	it('an image by a deleted account still reads', async () => {
		respond({ ...imagePage, hits: [{ ...image, user: '', user_id: 0 }] });
		const photo = await Photos.get(ctx, { photoId: 195893 });
		expect(photo.photographer_url).toBeUndefined();
	});
});

describe('videos', () => {
	it('carry the creator, their profile, the page and every file', async () => {
		respond(videoPage);
		const got = await Videos.get(ctx, { videoId: 125 });
		expect(got).toMatchObject({
			id: 125,
			type: 'film',
			width: 1920,
			height: 1080,
			url: 'https://pixabay.com/videos/id-125/',
			image: video.videos.large.thumbnail,
			duration: 12,
			tags: ['flowers', 'yellow', 'blossom'],
			user: {
				id: 1281706,
				name: 'Coverr-Free-Footage',
				url: 'https://pixabay.com/users/Coverr-Free-Footage-1281706/',
			},
		});
		expect(got.video_files.map((f) => [f.quality, f.width, f.size])).toEqual([
			['large', 1920, 6615235],
			['medium', 1280, 3562083],
			['small', 640, 1030736],
			['tiny', 480, 426799],
		]);
	});

	it('leave out the large file Pixabay sends empty, and measure the next', async () => {
		const empty = { url: '', width: 0, height: 0, size: 0, thumbnail: '' };
		respond({
			...videoPage,
			hits: [{ ...video, videos: { ...video.videos, large: empty } }],
		});
		const got = await Videos.get(ctx, { videoId: 125 });
		expect(got.video_files.map((f) => f.quality)).toEqual([
			'medium',
			'small',
			'tiny',
		]);
		expect(got.width).toBe(1280);
		expect(got.image).toBe(video.videos.medium.thumbnail);
	});
});

describe('paging', () => {
	const next = async (total: number, page?: number, per_page?: number) => {
		respond({ ...imagePage, total: 4692, totalHits: total });
		return (await Photos.search(ctx, { page, per_page })).next_page;
	};

	it('says what was found and how much of it can be reached', async () => {
		respond(imagePage);
		expect(await Photos.search(ctx, { page: 2, per_page: 50 })).toMatchObject({
			page: 2,
			per_page: 50,
			total_results: 4692,
			reachable_results: 500,
			next_page: 3,
		});
	});

	it('ends where Pixabay stops answering', async () => {
		expect(await next(500, 1)).toBe(2);
		expect(await next(500, 25)).toBeNull();
		// Page 3 of 200 answers live; page 4 is "out of valid range".
		expect(await next(500, 2, 200)).toBe(3);
		expect(await next(500, 3, 200)).toBeNull();
		expect(await next(0)).toBeNull();
		expect(await next(20)).toBeNull();
		expect(await next(21)).toBe(2);
	});

	it('works the same for videos', async () => {
		respond(videoPage);
		expect(await Videos.search(ctx, { page: 1 })).toMatchObject({
			total_results: 42,
			next_page: 2,
		});
	});
});

describe('a malformed answer', () => {
	it.each([
		['no hits', { total: 1, totalHits: 1 }],
		['a hit without an id', { ...imagePage, hits: [{ pageURL: 'x' }] }],
		['a list', []],
	])('is refused: %s', async (_, body) => {
		respond(body);
		await expect(Photos.search(ctx, {})).rejects.toThrow();
	});
});

describe('profileUrl', () => {
	it('is built as Pixabay documents it, and escaped', () => {
		expect(profileUrl('blizniak', 817)).toBe(
			'https://pixabay.com/users/blizniak-817/',
		);
		expect(profileUrl('a/b ü', 1)).toBe(
			'https://pixabay.com/users/a%2Fb%20%C3%BC-1/',
		);
		expect(profileUrl(null, 1)).toBeUndefined();
	});
});
