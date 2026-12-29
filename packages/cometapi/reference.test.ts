import { createCorsair } from 'corsair/core';
import { errorHandlers } from './error-handlers';
import type { CometApiOperationId } from './index';
import {
	cometapi,
	getCometApiInputSchema,
	getCometApiOutputSchema,
} from './index';
import examples from './response-examples.json';

const api = () =>
	createCorsair({ plugins: [cometapi({ key: 'cometapi-test-key' })] }).cometapi
		.api;
afterEach(() => jest.restoreAllMocks());

it('requests the public catalog without sending the API key', async () => {
	const catalog = {
		success: true,
		page: 0,
		page_size: 0,
		total: 1,
		data: [{ id: 'gpt-6-astra', provider: 'OpenAI' }],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(catalog));
	expect(await api().models.list({})).toEqual(catalog);
	expect(fetch.mock.calls[0]?.[0]).toBe('https://api.cometapi.com/api/models');
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).has('authorization'),
	).toBe(false);
});

it('reads usage with the workspace bearer key and preserves entitlement data', async () => {
	const usage = {
		code: true,
		message: 'ok',
		data: {
			object: 'token_usage',
			name: 'production',
			total_granted: 150000,
			total_used: 50000,
			total_available: 100000,
			unlimited_quota: false,
			model_limits: { 'gpt-4.1': true },
			model_limits_enabled: true,
			expires_at: 0,
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(usage));
	expect(await api().usage.get({})).toEqual(usage);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://api.cometapi.com/api/usage/token/',
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer cometapi-test-key');
});

it('posts a JSON chat completion rather than a model-specific upstream call', async () => {
	const completion = {
		id: 'chatcmpl_682013db',
		object: 'chat.completion',
		model: 'gpt-6-astra',
		choices: [
			{
				index: 0,
				message: {
					role: 'assistant',
					content: 'Rain forms when water vapor condenses.',
				},
				finish_reason: 'stop',
			},
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(completion));
	const output = await api().chat.create({
		model: 'gpt-6-astra',
		messages: [
			{ role: 'user', content: 'Summarize how rain forms in one sentence.' },
		],
	});
	expect(output).toEqual(completion);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.cometapi.com/v1/chat/completions',
		expect.objectContaining({
			method: 'POST',
			body: '{"model":"gpt-6-astra","messages":[{"role":"user","content":"Summarize how rain forms in one sentence."}]}',
		}),
	);
});

it('sends the documented Anthropic protocol header with the CometAPI key', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'msg_682013db',
			type: 'message',
			role: 'assistant',
			content: [{ type: 'text', text: 'Condensation forms clouds.' }],
		}),
	);
	await api().messages.create({
		model: 'claude-sonnet-4-6',
		max_tokens: 120,
		messages: [{ role: 'user', content: 'Explain cloud formation.' }],
	});
	expect(fetch.mock.calls[0]?.[0]).toBe('https://api.cometapi.com/v1/messages');
	const headers = new Headers(fetch.mock.calls[0]?.[1]?.headers);
	expect(headers.get('anthropic-version')).toBe('2023-06-01');
	expect(headers.get('authorization')).toBe('Bearer cometapi-test-key');
});

it('identifies an invalid API key and keeps the provider reason', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: '',
					message: 'invalid token (request id: example-request)',
					type: 'cometapi_error',
				},
			},
			{ status: 401 },
		),
	);
	const error = await api()
		.usage.get({})
		.catch((value: unknown) => value);
	expect(error).toMatchObject({
		status: 401,
		message: expect.stringContaining(
			'invalid token (request id: example-request)',
		),
	});
	expect(errorHandlers.AUTH_ERROR.match(error as Error)).toBe(true);
});

it('uses the documented Kling selection deletion route', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ code: 0, message: 'success' }));
	await api().klingVideos.deleteSelection({
		session_id: 'select_682013db',
		frame_index: 0,
		points: [{ x: 0.25, y: 0.75 }],
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.cometapi.com/kling/v1/videos/multi-elements/delete-selection',
		expect.objectContaining({
			method: 'POST',
			body: '{"session_id":"select_682013db","frame_index":0,"points":[{"x":0.25,"y":0.75}]}',
		}),
	);
});

