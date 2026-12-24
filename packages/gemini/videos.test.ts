import type { EndpointJob } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import type { z } from 'zod';
import {
	GeminiEndpointInputSchemas,
	GeminiEndpointOutputSchemas,
	VIDEO_OPERATION_STATES,
} from './endpoints/types';
import { videoState } from './endpoints/videos';
import { gemini, geminiEndpointSchemas } from './index';
import { INTERACTION_STATUSES } from './schema/interactions';
import { geminiWith } from './test-utils';

const ID = 'v1_abc';
const video = Buffer.from([0x00, 0x00, 0x00, 0x18, 0x66, 0x74, 0xff]);
const running = { id: ID, status: 'in_progress' };
const withVideo = (content: Record<string, string>) => ({
	id: ID,
	status: 'completed',
	steps: [
		{ type: 'user_input', content: [{ type: 'video', uri: 'mine' }] },
		{
			type: 'model_output',
			content: [{ type: 'video', mime_type: 'video/mp4', ...content }],
		},
	],
});
const finished = withVideo({ data: video.toString('base64') });

afterEach(() => jest.restoreAllMocks());

describe('videos.generateVideos', () => {
	it('starts a render at Google and returns its id', async () => {
		const { api, sent } = geminiWith(() => running);
		const out = await api.videos.generateVideos({
			prompt: 'A marble',
			images: [{ base64: 'iVBORw==', contentType: 'image/png' }],
			durationSeconds: 5,
			resolution: '1080p',
			aspectRatio: '9:16',
			task: 'image_to_video',
		});
		expect(sent[0]).toMatchObject({
			method: 'POST',
			path: '/v1beta/interactions',
		});
		expect(sent[0]?.body).toEqual({
			model: 'gemini-omni-1.2-flash',
			input: [
				{ type: 'image', mime_type: 'image/png', data: 'iVBORw==' },
				{ type: 'text', text: 'A marble' },
			],
			background: true,
			store: true,
			response_format: {
				type: 'video',
				delivery: 'uri',
				aspect_ratio: '9:16',
				resolution: '1080p',
				duration: '5s',
			},
			generation_config: { video_config: { task: 'image_to_video' } },
		});
		expect(out).toMatchObject({ interactionId: ID, state: 'RUNNING' });
	});

	it('edits an earlier video, or an uploaded one', async () => {
		const { api, sent } = geminiWith(() => running);
		await api.videos.generateVideos({
			prompt: 'Make it night',
			previousInteractionId: 'v1_old',
		});
		await api.videos.generateVideos({
			prompt: 'Go on',
			videoUri: 'https://g/f',
		});
		expect(sent[0]?.body).toMatchObject({ previous_interaction_id: 'v1_old' });
		expect(sent[1]?.body).toMatchObject({
			input: [
				{ type: 'video', uri: 'https://g/f' },
				{ type: 'text', text: 'Go on' },
			],
		});
	});

	it('refuses a length Google would', () => {
		const { generateVideos } = GeminiEndpointInputSchemas;
		for (const durationSeconds of [2, 4.5, 16]) {
			expect(
				generateVideos.safeParse({ prompt: 'x', durationSeconds }).success,
			).toBe(false);
		}
	});
});

describe('videos.getVideosOperation', () => {
	it('says where it stands without the video bytes', async () => {
		const { api } = geminiWith(() => finished);
		const out = await api.videos.getVideosOperation({ interactionId: ID });
		expect(out).toMatchObject({ interactionId: ID, state: 'SUCCEEDED' });
		expect(JSON.stringify(out)).not.toContain(video.toString('base64'));
		GeminiEndpointOutputSchemas.getVideosOperation.parse(out);
	});
});

