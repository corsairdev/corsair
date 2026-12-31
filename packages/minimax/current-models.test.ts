import { makeMinimaxRequest } from './client';
import type { MinimaxEndpointInputs } from './endpoints/types';
import {
	FilesUploadInputSchema,
	MinimaxEndpointInputSchemas,
} from './endpoints/types';
import type { MinimaxContext } from './index';
import { minimax } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

const { chat, files, image, speech } = minimax({}).endpoints ?? {};
// The endpoints here read only the key; logging, the other user of the context,
// is mocked. A full context would add nothing these tests check.
const ctx = { key: 'test-key', options: {}, db: {} } as MinimaxContext;

const fetchMock = jest.spyOn(globalThis, 'fetch');

/** The one call after the lookup of the key's platform. */
async function sent() {
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	return {
		url: String(url),
		method: init?.method,
		headers: new Headers(init?.headers),
		body: init?.body,
	};
}

beforeEach(async () => {
	fetchMock.mockReset();
	fetchMock.mockResolvedValue(Response.json({ object: 'list', data: [] }));
	await makeMinimaxRequest('/v1/models', 'test-key');
	fetchMock.mockReset();
});

afterAll(() => fetchMock.mockRestore());

const accepts = (name: keyof MinimaxEndpointInputs, input: object) =>
	MinimaxEndpointInputSchemas[name].safeParse(input).success;

describe('current models', () => {
	it.each(['MiniMax-M4', 'MiniMax-M3.1-Flash', 'MiniMax-of-next-year'])(
		'sends %s as the chat model',
		async (model) => {
			fetchMock.mockResolvedValue(Response.json({ id: 'chat-1', model }));
			await chat?.completion(ctx, {
				model,
				messages: [{ role: 'user', content: 'hi' }],
			});
			expect(JSON.parse(String((await sent()).body)).model).toBe(model);
		},
	);

	const video = (model: string, resolution: string, duration = 5) =>
		accepts('videoGenerateV2', {
			model,
			content: [{ type: 'text', text: 'a fox' }],
			resolution,
			duration,
			ratio: '16:9',
			generate_audio: false,
		});

	it.each([
		['MiniMax-H3', '480P 768P 2K'],
		['MiniMax-H3-Highspeed', '480P 768P'],
		['MiniMax-H3-Lite', '480P 768P'],
		['MiniMax-H3-Max', '480P 768P 1080P'],
		['MiniMax-H3-Max-Turbo', '480P 768P 1080P'],
		['MiniMax-H3-MG', '768P 2K'],
		['MiniMax-H3-NC', '480P 768P'],
	])('takes %s at %s only', (model, resolutions) => {
		expect(
			['480P', '768P', '1080P', '2K'].filter((each) => video(model, each)),
		).toEqual(resolutions.split(' '));
	});

	it('takes 4 seconds, except on the Max models', () => {
		expect(video('MiniMax-H3', '768P', 4)).toBe(true);
		expect(video('MiniMax-H3-Max', '768P', 4)).toBe(false);
		expect(video('MiniMax-H3-Max-Turbo', '768P', 4)).toBe(false);
	});

	it('no longer offers the retired free music models', () => {
		expect(accepts('musicGenerate', { model: 'music-3.0' })).toBe(true);
		expect(accepts('musicGenerate', { model: 'music-3.0-free' })).toBe(false);
	});
});