const responses = examples as [CometApiOperationId, string, unknown][];
it.each(responses)('parses the vendor %s %s example', (id, _, example) => {
	const parsed = getCometApiOutputSchema(id).safeParse(example);
	expect(
		parsed.success
			? []
			: parsed.error.issues.map(({ path, message }) => ({ path, message })),
	).toEqual([]);
});

it.each(['assetGroups.list', 'assets.list'] as const)(
	'normalizes the vendor’s empty %s result to a list',
	(id) => {
		const schema = getCometApiOutputSchema(id);
		expect(schema.parse({ success: true, message: '', data: {} })).toEqual({
			success: true,
			message: '',
			data: [],
		});
		expect(
			schema.safeParse({ success: true, data: { unexpected: true } }).success,
		).toBe(false);
	},
);

it('accepts an embedding returned in the requested base64 encoding', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			object: 'list',
			model: 'text-embedding-3-small',
			data: [{ object: 'embedding', index: 0, embedding: 'AAAAAA==' }],
		}),
	);
	const result = await api().embeddings.create({
		model: 'text-embedding-3-small',
		input: 'hello',
		encoding_format: 'base64',
	});
	expect(result.data?.[0]?.embedding).toBe('AAAAAA==');
});

it('sends a Flux frame file as bytes and a reference URL as text', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 'video_test' }));
	await api().videos.generate({
		model: 'flux-3',
		prompt: 'A quiet cedar forest at sunrise',
		first_frame: {
			filename: 'opening.png',
			contentType: 'image/png',
			base64: 'iVBORw0KGgo=',
		},
		last_frame: 'https://example.com/closing.png',
	});
	const form = fetch.mock.calls[0]?.[1]?.body;
	expect(form).toBeInstanceOf(FormData);
	if (!(form instanceof FormData))
		throw new Error('Expected a multipart Flux request');
	expect(form.get('last_frame')).toBe('https://example.com/closing.png');
	const part = form.get('first_frame');
	expect(part).toBeInstanceOf(File);
	if (!(part instanceof File))
		throw new Error('Expected a binary opening frame');
	expect(part.name).toBe('opening.png');
	expect(new Uint8Array(await part.arrayBuffer())).toEqual(
		new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
	);
});

it('accepts documented free-form chat content parts', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 'chatcmpl_mock' }));
	const messages = [
		{
			role: 'user' as const,
			content: [{ type: 'text', text: 'Summarize this.' }],
		},
	];
	await api().chat.create({
		model: 'gpt-4.1',
		messages,
		logit_bias: { '100': 0.2 },
	});
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toMatchObject({
		messages,
		logit_bias: { '100': 0.2 },
	});
});

it('preserves complete metadata validation locations', async () => {
	const privateField = 'private-customer-reference';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				detail: [
					{
						loc: ['body', 'metadata', privateField],
						msg: 'Invalid metadata key',
						type: 'value_error',
					},
				],
			},
			{ status: 422 },
		),
	);
	await expect(
		api().responses.create({
			model: 'gpt-4.1',
			input: 'Hello',
			metadata: { [privateField]: 'example' },
		}),
	).rejects.toMatchObject({
		status: 422,
		message: `CometApi 422: metadata.${privateField}: Invalid metadata key`,
		body: {
			detail: [
				{
					loc: ['body', 'metadata', privateField],
					msg: 'Invalid metadata key',
					type: 'value_error',
				},
			],
		},
	});
});

