import { createCorsair } from 'corsair/core';
import type { TikTokVideoFile } from './endpoints/video-upload';
import {
	readVideo,
	refuseDirectPost,
	sendVideo,
	uploadSource,
} from './endpoints/video-upload';
import { errorHandlers } from './error-handlers';
import { tiktok } from './index';

const UPLOAD_URL =
	'https://open-upload.tiktokapis.com/video/?upload_id=67890&upload_token=Xza123';

type Put = { url: string; headers: Headers; bytes: Uint8Array };

/** Answers the init call and records every PUT; `statuses` are the PUTs' answers. */
function fakeTikTok(statuses: number[] = [], uploadUrl = UPLOAD_URL) {
	// `unknown` because the sent body differs per operation; each test checks its own.
	const inits: { url: string; body: unknown }[] = [];
	const puts: Put[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		if (init?.method !== 'PUT') {
			inits.push({ url: String(input), body: JSON.parse(String(init?.body)) });
			return Response.json({
				data: { publish_id: 'v_inbox_file~v2.1', upload_url: uploadUrl },
				error: { code: 'ok', message: '', log_id: '1' },
			});
		}
		puts.push({
			url: String(input),
			headers: new Headers(init.headers),
			bytes: new Uint8Array(await (init.body as Blob).arrayBuffer()),
		});
		return new Response(null, { status: statuses[puts.length - 1] ?? 201 });
	});
	return { inits, puts };
}

const api = () =>
	createCorsair({ plugins: [tiktok({ key: 'act.example' })] }).tiktok.api;

const bytes = new Uint8Array([0, 0, 0, 24, 102, 116, 121, 112]);
const video = {
	base64: Buffer.from(bytes).toString('base64'),
	contentType: 'video/mp4',
};

function file(size: number): TikTokVideoFile {
	return { bytes: new Uint8Array(size), contentType: 'video/mp4' };
}

afterEach(() => jest.restoreAllMocks());

describe('videos.upload with a file', () => {
	it('announces the file, uploads its bytes and keeps the upload link out of the answer', async () => {
		const { inits, puts } = fakeTikTok();
		const answer = await api().videos.upload({ video });
		expect(inits).toEqual([
			{
				url: 'https://open.tiktokapis.com/v2/post/publish/inbox/video/init/',
				body: {
					source_info: {
						source: 'FILE_UPLOAD',
						video_size: 8,
						chunk_size: 8,
						total_chunk_count: 1,
					},
				},
			},
		]);
		expect(puts).toHaveLength(1);
		expect(puts[0]?.url).toBe(UPLOAD_URL);
		expect(puts[0]?.bytes).toEqual(bytes);
		expect(puts[0]?.headers.get('content-type')).toBe('video/mp4');
		expect(puts[0]?.headers.get('content-range')).toBe('bytes 0-7/8');
		// The upload link has its own token: the user's never goes with it.
		expect(puts[0]?.headers.get('authorization')).toBeNull();
		expect(answer.data).toEqual({ publish_id: 'v_inbox_file~v2.1' });
	});

	it('uploads for a direct post too, next to its post_info', async () => {
		const { inits, puts } = fakeTikTok();
		await api().videos.post({
			video,
			post_info: { privacy_level: 'SELF_ONLY' },
		});
		expect(inits[0]?.body).toMatchObject({
			post_info: { privacy_level: 'SELF_ONLY' },
			source_info: { source: 'FILE_UPLOAD', video_size: 8 },
		});
		expect(inits[0]?.body).not.toHaveProperty('video');
		expect(puts).toHaveLength(1);
	});

	it('refuses both video and source_info, and neither, before calling TikTok', async () => {
		const { inits } = fakeTikTok();
		await expect(
			api().videos.upload({
				video,
				source_info: { source: 'PULL_FROM_URL', video_url: 'https://x.com/a' },
			}),
		).rejects.toThrow('pass video or source_info, not both');
		await expect(api().videos.upload({})).rejects.toThrow('at least one of');
		expect(inits).toHaveLength(0);
	});

	it('still hands back the upload link when the caller uploads', async () => {
		const { puts } = fakeTikTok();
		const answer = await api().videos.upload({
			source_info: {
				source: 'FILE_UPLOAD',
				video_size: 8,
				chunk_size: 8,
				total_chunk_count: 1,
			},
		});
		expect(answer.data?.upload_url).toBe(UPLOAD_URL);
		expect(puts).toHaveLength(0);
	});

	it('uploads to the host TikTok gives a US account', async () => {
		const usUrl =
			'https://open-upload.tiktokapis.us/upload?upload_id=1&upload_token=2';
		const { puts } = fakeTikTok([], usUrl);
		await api().videos.upload({ video });
		expect(puts.map((put) => put.url)).toEqual([usUrl]);
	});

	it.each([
		'https://tiktokapis.com.evil.test/video/',
		'https://eviltiktokapis.com/video/',
		'http://open-upload.tiktokapis.com/video/',
	])('sends nothing to %s', async (uploadUrl) => {
		const { puts } = fakeTikTok([], uploadUrl);
		await expect(api().videos.upload({ video })).rejects.toThrow('not its own');
		expect(puts).toHaveLength(0);
	});
});

