import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { AssemblyAIContext } from './index';
import { assemblyai } from './index';
import { assemblyaiWebhookConfiguration } from './webhooks';

const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
});

function api() {
	return createCorsair({ plugins: [assemblyai({ key: 'fixture-api-key' })] })
		.assemblyai.api;
}

const id = '0072a82b-aa22-4962-add2-6121c36c17c6';
const transcript = {
	id,
	language_model: 'assemblyai_default',
	acoustic_model: 'assemblyai_default',
	language_code: null,
	status: 'processing',
	audio_url: 'https://assembly.ai/wildfires.mp3',
	text: null,
	words: null,
	utterances: null,
};

it('uses the before_id from the older-page URL to continue listing transcripts', async () => {
	const urls: string[] = [];
	global.fetch = jest.fn(async (input, init) => {
		expect(init?.method).toBe('GET');
		urls.push(String(input));
		const page_details = {
			limit: 3,
			result_count: 3,
			current_url: 'https://api.assemblyai.com/v2/transcript?limit=3',
			prev_url:
				'https://api.assemblyai.com/v2/transcript?limit=3&before_id=28a73d01-98db-41dd-9e98-2533ba0af117',
			next_url:
				'https://api.assemblyai.com/v2/transcript?limit=3&after_id=b33f4691-85b7-4f31-be12-a87cef1c1229',
		};
		return Response.json(
			urls.length === 1
				? { page_details, transcripts: [] }
				: {
						page_details: { ...page_details, result_count: 0, prev_url: null },
						transcripts: [],
					},
		);
	});
	const list = api().transcripts.list;
	const first = await list({ limit: 3 });
	const next = new URL(first.page_details?.prev_url ?? '');
	await expect(
		list({ limit: 3, before_id: next.searchParams.get('before_id') ?? '' }),
	).resolves.toMatchObject({
		page_details: { prev_url: null },
		transcripts: [],
	});
	expect(urls).toEqual([
		'https://api.assemblyai.com/v2/transcript?limit=3',
		'https://api.assemblyai.com/v2/transcript?limit=3&before_id=28a73d01-98db-41dd-9e98-2533ba0af117',
	]);
});

it('preserves the documented invalid-token error and matches its status', async () => {
	const body = { error: 'Authentication error, API token missing/invalid' };
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.assemblyai.com/v2/transcript');
		expect(init?.method).toBe('GET');
		return Response.json(body, { status: 401 });
	});
	const error: unknown = await api()
		.transcripts.list({})
		.catch((cause: unknown) => cause);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 401,
		body,
		message: 'AssemblyAI 401: Authentication error, API token missing/invalid',
	});
	expect(errorHandlers.AUTH_ERROR.match(error as ApiError)).toBe(true);
});

it('posts the vendor transcription example body', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.assemblyai.com/v2/transcript');
		expect(init?.method).toBe('POST');
		expect(JSON.parse(String(init?.body))).toEqual({
			audio_url: 'https://assembly.ai/wildfires.mp3',
		});
		return Response.json(transcript);
	});
	await expect(
		api().transcripts.create({
			audio_url: 'https://assembly.ai/wildfires.mp3',
		}),
	).resolves.toEqual(transcript);
});

it('deletes the transcript by its literal ID', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.assemblyai.com/v2/transcript/0072a82b-aa22-4962-add2-6121c36c17c6',
		);
		expect(init?.method).toBe('DELETE');
		expect(init?.body).toBeUndefined();
		return Response.json({
			id,
			status: 'completed',
			audio_url: 'http://deleted_by_user',
			text: null,
		});
	});
	await expect(
		api().transcripts.delete({ transcript_id: id }),
	).resolves.toEqual({
		id,
		status: 'completed',
		audio_url: 'http://deleted_by_user',
		text: null,
	});
});

it('sends the raw key in Authorization', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.assemblyai.com/v2/transcript/0072a82b-aa22-4962-add2-6121c36c17c6',
		);
		expect(init?.method).toBe('GET');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'fixture-api-key',
		);
		return Response.json(transcript);
	});
	await expect(api().transcripts.get({ transcript_id: id })).resolves.toEqual(
		transcript,
	);
});