describe('H3 images', () => {
	const made = {
		created: 1,
		data: [
			{ url: 'https://cdn.test/1.jpg', size: '1024x1024' },
			{ error: { code: '1027', message: 'blocked' } },
		],
	};

	it('generates, and returns a failed image next to a made one', async () => {
		fetchMock.mockResolvedValue(Response.json(made));
		const input = {
			model: 'MiniMax-H3-Image',
			prompt: 'a fox',
			area: '1K',
			n: 2,
		} as const;
		await expect(image?.generateH3(ctx, input)).resolves.toEqual(made);
		const call = await sent();
		expect(call.url).toBe('https://api.minimax.io/v1/images/generations');
		expect(JSON.parse(String(call.body))).toEqual(input);
	});

	it('edits images given by link or by uploaded file', async () => {
		fetchMock.mockResolvedValue(Response.json(made));
		const images = [
			{ image_url: 'https://cdn.test/a.png' },
			{ image_url: 'mm_file://478096006066386' },
		];
		await image?.edit(ctx, {
			model: 'MiniMax-H3-Image',
			prompt: 'put them together',
			images,
		});
		const call = await sent();
		expect(call.url).toBe('https://api.minimax.io/v1/images/edits');
		expect(JSON.parse(String(call.body)).images).toEqual(images);
	});

	it('rewrites a prompt', async () => {
		fetchMock.mockResolvedValue(Response.json({ revised_prompt: 'a red fox' }));
		await expect(
			image?.contextIr(ctx, { model: 'MiniMax-H3-Image', prompt: 'a fox' }),
		).resolves.toEqual({ revised_prompt: 'a red fox' });
		expect((await sent()).url).toBe(
			'https://api.minimax.io/v1/h3_image_context_ir',
		);
	});

	it.each([
		[{ size: '2720x1536' }, true],
		[{ size: 'auto', aspect_ratio: '16:9', area: '2K' }, true],
		[{ size: '2720x1536', area: '2K' }, false],
		[{ size: '2720x1536', aspect_ratio: 'auto' }, false],
		[{ size: 'large' }, false],
		[{ size: '1x1' }, false],
		[{ size: '1024x640' }, true],
		[{ size: '1024x639' }, false],
		[{ size: '5000x4000' }, true],
		[{ size: '5000x4001' }, false],
		[{ size: '3000x1000' }, true],
		[{ size: '3001x1000' }, false],
		[{ aspect_ratio: '3:1' }, true],
		[{ aspect_ratio: '1:4' }, false],
		[{ aspect_ratio: '301:300' }, false],
		[{ response_format: 'b64_json', n: 4 }, true],
		[{ response_format: 'b64_json', n: 5 }, false],
		[{ response_format: 'b64_json', n: 10, area: '2K' }, true],
		[{ response_format: 'b64_json', n: 2, output_format: 'png' }, false],
		[{ response_format: 'url', n: 10 }, true],
		[{ prompt: '😀'.repeat(32_000) }, true],
		[{ prompt: 'a'.repeat(32_001) }, false],
		[{ disable_prompt_enhanced: true }, false],
		[{ disable_prompt_enhanced: true, aspect_ratio: 'auto' }, false],
		[{ disable_prompt_enhanced: true, aspect_ratio: '16:9' }, true],
		[{ disable_prompt_enhanced: true, size: '1024x1024' }, true],
	])('checks the size rules before a paid call: %j', (fields, valid) => {
		expect(
			accepts('imageGenerateH3', {
				model: 'MiniMax-H3-Image',
				prompt: 'a fox',
				...fields,
			}),
		).toBe(valid);
	});

	it('refuses streaming, which this plugin cannot read', () => {
		expect(
			accepts('imageGenerateH3', {
				model: 'MiniMax-H3-Image',
				prompt: 'a fox',
				stream: true,
			}),
		).toBe(false);
	});
});

