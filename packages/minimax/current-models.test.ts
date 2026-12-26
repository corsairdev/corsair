import { makeMinimaxRequest } from './client';
import type { MinimaxEndpointInputs } from './endpoints/types';
import { MinimaxEndpointInputSchemas } from './endpoints/types';
import type { MinimaxContext } from './index';
import { minimax } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

const { chat, files, image, speech } = minimax({}).endpoints ?? {};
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

	it('takes every H3 video model, 1080P and a silent video', () => {
		for (const model of [
			'MiniMax-H3',
			'MiniMax-H3-Highspeed',
			'MiniMax-H3-Lite',
			'MiniMax-H3-Max',
			'MiniMax-H3-Max-Turbo',
			'MiniMax-H3-MG',
			'MiniMax-H3-NC',
		])
			expect(
				accepts('videoGenerateV2', {
					model,
					content: [{ type: 'text', text: 'a fox' }],
					resolution: '1080P',
					duration: 5,
					ratio: '16:9',
					generate_audio: false,
				}),
			).toBe(true);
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

	it('reports a refusal that comes in place of a file', async () => {
		fetchMock.mockResolvedValue(
			Response.json({
				base_resp: { status_code: 2013, status_msg: 'invalid params' },
			}),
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