it('keeps the schema keywords and missing property from the gateway validation error', async () => {
	const message =
		"Invalid schema for response_format 'receipt': In context=(), 'required' is required to be supplied and to be an array including every key in properties. Missing 'receipt_number'.";
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 'invalid_json_schema',
					type: 'invalid_request_error',
					param: 'response_format',
					message,
				},
				request_id: 'example-request',
			},
			{ status: 400 },
		),
	);
	await expect(
		api().chat.create({
			model: 'gpt-6-astra',
			messages: [{ role: 'user', content: 'Read the receipt.' }],
			response_format: {
				type: 'json_schema',
				json_schema: {
					name: 'receipt',
					strict: true,
					schema: {
						type: 'object',
						properties: { receipt_number: { type: 'string' } },
						required: [],
					},
				},
			},
		}),
	).rejects.toThrow(
		"'required' is required to be supplied and to be an array including every key in properties. Missing 'receipt_number'. (invalid_json_schema) request ID example-request",
	);
});

it('sends Seedance asset IDs, public URLs and local files in the documented multipart representation', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id: 'video_example', status: 'queued' }),
		)
		.mockResolvedValueOnce(
			Response.json({ id: 'video_example_2', status: 'queued' }),
		)
		.mockResolvedValueOnce(
			Response.json({ id: 'asset_example', status: 'active' }),
		);
	const client = api();
	const input = {
		model: 'seedance-2-5' as const,
		prompt: 'A person enters a quiet cedar forest.',
	};
	await client.videos.generateSeedance({
		...input,
		input_reference: 'asset://asset_example',
	});
	await client.videos.generateSeedance({
		...input,
		input_reference: [
			'https://example.com/one.png',
			'https://example.com/two.png',
		],
	});
	await client.assets.upload({
		group_id: 'group_example',
		asset_type: 'image',
		file: {
			base64: 'iVBORw0KGgo=',
			filename: 'source.png',
			contentType: 'image/png',
		},
	});
	expect(fetch.mock.calls.map(([url]) => url)).toEqual([
		'https://api.cometapi.com/v1/videos',
		'https://api.cometapi.com/v1/videos',
		'https://api.cometapi.com/api/asset/assets',
	]);
	const form = (index: number) =>
		fetch.mock.calls[index]?.[1]?.body as FormData;
	expect(form(0).get('input_reference')).toBe('asset://asset_example');
	expect(form(1).getAll('input_reference')).toEqual([
		'https://example.com/one.png',
		'https://example.com/two.png',
	]);
	expect(form(2).get('file')).toMatchObject({
		type: 'image/png',
		name: 'source.png',
	});
});

it('refuses an oversized Flux video frame without submitting a metered request', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const pixel = new Blob([new Uint8Array(20 * 1024 * 1024 + 1)], {
		type: 'image/png',
	});
	await expect(
		api().videos.generate({
			model: 'flux-3',
			prompt: 'Daybreak',
			first_frame: pixel,
		}),
	).rejects.toThrow(/limit|large|bytes/i);
	expect(fetch).not.toHaveBeenCalled();
});

it('keeps subtitle output in the public text field', async () => {
	const subtitle = 'WEBVTT\n\n00:01.000 --> 00:02.000\nExample audio\n';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(subtitle, { headers: { 'content-type': 'text/vtt' } }),
		);
	await expect(
		api().transcriptions.create({
			model: 'whisper-1',
			response_format: 'vtt',
			file: {
				base64: 'SUQz',
				filename: 'sample.mp3',
				contentType: 'audio/mpeg',
			},
		}),
	).resolves.toEqual({ text: subtitle });
});

it('uploads a MiniMax H3 PNG data URI as bytes and sends a HTTPS reference as text', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 'video_1', status: 'queued' }))
		.mockResolvedValueOnce(Response.json({ id: 'video_2', status: 'queued' }));
	const client = api().videos;
	await client.generateMiniMaxH3({
		model: 'minimax-h3',
		prompt: 'Cedar forest',
		first_frame: 'data:image/png;base64,iVBORw0KGgo=',
	});
	await client.generateMiniMaxH3({
		model: 'minimax-h3',
		prompt: 'Cedar forest',
		first_frame: 'https://example.com/frame.png',
	});
	const binary = (fetch.mock.calls[0]?.[1]?.body as FormData).get(
		'first_frame',
	);
	const text = (fetch.mock.calls[1]?.[1]?.body as FormData).get('first_frame');
	expect(binary).toBeInstanceOf(File);
	expect((binary as File).type).toBe('image/png');
	expect(text).toBe('https://example.com/frame.png');
});