describe('files and recordings', () => {
	const audio = { base64: 'UklGRg==', filename: 'a.wav' };

	it('uploads a file as multipart', async () => {
		const reply = {
			file: { file_id: 478096006066386, purpose: 'voice_clone' },
			base_resp: { status_code: 0 },
		};
		fetchMock.mockResolvedValue(Response.json(reply));
		await expect(
			files?.upload(ctx, { purpose: 'voice_clone', file: audio }),
		).resolves.toEqual(reply);
		const call = await sent();
		expect(call.url).toBe('https://api.minimax.io/v1/files/upload');
		expect(call.headers.get('content-type')).toBeNull();
		expect(call.body).toBeInstanceOf(FormData);
		if (!(call.body instanceof FormData)) return;
		expect(call.body.get('purpose')).toBe('voice_clone');
		expect(call.body.get('file')).toMatchObject({ name: 'a.wav', size: 4 });
	});

	it('does not call an upload without a file_id a success', async () => {
		fetchMock.mockResolvedValue(
			Response.json({ file: {}, base_resp: { status_code: 0 } }),
		);
		await expect(
			files?.upload(ctx, { purpose: 'voice_clone', file: audio }),
		).rejects.toThrow();
	});

	it('lists and deletes every purpose it can upload', () => {
		for (const purpose of FilesUploadInputSchema.shape.purpose.options) {
			expect(accepts('filesList', { purpose })).toBe(true);
			expect(accepts('filesDelete', { purpose, file_id: 1 })).toBe(true);
		}
	});

	it('downloads the bytes of a file', async () => {
		fetchMock.mockResolvedValue(
			new Response(new Uint8Array([0, 255, 1]), {
				headers: { 'Content-Type': 'image/png' },
			}),
		);
		await expect(files?.download(ctx, { file_id: 7 })).resolves.toMatchObject({
			contentBase64: 'AP8B',
			contentType: 'image/png',
		});
		expect((await sent()).url).toBe(
			'https://api.minimax.io/v1/files/retrieve_content?file_id=7',
		);
	});

	it('takes the file_id of video.query, which is text', async () => {
		fetchMock.mockImplementation(async () =>
			Response.json({ file: { file_id: 7 }, file_id: 7 }),
		);
		await files?.retrieve(ctx, { file_id: '478096006066386' });
		await files?.download(ctx, { file_id: '478096006066386' });
		await files?.delete(ctx, {
			file_id: '478096006066386',
			purpose: 'video_generation',
		});
		const [retrieve, download, remove] = fetchMock.mock.calls;
		expect(String(retrieve?.[0])).toContain('?file_id=478096006066386');
		expect(String(download?.[0])).toContain('?file_id=478096006066386');
		expect(JSON.parse(String(remove?.[1]?.body)).file_id).toBe(478096006066386);
	});

	it.each(['', 'abc', '1.5', '99999999999999999999'])(
		'refuses %j as a file_id',
		(file_id) => {
			expect(accepts('filesDownload', { file_id })).toBe(false);
		},
	);

	it('reports a refusal that comes in place of a file', async () => {
		fetchMock.mockResolvedValue(
			Response.json(
				{ base_resp: { status_code: 2013, status_msg: 'invalid params' } },
				{ headers: { 'Content-Type': 'application/JSON' } },
			),
		);
		await expect(files?.download(ctx, { file_id: 7 })).rejects.toMatchObject({
			code: '2013',
		});
	});

	it('returns a stored JSON file as a file', async () => {
		fetchMock.mockResolvedValue(Response.json({ words: [] }));
		await expect(files?.download(ctx, { file_id: 7 })).resolves.toMatchObject({
			contentType: 'application/json',
		});
	});

	it('transcribes a recording, with its language in a header', async () => {
		fetchMock.mockResolvedValue(Response.json({ text: 'hi', duration: 2 }));
		await expect(
			speech?.transcribe(ctx, { file: audio, language: 'en' }),
		).resolves.toEqual({ text: 'hi', duration: 2 });
		const call = await sent();
		expect(call.url).toBe('https://api.minimax.io/v1/speech_to_text');
		expect(call.headers.get('language')).toBe('en');
		if (!(call.body instanceof FormData)) throw new Error('not multipart');
		expect(call.body.get('model')).toBe('asr-1.0');
		expect(call.body.has('timestamp_level')).toBe(false);
	});

	it('returns subtitles, which come as plain text', async () => {
		const srt = '1\n00:00:00,000 --> 00:00:01,000\nhi\n';
		fetchMock.mockResolvedValue(
			new Response(srt, { headers: { 'Content-Type': 'text/plain' } }),
		);
		await expect(
			speech?.transcribe(ctx, { file: audio, response_format: 'srt' }),
		).resolves.toEqual({ text: srt });
	});
});