it.each([
	[
		'prerecorded',
		{
			transcript_id: '5552493-16d8-42d8-8feb-c2a16b56f6e8',
			status: 'completed',
		},
		{
			linkType: 'transcript_id',
			externalId: '5552493-16d8-42d8-8feb-c2a16b56f6e8',
		},
	],
	[
		'streaming',
		{
			session_id: '273e79fd-99e9-4e1d-91da-90f56a132d01',
			messages: [{ turn_order: 0, end_of_turn: true, type: 'Turn' }],
		},
		{
			linkType: 'session_id',
			externalId: '273e79fd-99e9-4e1d-91da-90f56a132d01',
		},
	],
] as const)(
	'verifies the documented %s callback and preserves its full body',
	async (kind, payload, link) => {
		const options = assemblyaiWebhookConfiguration('X-My-Webhook-Secret');
		const headers = { 'X-My-Webhook-Secret': 'fixture-secret' };
		const ctx = { key: 'fixture-secret' } as AssemblyAIContext;
		expect(options.matchTenant({ headers, body: payload })).toEqual(link);
		const handler = options.webhooks.events[kind];
		await expect(handler.handler(ctx, { headers, payload })).resolves.toEqual({
			success: true,
			data: payload,
		});
		const deliveredFromHub = await handler.handler({} as AssemblyAIContext, {
			hubVerified: true,
			headers: {},
			payload: payload,
		});
		expect(deliveredFromHub).toMatchObject({ success: true, data: payload });
		expect(deliveredFromHub?.statusCode ?? 200).toBe(200);
		await expect(
			handler.handler(ctx, { headers: {}, payload }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);

it('refuses interrupted word timings and accepts a terminal event without audio', async () => {
	const bytes = [
		'event: Audio\ndata: {"type":"Audio","audio":"AAAA"}\n\n',
		'event: Termination\ndata: {"type":\n\n',
		'event: Termination\ndata: {"type":"Termination"}',
		'event: Termination\ndata: {"type":"Termination","word_boundaries_status":"disabled"}\n\n',
	];
	global.fetch = jest.fn(
		async () =>
			new Response(bytes.shift(), {
				headers: { 'content-type': 'text/event-stream' },
			}),
	);
	const client = createCorsair({
		plugins: [assemblyai({ key: 'fixture-key' })],
	}).assemblyai.api;
	for (let index = 0; index < 2; index += 1) {
		await expect(
			client.speech.getWordTimings({ text: 'Hello' }),
		).rejects.toThrow('ended before Termination');
	}
	await expect(client.speech.getWordTimings({ text: 'Hello' })).rejects.toThrow(
		'ended before Termination',
	);
	await expect(
		client.speech.getWordTimings({ text: 'Hello' }),
	).resolves.toMatchObject({ contentType: 'text/event-stream' });
	expect(global.fetch).toHaveBeenCalledTimes(4);
});

it('scrubs dictation configuration and original query credentials from provider errors', async () => {
	const examples = ['fixture-private-dictation', 'fixture-private-token'];
	global.fetch = jest.fn(async () =>
		Response.json(
			{ detail: `Invalid value: ${examples.shift()}` },
			{ status: 400 },
		),
	);
	const client = createCorsair({
		plugins: [assemblyai({ key: 'fixture-key' })],
	}).assemblyai.api;
	const audio = {
		base64: 'AAAA',
		filename: 'example.wav',
		contentType: 'audio/wav',
	};
	const dictation: unknown = await client.dictation
		.transcribeRecording({
			audio,
			config: { stt_prompt: 'fixture-private-dictation' },
		})
		.catch((cause: unknown) => cause);
	const sync: unknown = await client.sync
		.transcribe({ audio, token: 'fixture-private-token' })
		.catch((cause: unknown) => cause);
	expect(dictation).toMatchObject({
		status: 400,
		message: 'AssemblyAI 400: Invalid value: [REDACTED]',
	});
	expect(sync).toMatchObject({
		status: 400,
		message: 'AssemblyAI 400: Invalid value: [REDACTED]',
	});
	expect(JSON.stringify({ dictation, sync })).not.toContain('fixture-private-');
});
