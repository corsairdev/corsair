import type { InternalPexelsPlugin } from './index';
import { pexels } from './index';

// These calls skip the runtime, so there is no database to log events to.
jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

/**
 * Live, read-only: every operation once, about 15 calls against the monthly
 * quota. PEXELS_API_KEY is a Pexels API key (Pexels has paused new ones since
 * 30 September 2026); without it the suite skips, and a skipped run is not a
 * pass. Every answer goes through its output schema, so a wrongly typed field
 * fails here rather than for a caller.
 */
const apiKey = process.env.PEXELS_API_KEY;
const describeIfKey = apiKey ? describe : describe.skip;

if (!apiKey) {
	console.warn('PEXELS_API_KEY not set; skipping live tests');
}

describeIfKey('pexels live', () => {
	const plugin: InternalPexelsPlugin = pexels({ key: apiKey as string });
	const api = plugin.endpoints!;

	// The endpoints read the key off the context; a direct call supplies it
	// rather than going through the runtime.
	const ctx = { key: apiKey as string, options: {} } as never;

	it('searches photos with every filter, and pages', async () => {
		const first = await api.photos.search(ctx, {
			query: 'ocean',
			orientation: 'landscape',
			size: 'large',
			color: 'blue',
			locale: 'en-US',
			per_page: 3,
		});
		expect(first.photos).toHaveLength(3);
		expect(first.photos.every((p) => (p.width ?? 0) > (p.height ?? 0))).toBe(
			true,
		);
		const second = await api.photos.search(ctx, {
			query: 'ocean',
			orientation: 'landscape',
			size: 'large',
			color: 'blue',
			locale: 'en-US',
			per_page: 3,
			page: 2,
		});
		expect(second.photos[0]?.id).not.toBe(first.photos[0]?.id);
	});

	it('filters by colour, by name or hex', async () => {
		const ids = async (color?: string) =>
			(
				await api.photos.search(ctx, { query: 'ocean', per_page: 5, color })
			).photos.map((p) => p.id);
		const [none, red, hex] = await Promise.all([
			ids(),
			ids('red'),
			ids('#ff0000'),
		]);
		expect(red).not.toEqual(none);
		expect(hex).toEqual(red);
	});

	it('searches in another language', async () => {
		const page = await api.photos.search(ctx, {
			query: 'Hund',
			locale: 'de-DE',
			per_page: 1,
		});
		expect(page.photos).toHaveLength(1);
	});

	it('comes back empty past the first 8,000 results', async () => {
		const page = await api.photos.search(ctx, {
			query: 'ocean',
			per_page: 80,
			page: 101,
		});
		expect(page).toMatchObject({ photos: [], total_results: 0 });
	});

	it('reads the curated feed and one photo of it', async () => {
		const page = await api.photos.curated(ctx, { per_page: 1 });
		const id = page.photos[0]?.id as number;
		expect((await api.photos.get(ctx, { photoId: id })).id).toBe(id);
	});

	it('downloads a photo', async () => {
		const file = await api.photos.download(ctx, {
			photoId: 2014422,
			size: 'large',
		});
		expect(file.contentType).toBe('image/jpeg');
		// A JPEG starts FF D8 FF.
		expect(file.contentBase64?.startsWith('/9j/')).toBe(true);
		expect(file.photo.creator).toBeTruthy();
	});

	it('searches videos and reads one', async () => {
		const page = await api.videos.search(ctx, {
			query: 'waves',
			orientation: 'portrait',
			size: 'medium',
			per_page: 1,
		});
		const id = page.videos[0]?.id as number;
		const video = await api.videos.get(ctx, { videoId: id });
		expect(video.video_files?.every((f) => typeof f.size === 'number')).toBe(
			true,
		);
	});

	it('lists popular videos within the duration asked for', async () => {
		const page = await api.videos.popular(ctx, {
			min_width: 1280,
			min_duration: 5,
			max_duration: 20,
			per_page: 3,
		});
		expect(page.videos).toHaveLength(3);
		expect(
			page.videos.every(
				(v) => (v.duration ?? 0) >= 5 && (v.duration ?? 0) <= 20,
			),
		).toBe(true);
	});

	it('downloads the video file asked for', async () => {
		const video = await api.videos.get(ctx, { videoId: 2499611 });
		const smallest = [...(video.video_files ?? [])].sort(
			(a, b) => (a.size ?? 0) - (b.size ?? 0),
		)[0];
		const file = await api.videos.download(ctx, {
			videoId: 2499611,
			videoFileId: smallest?.id as number,
		});
		expect(file.contentType).toBe('video/mp4');
		expect(file.byteLength).toBe(smallest?.size);
	});

	it('lists collections and the media of one', async () => {
		expect(
			Array.isArray(
				(await api.collections.list(ctx, { per_page: 1 })).collections,
			),
		).toBe(true);
		const featured = await api.collections.listFeatured(ctx, { per_page: 1 });
		const collectionId = featured.collections[0]?.id as string;
		const page = await api.collections.listMedia(ctx, {
			collectionId,
			type: 'photos',
			per_page: 2,
		});
		expect(page.id).toBe(collectionId);
		expect(page.media.every((m) => m.type === 'Photo')).toBe(true);
	});

	it('says a photo is not found, without the key in the message', async () => {
		const error = await api.photos.get(ctx, { photoId: 1 }).then(
			() => null,
			(e: Error) => e,
		);
		expect(error?.message).toContain('404');
		expect(error?.message).not.toContain(apiKey as string);
	});
});
