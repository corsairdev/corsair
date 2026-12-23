import { downloadPublicFile } from 'corsair/http';
import { Photos, Videos } from './endpoints';
import { MAX_FILE_BYTES } from './endpoints/file';
import { pickPhotoFiles } from './endpoints/photos';
import { pickVideoFiles } from './endpoints/videos';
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
jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

const mockDownload = jest.mocked(downloadPublicFile);
const API_KEY = '12345678-abcdef0123456789abcdef012';
const ctx = { key: API_KEY, options: {} } as never;
const tooLarge = () => new Error('The file is larger than the 25 MB limit.');
/** What core's downloader throws for an answer that isn't a file. */
const turnedAway = (status: number) =>
	new Error(
		`Could not download the file (${status}). Its URL must be publicly reachable.`,
	);
let fetchMock: jest.SpyInstance;

// unknown: response bodies are arbitrary JSON.
const respond = (body: unknown) =>
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			headers: { 'Content-Type': 'application/json' },
		}),
	);
const links = () => mockDownload.mock.calls.map(([link]) => link);

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch').mockImplementation(() => {
		throw new Error('unmocked fetch in a unit test');
	});
	mockDownload.mockReset();
	mockDownload.mockImplementation(async (url) => ({
		bytes: new Uint8Array([1, 2, 3]),
		contentType: url.endsWith('.mp4') ? 'video/mp4' : 'image/jpeg',
		url,
	}));
});
afterEach(() => fetchMock.mockRestore());

describe('photos.download', () => {
	it('downloads the large image, with its link and who to credit', async () => {
		respond(imagePage);
		const file = await Photos.download(ctx, { photoId: image.id });
		expect(mockDownload).toHaveBeenCalledWith(image.largeImageURL, {
			maxBytes: MAX_FILE_BYTES,
		});
		expect(file).toEqual({
			contentBase64: 'AQID',
			contentType: 'image/jpeg',
			byteLength: 3,
			filename: 'ed6a99fd0a76647_1280.jpg',
			sourceUrl: image.largeImageURL,
			photo: {
				id: image.id,
				url: image.pageURL,
				creator: 'Josch13',
				creator_url: 'https://pixabay.com/users/Josch13-48777/',
				size: 'large',
				alt: image.description,
			},
		});
	});

	it('downloads the original for an approved account, or the next size when it is too large', async () => {
		respond({ ...imagePage, hits: [documentedImage] });
		mockDownload.mockRejectedValueOnce(tooLarge());
		const file = await Photos.download(ctx, { photoId: image.id });
		expect(links()).toEqual([
			documentedImage.imageURL,
			documentedImage.fullHDURL,
		]);
		expect(file.photo.size).toBe('full_hd');
	});

	it('downloads the size asked for, without the key', async () => {
		respond(imagePage);
		await Photos.download(ctx, { photoId: image.id, size: 'tiny' });
		expect(links()).toEqual([image.previewURL]);
		expect(JSON.stringify(mockDownload.mock.calls)).not.toContain(API_KEY);
	});

	it('names the sizes there are when the one asked for is missing', () => {
		expect(() =>
			pickPhotoFiles({ large: 'a', medium: 'b', vector: undefined }, 'vector'),
		).toThrow('no vector file for your account. It has large, medium');
	});

	it.each([
		[403, 'asks for a browser check'],
		[429, 'limiting downloads from this address for now. Try again'],
	])(
		'says why Pixabay turned a server away (%i), and gives the link and the page',
		async (status, reason) => {
			respond(imagePage);
			mockDownload.mockRejectedValueOnce(turnedAway(status));
			const error = await Photos.download(ctx, { photoId: image.id }).then(
				() => null,
				(e: Error) => e,
			);
			expect(error?.message).toContain(reason);
			expect(error?.message).toContain(image.largeImageURL);
			expect(error?.message).toContain(image.pageURL);
			expect(mockDownload).toHaveBeenCalledTimes(1);
		},
	);
});

describe('videos.download', () => {
	it('downloads the largest file, with its link and who to credit', async () => {
		respond(videoPage);
		const file = await Videos.download(ctx, { videoId: video.id });
		expect(file.sourceUrl).toBe(video.videos.large.url);
		expect(file.contentType).toBe('video/mp4');
		expect(file.video).toEqual({
			id: 125,
			url: video.pageURL,
			creator: 'Coverr-Free-Footage',
			creator_url: 'https://pixabay.com/users/Coverr-Free-Footage-1281706/',
			quality: 'large',
			duration: 12,
			width: 1920,
			height: 1080,
		});
	});

	it('gives the link and the page when Pixabay turns a server away', async () => {
		respond(videoPage);
		mockDownload.mockRejectedValueOnce(turnedAway(403));
		await expect(Videos.download(ctx, { videoId: video.id })).rejects.toThrow(
			`A person can open ${video.videos.large.url} in a browser, or download the file from ${video.pageURL}`,
		);
	});

	it('moves to a smaller file when the size Pixabay gave was too low', async () => {
		respond(videoPage);
		mockDownload.mockRejectedValueOnce(tooLarge());
		const file = await Videos.download(ctx, { videoId: video.id });
		expect(file.video.quality).toBe('medium');
	});

	it('does not try another file after a timeout', async () => {
		respond(videoPage);
		mockDownload.mockRejectedValueOnce(new Error('The download timed out.'));
		await expect(Videos.download(ctx, { videoId: video.id })).rejects.toThrow(
			'timed out',
		);
		expect(mockDownload).toHaveBeenCalledTimes(1);
	});

	it('returns the content of a file over 700 KB to a caller with no host', async () => {
		respond(videoPage);
		mockDownload.mockResolvedValueOnce({
			bytes: new Uint8Array(3_000_000),
			contentType: 'video/mp4',
			url: video.videos.large.url,
		});
		const file = await Videos.download(ctx, { videoId: video.id });
		expect(file.contentBase64).toHaveLength(4_000_000);
		expect(file.contentOmitted).toBeUndefined();
	});

	const MB = 1024 * 1024;
	const files = [
		{ quality: 'large' as const, size: 180 * MB, link: 'l' },
		{ quality: 'medium' as const, size: 15 * MB, link: 'm' },
		{ quality: 'tiny' as const, size: 2 * MB, link: 't' },
	];

	it('starts with the largest file up to 25 MB, or takes the one asked for', () => {
		expect(pickVideoFiles(files).map((f) => f.quality)).toEqual([
			'medium',
			'tiny',
		]);
		expect(pickVideoFiles(files, 'large').map((f) => f.link)).toEqual(['l']);
	});

	it('says so when there is no such file or none is small enough', () => {
		expect(() => pickVideoFiles(files, 'small')).toThrow(
			'has no small file. It has large, medium, tiny',
		);
		expect(() => pickVideoFiles(files.slice(0, 1))).toThrow(
			'no file up to 25 MB',
		);
	});
});