it('rejects Kling content without a role and gates middle frames to Kling 4.0', () => {
	const schema = getCometApiInputSchema('klingModelRoutes.generateOmni');
	const middleFrame = {
		type: 'middle_frame',
		url: 'https://example.com/frame.png',
	};
	expect(schema.safeParse({ model: 'kling-4.0', contents: [{}] }).success).toBe(
		false,
	);
	expect(
		schema.safeParse({ model: 'kling-4.0', contents: [middleFrame] }).success,
	).toBe(true);
	expect(
		schema.safeParse({ model: 'kling-o1', contents: [middleFrame] }).success,
	).toBe(false);
});

it('redacts values under a caller-defined model key and keeps a normalized request ID', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: { message: 'Invalid synthetic-customer-model' },
				request_id: { message: 'example-request', toString: 'invalid' },
			},
			{ status: 400 },
		),
	);
	await expect(
		api().responses.create({
			model: 'gpt-4.1',
			input: 'Hello',
			metadata: { model: 'synthetic-customer-model' },
		}),
	).rejects.toThrow('Invalid [REDACTED] request ID example-request');
});

it('checks Grok’s source choice and Kling’s decimal audio duration', () => {
	const edit = getCometApiInputSchema('images.editGrok');
	const request = {
		model: 'grok-imagine-image',
		prompt: 'Change the background.',
	};
	const image = { url: 'https://example.com/source.png' };
	expect(edit.safeParse(request).success).toBe(false);
	expect(
		edit.safeParse({ ...request, image, images: [image, image] }).success,
	).toBe(false);
	expect(edit.safeParse({ ...request, image }).success).toBe(true);
	const audio = getCometApiInputSchema('klingAudio.generateFromText');
	expect(audio.safeParse({ prompt: 'Rainfall', duration: 3.5 }).success).toBe(
		true,
	);
	expect(audio.safeParse({ prompt: 'Rainfall', duration: 3.55 }).success).toBe(
		false,
	);
});

it('rejects oversized Seedance audio before making the metered request', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		api().videos.generateSeedance({
			model: 'seedance-2-5',
			prompt: 'A person enters a forest.',
			input_reference: 'https://example.com/source.png',
			reference_audios: [
				new Blob([new Uint8Array(15 * 1024 * 1024 + 1)], {
					type: 'audio/mpeg',
				}),
			],
		}),
	).rejects.toThrow('15 MB limit');
	expect(fetch).not.toHaveBeenCalled();
});

it('preserves the token limit and model identifier in the complete error', async () => {
	const message = 'max_tokens: 64000 > 32000 for model gpt-4.1';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: { message, code: 'invalid_request_error', param: 'max_tokens' },
			},
			{ status: 400 },
		),
	);
	await expect(
		api().chat.create({
			model: 'gpt-4.1',
			max_tokens: 64000,
			messages: [{ role: 'user', content: 'Hello' }],
		}),
	).rejects.toHaveProperty(
		'message',
		`CometApi 400: ${message} (invalid_request_error)`,
	);
});

it('preserves the selected FLUX model in the complete provider error', async () => {
	const message = 'model flux-2-pro is not available for this token';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: { message, code: 'model_not_found' },
			},
			{ status: 400 },
		),
	);
	await expect(
		api().flux.generate({ model: 'flux-2-pro', prompt: 'Draw a timber cabin' }),
	).rejects.toHaveProperty(
		'message',
		`CometApi 400: ${message} (model_not_found)`,
	);
});

it('preserves the multipart model and output format in the complete error', async () => {
	const message =
		'model whisper-1 does not support response_format srt for this token';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ error: { message } }, { status: 400 }),
		);
	await expect(
		api().transcriptions.create({
			file: {
				base64: 'SUQz',
				filename: 'sample.mp3',
				contentType: 'audio/mpeg',
			},
			model: 'whisper-1',
			response_format: 'srt',
		}),
	).rejects.toHaveProperty('message', `CometApi 400: ${message}`);
});
