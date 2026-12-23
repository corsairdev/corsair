import type { InternalPixabayPlugin } from './index';
import { pixabay } from './index';

// These calls skip the runtime, so there is no database to log events to.
jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

/**
 * Live, read-only: every operation, in 14 calls. PIXABAY_API_KEY is any Pixabay
 * account's key (https://pixabay.com/api/docs/ shows it once you sign in);
 * without it the suite skips, and a skipped run is not a pass. Every answer goes
 * through its output schema, so a wrongly typed field fails here rather than for
 * a caller.
 */
const apiKey = process.env.PIXABAY_API_KEY;
const describeIfKey = apiKey ? describe : describe.skip;

if (!apiKey) {
	console.warn('PIXABAY_API_KEY not set; skipping live tests');
}

describeIfKey('pixabay live', () => {
	const plugin: InternalPixabayPlugin = pixabay({ key: apiKey as string });
	const api = plugin.endpoints!;
	const contextWith = (key: string) => ({ key, options: {} }) as never;
	// The endpoints read the key off the context; a direct call supplies it
	// rather than going through the runtime.
	const ctx = contextWith(apiKey as string);

	const failure = (promise: Promise<object>): Promise<Error | null> =>
		promise.then(
			() => null,
			(error: Error) => error,
		);

	it('searches photos with filters, and pages', async () => {
		const input = {
			query: 'ocean',
			image_type: 'photo',
			orientation: 'landscape',
			min_width: 3000,
			safesearch: true,
			per_page: 3,
		} as const;
		const first = await api.photos.search(ctx, input);
		expect(first.photos).toHaveLength(3);
		for (const photo of first.photos) {
			expect(photo.type).toBe('photo');
			expect(photo.width).toBeGreaterThanOrEqual(3000);
			expect(photo.width).toBeGreaterThan(photo.height as number);
			expect(photo.url).toMatch(/^https:\/\/pixabay\.com\//);
			expect(photo.photographer).toBeTruthy();
			expect(photo.photographer_url).toMatch(
				new RegExp(
					`^https://pixabay\\.com/users/.+-${photo.photographer_id}/$`,
				),
			);
			expect(photo.src.large).toMatch(/^https:/);
			expect(photo.src.tiny).toMatch(/^https:/);
		}
		expect(first).toMatchObject({ reachable_results: 500, next_page: 2 });
		expect(JSON.stringify(first)).not.toContain(apiKey as string);

		const second = await api.photos.search(ctx, { ...input, page: 2 });
		expect(second.photos.map((p) => p.id)).not.toEqual(
			first.photos.map((p) => p.id),
		);
	});

	it('finds vector graphics', async () => {
		const page = await api.photos.search(ctx, {
			query: 'cat',
			image_type: 'vector',
			per_page: 3,
		});
		expect(page.photos.every((p) => p.type?.startsWith('vector'))).toBe(true);
	});

	it('filters by one colour and by several', async () => {
		const total = async (color?: 'red' | ('red' | 'blue')[]) =>
			(await api.photos.search(ctx, { query: 'car', per_page: 3, color }))
				.total_results;
		const [any, red, both] = [
			await total(),
			await total('red'),
			await total(['red', 'blue']),
		];
		console.log(`cars: ${any}, red: ${red}, red and blue: ${both}`);
		expect(red).toBeLessThan(any);
		// A list asks for images with all of its colours.
		expect(both).toBeLessThan(red);
	});

	it('reads one image', async () => {
		const photo = await api.photos.get(ctx, { photoId: 195893 });
		expect(photo).toMatchObject({ id: 195893, photographer: 'Josch13' });
	});

	it('downloads the preview of an image', async () => {
		const file = await api.photos.download(ctx, {
			photoId: 195893,
			size: 'tiny',
		});
		expect(file.contentType).toBe('image/jpeg');
		// A JPEG starts FF D8 FF.
		expect(file.contentBase64?.startsWith('/9j/')).toBe(true);
		expect(file.photo.creator).toBe('Josch13');
	});

	it('downloads the large image, or says Pixabay refused and gives the link', async () => {
		let bytes = 0;
		const refused = await failure(
			api.photos.download(ctx, { photoId: 195893 }).then((file) => {
				bytes = file.byteLength;
				expect(file.contentType).toBe('image/jpeg');
				return file;
			}),
		);
		console.log(
			refused
				? `large image: REFUSED: ${refused.message.slice(0, 90)}`
				: `large image: downloaded, ${bytes} bytes`,
		);
		if (refused) {
			expect(refused.message).toMatch(/browser check|limiting downloads/);
			expect(refused.message).toMatch(/https:\/\/pixabay\.com\/get\//);
		}
	});

	it('searches videos', async () => {
		const page = await api.videos.search(ctx, {
			query: 'waves',
			video_type: 'film',
			per_page: 3,
		});
		expect(page.videos).toHaveLength(3);
		for (const video of page.videos) {
			expect(video.type).toBe('film');
			expect(video.user.name).toBeTruthy();
			expect(video.user.url).toMatch(/^https:\/\/pixabay\.com\/users\//);
			expect(video.video_files.length).toBeGreaterThanOrEqual(3);
		}
		expect(JSON.stringify(page)).not.toContain(apiKey as string);
	});

	it('reads one video and downloads its smallest file', async () => {
		const video = await api.videos.get(ctx, { videoId: 125 });
		const tiny = video.video_files.find((file) => file.quality === 'tiny');
		const file = await api.videos.download(ctx, {
			videoId: 125,
			quality: 'tiny',
		});
		expect(file.contentType).toBe('video/mp4');
		expect(file.sourceUrl).toBe(tiny?.link);
		expect(file.byteLength).toBeGreaterThan(100_000);
		expect(file.video.creator).toBe(video.user.name);
	});

	it('says why a call was refused, without the key', async () => {
		const wrong = '12345678-0123456789abcdef012345678';
		const badKey = await failure(
			api.photos.search(contextWith(wrong), { query: 'x', per_page: 3 }),
		);
		expect(badKey?.message).toMatch(/^Pixabay 400: Invalid API key/);
		expect(badKey?.message).not.toContain(wrong);

		const missing = await failure(
			api.photos.get(ctx, { photoId: 999_999_999 }),
		);
		expect(missing?.message).toContain('Image #999999999 does not exist');
		expect(missing?.message).not.toContain(apiKey as string);
	});
});