describe('chunks', () => {
	it('sends up to 60 MB whole, and more in TikTok-sized chunks', () => {
		expect(uploadSource(file(60_000_000))).toMatchObject({
			chunk_size: 60_000_000,
			total_chunk_count: 1,
		});
		// Rounded down: the last chunk also takes the rest.
		expect(uploadSource(file(70_000_001))).toMatchObject({
			chunk_size: 30_000_000,
			total_chunk_count: 2,
		});
	});

	it('refuses an empty file, which a link can answer with', () => {
		expect(() => uploadSource(file(0))).toThrow('The video file is empty');
	});

	it('covers every byte once, in order', async () => {
		const { puts } = fakeTikTok([206, 201]);
		const big = file(70_000_001);
		await sendVideo(UPLOAD_URL, big, uploadSource(big));
		expect(puts.map((put) => put.headers.get('content-range'))).toEqual([
			'bytes 0-29999999/70000001',
			'bytes 30000000-70000000/70000001',
		]);
		expect(puts.map((put) => put.bytes.byteLength)).toEqual([
			30_000_000, 40_000_001,
		]);
	});

	it('sends a chunk again after a 5xx, once', async () => {
		const small = file(8);
		const retried = fakeTikTok([503, 201]);
		await sendVideo(UPLOAD_URL, small, uploadSource(small));
		expect(retried.puts).toHaveLength(2);
		jest.restoreAllMocks();
		const failing = fakeTikTok([503, 503]);
		await expect(
			sendVideo(UPLOAD_URL, small, uploadSource(small)),
		).rejects.toThrow('HTTP 503');
		expect(failing.puts).toHaveLength(2);
	});

	it('reports a 429 as a rate limit', async () => {
		fakeTikTok([429]);
		const small = file(8);
		const error = await sendVideo(UPLOAD_URL, small, uploadSource(small)).catch(
			(caught: Error) => caught,
		);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error as Error)).toBe(true);
	});

	it('never quotes the upload link in an error', async () => {
		fakeTikTok([403]);
		const small = file(8);
		const error = await sendVideo(UPLOAD_URL, small, uploadSource(small)).catch(
			(caught: Error) => caught,
		);
		expect(String(error)).toContain('HTTP 403');
		expect(String(error)).not.toContain('Xza123');
	});
});

describe('the file type', () => {
	const base64 = video.base64;
	it.each([
		[{ base64, contentType: 'video/quicktime' }, 'video/quicktime'],
		[{ base64, filename: 'clip.MOV' }, 'video/quicktime'],
		[{ base64, filename: 'clip.webm' }, 'video/webm'],
	])('reads %j as %s', async (input, contentType) => {
		await expect(readVideo(input)).resolves.toMatchObject({ contentType });
	});

	it('refuses a file that is not a video TikTok takes', async () => {
		for (const input of [
			{ base64 },
			{ base64, contentType: 'text/html', filename: 'clip.mp4' },
			{ base64, filename: 'clip.constructor' },
		]) {
			await expect(readVideo(input)).rejects.toThrow('MP4, MOV and WebM');
		}
	});
});

describe('direct posting on a Corsair sign-in', () => {
	const ctx = (authType: 'managed' | 'oauth_2') => ({ options: { authType } });

	it('points to a draft instead of asking for a new sign-in', () => {
		for (const [id, input] of [
			['videos.post', {}],
			['creatorInfo.get', {}],
			['photos.post', { post_mode: 'DIRECT_POST' }],
		] as const) {
			expect(() => refuseDirectPost(ctx('managed'), id, input)).toThrow(
				'videos.upload',
			);
			expect(() => refuseDirectPost(ctx('oauth_2'), id, input)).not.toThrow();
		}
		expect(() =>
			refuseDirectPost(ctx('managed'), 'photos.post', {
				post_mode: 'MEDIA_UPLOAD',
			}),
		).not.toThrow();
		expect(() =>
			refuseDirectPost(ctx('managed'), 'videos.upload', {}),
		).not.toThrow();
	});
});