describe('videos.waitForVideo', () => {
	const input = { interactionId: ID, pollIntervalMs: 5, timeoutMs: 1_000 };

	it('polls until the video is there and returns it as a file', async () => {
		const { api, sent } = geminiWith((_s, count) =>
			count < 3 ? running : finished,
		);
		const out = await api.videos.waitForVideo(input);
		expect(sent).toHaveLength(3);
		expect(out).toEqual({
			interactionId: ID,
			done: true,
			data: {
				video_file: {
					mimeType: 'video/mp4',
					contentType: 'video/mp4',
					byteLength: video.byteLength,
					filename: 'video.mp4',
					contentBase64: video.toString('base64'),
				},
			},
		});
		GeminiEndpointOutputSchemas.waitForVideo.parse(out);
	});

	it('downloads a video given as a uri once the file is ready', async () => {
		const { api, sent } = geminiWith((s, count) => {
			if (s.path.includes('interactions'))
				return withVideo({
					// The host is ignored: only the file id is read from it.
					uri: 'https://evil.test/v1beta/files/f-1:download?alt=media',
				});
			if (s.path.includes(':download'))
				return new Response(video, {
					headers: { 'content-type': 'video/mp4' },
				});
			return { name: 'files/f-1', state: count < 3 ? 'PROCESSING' : 'ACTIVE' };
		});
		const out = await api.videos.waitForVideo(input);
		expect(sent.map((s) => s.path)).toEqual([
			'/v1beta/interactions/v1_abc',
			'/v1beta/files/f-1',
			'/v1beta/files/f-1',
			'/v1beta/files/f-1:download?alt=media',
		]);
		expect(out.data?.video_file?.contentBase64).toBe(video.toString('base64'));
	});

	it('stops asking once the time is up', async () => {
		const { api, sent } = geminiWith(() => running);
		await api.videos.waitForVideo({
			interactionId: ID,
			pollIntervalMs: 1,
			timeoutMs: 40,
		});
		// One request may already be on its way when the time runs out.
		await new Promise((resolve) => setTimeout(resolve, 20));
		const asked = sent.length;
		await new Promise((resolve) => setTimeout(resolve, 60));
		expect(sent).toHaveLength(asked);
	});

	it('gives up in time while core waits to retry a 429', async () => {
		const { api } = geminiWith((s) =>
			s.path.includes('interactions')
				? withVideo({ uri: 'files/f-1:download' })
				: Response.json(
						{ error: { message: 'slow down' } },
						{ status: 429, headers: { 'retry-after': '2' } },
					),
		);
		const started = Date.now();
		expect(await api.videos.waitForVideo({ ...input, timeoutMs: 60 })).toEqual({
			interactionId: ID,
			done: false,
		});
		expect(Date.now() - started).toBeLessThan(1_000);
	});

	it('ends with an error when the video file failed or is gone', async () => {
		for (const file of [
			{ name: 'files/f-1', state: 'FAILED' },
			Response.json({ error: { message: 'no such file' } }, { status: 403 }),
		]) {
			const { api } = geminiWith((s) =>
				s.path.includes('interactions')
					? withVideo({ uri: 'files/f-1:download' })
					: file,
			);
			expect(await api.videos.waitForVideo(input)).toMatchObject({
				interactionId: ID,
				done: true,
				error: { code: 'FILE_UNAVAILABLE' },
			});
			jest.restoreAllMocks();
		}
	});

	it('keeps a video over 700 KB inline for a caller without a host', async () => {
		const big = Buffer.alloc(1_000_000, 9);
		const { api } = geminiWith(() =>
			withVideo({ data: big.toString('base64') }),
		);
		const file = (await api.videos.waitForVideo(input)).data?.video_file;
		expect(file?.contentOmitted).toBeUndefined();
		expect(Buffer.from(file?.contentBase64 ?? '', 'base64').equals(big)).toBe(
			true,
		);
	});

	it('gives up in time when a request hangs, so the wait can go on later', async () => {
		jest.spyOn(console, 'warn').mockImplementation(() => undefined);
		jest.spyOn(globalThis, 'fetch').mockImplementation(
			(_url, init) =>
				new Promise((_resolve, reject) => {
					init?.signal?.addEventListener('abort', () =>
						reject(init.signal?.reason),
					);
				}),
		);
		const { api } = createCorsair({ plugins: [gemini({ key: 'k' })] }).gemini;
		const started = Date.now();
		expect(await api.videos.waitForVideo({ ...input, timeoutMs: 50 })).toEqual({
			interactionId: ID,
			done: false,
		});
		expect(Date.now() - started).toBeLessThan(2_000);
	});

	it('gives up in time when a reply starts and then stalls', async () => {
		const stalled = (signal?: AbortSignal | null) =>
			new Response(
				new ReadableStream({
					start(controller) {
						controller.enqueue(new TextEncoder().encode('{"state":'));
						signal?.addEventListener('abort', () =>
							controller.error(signal.reason),
						);
					},
				}),
				{ headers: { 'content-type': 'application/json' } },
			);
		for (const stallsOn of ['/interactions/', '/files/']) {
			jest.spyOn(console, 'warn').mockImplementation(() => undefined);
			jest
				.spyOn(globalThis, 'fetch')
				.mockImplementation(async (url, init) =>
					String(url).includes(stallsOn)
						? stalled(init?.signal)
						: Response.json(withVideo({ uri: 'files/f-1:download' })),
				);
			const { api } = createCorsair({ plugins: [gemini({ key: 'k' })] }).gemini;
			expect(
				await api.videos.waitForVideo({ ...input, timeoutMs: 80 }),
			).toEqual({ interactionId: ID, done: false });
			jest.restoreAllMocks();
		}
	});

	it('gives up with done false, and says why a generation failed', async () => {
		const slow = geminiWith(() => running);
		expect(
			await slow.api.videos.waitForVideo({ ...input, timeoutMs: 12 }),
		).toEqual({ interactionId: ID, done: false });
		jest.restoreAllMocks();

		const failed = geminiWith(() => ({
			id: ID,
			status: 'failed',
			errors: [{ code: 'RESOURCE_EXHAUSTED', message: 'daily limit' }],
		}));
		expect(await failed.api.videos.waitForVideo(input)).toEqual({
			interactionId: ID,
			done: true,
			error: { code: 'RESOURCE_EXHAUSTED', message: 'daily limit' },
		});
		jest.restoreAllMocks();

		const refused = geminiWith(() => ({
			id: ID,
			status: 'completed',
			steps: [
				{
					type: 'model_output',
					content: [{ type: 'text', text: "I can't make that." }],
				},
			],
		}));
		expect(await refused.api.videos.waitForVideo(input)).toMatchObject({
			done: true,
			error: { message: "I can't make that." },
		});
	});
});

