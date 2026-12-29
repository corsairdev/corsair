import { downloadPublicFile } from 'corsair/http';
import { Photos, Videos } from './endpoints';
import { MAX_FILE_BYTES } from './endpoints/file';
import { pickVideoFiles } from './endpoints/videos';
import { photo, video } from './test-fixtures';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));
jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

const mockDownload = jest.mocked(downloadPublicFile);
const ctx = { key: 'px-test-key', options: {} } as never;
let fetchMock: jest.SpyInstance;

// unknown: response bodies are arbitrary JSON.
function respond(body: unknown) {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			headers: { 'Content-Type': 'application/json' },
		}),
	);
}

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
	mockDownload.mockReset();
	mockDownload.mockImplementation(async (url) => ({
		bytes: new Uint8Array([1, 2, 3]),
		contentType: url.endsWith('.mp4') ? 'video/mp4' : 'image/jpeg',
		url,
	}));
});
afterEach(() => fetchMock.mockRestore());

describe('photos.download', () => {
	it('downloads the original, with its link and who to credit', async () => {
		respond(photo);
		const file = await Photos.download(ctx, { photoId: photo.id });
		expect(mockDownload).toHaveBeenCalledWith(photo.src.original, {
			maxBytes: MAX_FILE_BYTES,
		});
		expect(file).toEqual({
			contentBase64: 'AQID',
			contentType: 'image/jpeg',
			byteLength: 3,
			filename: 'original.jpeg',
			sourceUrl: photo.src.original,
			photo: {
				id: photo.id,
				url: photo.url,
				creator: photo.photographer,
				creator_url: photo.photographer_url,
				alt: photo.alt,
			},
		});
	});

	it('downloads the size asked for, and leaves the key off the file request', async () => {
		respond(photo);
		await Photos.download(ctx, { photoId: photo.id, size: 'large' });
		expect(mockDownload.mock.calls[0]?.[0]).toBe(photo.src.large);
		expect(JSON.stringify(mockDownload.mock.calls)).not.toContain(
			'px-test-key',
		);
	});

	it('hands over the link when the file is too large', async () => {
		respond(photo);
		mockDownload.mockRejectedValueOnce(
			new Error('The file is larger than the 25 MB limit.'),
		);
		await expect(Photos.download(ctx, { photoId: photo.id })).rejects.toThrow(
			`25 MB limit. Pick a smaller size, or give the link`,
		);
	});

	it('returns the content of a file over 700 KB to a caller with no host', async () => {
		respond(photo);
		mockDownload.mockResolvedValueOnce({
			bytes: new Uint8Array(3_000_000),
			contentType: 'image/jpeg',
			url: photo.src.original,
		});
		const file = await Photos.download(ctx, { photoId: photo.id });
		expect(file.byteLength).toBe(3_000_000);
		expect(file.contentBase64).toHaveLength(4_000_000);
		expect(file.contentOmitted).toBeUndefined();
	});

	it('says so when the photo has no such size', async () => {
		respond({ ...photo, src: { original: photo.src.original } });
		await expect(
			Photos.download(ctx, { photoId: photo.id, size: 'tiny' }),
		).rejects.toThrow('this photo has no tiny file');
		expect(mockDownload).not.toHaveBeenCalled();
	});
});

const MB = 1024 * 1024;
const file = (
	id: number,
	height: number,
	size: number | null,
	quality = 'hd',
) => ({
	id,
	quality,
	width: Math.round((height * 16) / 9),
	height,
	size,
	link: `https://videos.pexels.com/${id}.mp4`,
});

describe('videos.download', () => {
	it('downloads the file with its link and who to credit', async () => {
		respond(video);
		const got = await Videos.download(ctx, { videoId: video.id });
		expect(got.sourceUrl).toBe(video.video_files[0]?.link);
		expect(got.contentType).toBe('video/mp4');
		expect(got.video).toEqual({
			id: video.id,
			url: video.url,
			creator: 'John Roe',
			creator_url: video.user.url,
			duration: 12,
			width: 1920,
			height: 1080,
		});
	});

	it('takes the largest file up to 25 MB', () => {
		const files = [
			file(1, 360, 2 * MB),
			file(2, 2160, 90 * MB),
			file(3, 1080, 15 * MB),
		];
		expect(pickVideoFiles(files)[0]?.id).toBe(3);
	});

	it('takes the file asked for, and names the others when there is none', () => {
		const files = [file(1, 360, 2 * MB), file(2, 1080, 15 * MB)];
		expect(pickVideoFiles(files, 1)[0]?.id).toBe(1);
		expect(() => pickVideoFiles(files, 9)).toThrow(
			'has no file 9. It has 1, 2',
		);
	});

	it('tries the next smaller file when Pexels gives no sizes', async () => {
		respond({
			...video,
			video_files: [
				file(1, 2160, null),
				file(2, 1080, null),
				file(3, 360, null),
			],
		});
		mockDownload.mockRejectedValueOnce(
			new Error('The file is larger than the 25 MB limit.'),
		);
		const got = await Videos.download(ctx, { videoId: video.id });
		expect(got.video.height).toBe(1080);
		expect(mockDownload).toHaveBeenCalledTimes(2);
	});

	it('prefers a sharper file without a size over a smaller one with it', () => {
		const files = [
			file(1, 360, 2 * MB),
			file(2, 1080, null),
			file(3, 2160, 90 * MB),
		];
		expect(pickVideoFiles(files).map((f) => f.id)).toEqual([2, 1]);
	});

	it('does not try another file after a timeout', async () => {
		respond({
			...video,
			video_files: [file(1, 1080, null), file(2, 360, null)],
		});
		mockDownload.mockRejectedValueOnce(new Error('The download timed out.'));
		await expect(Videos.download(ctx, { videoId: video.id })).rejects.toThrow(
			'timed out',
		);
		expect(mockDownload).toHaveBeenCalledTimes(1);
	});

	it('skips playlists and refuses when every file is too large', () => {
		expect(() =>
			pickVideoFiles([file(1, 2160, 90 * MB), file(2, 2160, null, 'hls')]),
		).toThrow('no file up to 25 MB');
	});
});