describe('the video job', () => {
	const meta = gemini().endpointMeta as Record<
		string,
		{ job?: EndpointJob } | undefined
	>;
	const jobs = Object.entries(meta).filter((entry) => entry[1]?.job);

	it('is declared on the operation that starts a render, and reads back', () => {
		expect(jobs.map(([op]) => op)).toEqual(['videos.generateVideos']);
		const job = jobs[0]?.[1]?.job as EndpointJob;
		const outputs = GeminiEndpointOutputSchemas;
		expect(outputs.generateVideos.shape).toHaveProperty(job.idPath);
		expect(outputs.getVideosOperation.shape).toHaveProperty(
			job.status.statusPath,
		);
		for (const { op, idArg } of [job.status, job.cancel!]) {
			const { input } =
				geminiEndpointSchemas[op as keyof typeof geminiEndpointSchemas];
			expect((input as z.ZodObject).safeParse({ [idArg]: ID }).success).toBe(
				true,
			);
		}
		// A state neither list holds would read as "still running" forever.
		expect(
			VIDEO_OPERATION_STATES.filter(
				(s) => !job.status.done.includes(s) && !job.status.failed.includes(s),
			),
		).toEqual(['RUNNING']);
	});

	it('ends on every status except in_progress', () => {
		const states = INTERACTION_STATUSES.map((status) => [
			status,
			videoState({ status }),
		]);
		expect(states.filter(([, state]) => state !== 'FAILED')).toEqual([
			['in_progress', 'RUNNING'],
		]);
		expect(videoState(finished)).toBe('SUCCEEDED');
	});
});
