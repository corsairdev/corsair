import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { DeepgramContext } from './index';
import { deepgram } from './index';
import { deepgramCallback, matchDeepgramTenantWebhook } from './webhooks';

const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
});

const project = 'a9ca2378-b6c7-4961-bef8-b649a52e8b4c';
const transcription = {
	metadata: {
		channels: 1,
		created: '2024-05-12T18:57:13.426Z',
		duration: 25.933313,
		request_id: 'a847f427-4ad5-4d67-9b95-db801e58251c',
		sha256: '154e291ecfa8be6ab8343560bcc109008fa7853eb5372533e8efdefc9b504c33',
	},
	results: { channels: [] },
};

function api() {
	return createCorsair({ plugins: [deepgram({ key: 'fixture-api-key' })] })
		.deepgram.api;
}

it('gets the next page of project requests', async () => {
	const URLs: string[] = [];
	global.fetch = jest.fn(async (input, init) => {
		expect(init?.method).toBe('GET');
		URLs.push(String(input));
		return URLs.length === 1
			? Response.json({
					page: 1,
					limit: 1,
					requests: [{ request_id: 'a847f427-4ad5-4d67-9b95-db801e58251c' }],
				})
			: Response.json({ page: 2, limit: 1, requests: [] });
	});
	const list = api().requests.list;
	const first = await list({ project_id: project, limit: 1, page: 1 });
	expect(first.requests).toHaveLength(1);
	await expect(
		list({ project_id: project, limit: 1, page: (first.page ?? 1) + 1 }),
	).resolves.toEqual({ page: 2, limit: 1, requests: [] });
	expect(URLs).toEqual([
		'https://api.deepgram.com/v1/projects/a9ca2378-b6c7-4961-bef8-b649a52e8b4c/requests?limit=1&page=1',
		'https://api.deepgram.com/v1/projects/a9ca2378-b6c7-4961-bef8-b649a52e8b4c/requests?limit=1&page=2',
	]);
});

it('preserves a legacy Deepgram error reason', async () => {
	const body = {
		err_code: 'INVALID_AUTH',
		err_msg: 'Invalid credentials.',
		request_id: 'a847f427-4ad5-4d67-9b95-db801e58251c',
	};
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.deepgram.com/v1/projects');
		expect(init?.method).toBe('GET');
		return Response.json(body, { status: 401 });
	});
	const error: unknown = await api()
		.projects.list({})
		.catch((cause: unknown) => cause);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 401,
		body,
		message: 'Deepgram 401: Invalid credentials.',
	});
	expect(errorHandlers.AUTH_ERROR.match(error as ApiError)).toBe(true);
});

it('sends the documented URL body for pre-recorded transcription', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.deepgram.com/v1/listen');
		expect(init?.method).toBe('POST');
		expect(JSON.parse(String(init?.body))).toEqual({
			url: 'https://dpgr.am/spacewalk.wav',
		});
		return Response.json(transcription);
	});
	await expect(
		api().media.transcribe({ url: 'https://dpgr.am/spacewalk.wav' }),
	).resolves.toEqual(transcription);
});

it('deletes the selected project key by ID', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.deepgram.com/v1/projects/a9ca2378-b6c7-4961-bef8-b649a52e8b4c/keys/fixture-key-id',
		);
		expect(init?.method).toBe('DELETE');
		expect(init?.body).toBeUndefined();
		return Response.json({ message: 'API key deleted' });
	});
	await expect(
		api().keys.delete({ project_id: project, key_id: 'fixture-key-id' }),
	).resolves.toEqual({ message: 'API key deleted' });
});

it('uses the Token authentication scheme for the Deepgram API', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.deepgram.com/v1/projects');
		expect(init?.method).toBe('GET');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Token fixture-api-key',
		);
		return Response.json({ projects: [{ project_id: project }] });
	});
	await expect(api().projects.list({})).resolves.toEqual({
		projects: [{ project_id: project }],
	});
});

it('validates Deepgram callback Basic Auth and returns the full response', async () => {
	const headers = { Authorization: 'Basic dXNlcm5hbWU6cGFzc3dvcmQ=' };
	const ctx = { key: 'username:password' } as DeepgramContext;
	expect(matchDeepgramTenantWebhook({ body: transcription, headers })).toEqual({
		linkType: 'request_id',
		externalId: 'a847f427-4ad5-4d67-9b95-db801e58251c',
	});
	await expect(
		deepgramCallback.handler(ctx, { headers, payload: transcription }),
	).resolves.toEqual({ success: true, data: transcription });
	const deliveredFromHub = await deepgramCallback.handler(
		{} as DeepgramContext,
		{
			hubVerified: true,
			headers: {},
			payload: transcription,
		},
	);
	expect(deliveredFromHub).toMatchObject({
		success: true,
		data: transcription,
	});
	expect(deliveredFromHub?.statusCode ?? 200).toBe(200);
	await expect(
		deepgramCallback.handler(ctx, {
			headers: { Authorization: 'Basic d3Jvbmc6d3Jvbmc=' },
			payload: transcription,
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('sends the default text-analysis language and exposes flat numeric analysis results', async () => {
	const result = {
		metadata: { request_id: 'a847f427-4ad5-4d67-9b95-db801e58251c' },
		results: {
			summary: { text: 'The call was resolved on Tuesday.' },
			intents: {
				segments: [
					{ intents: [{ intent: 'resolve request', confidence_score: 0.91 }] },
				],
			},
		},
	};
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.deepgram.com/v1/read?summarize=true&language=en',
		);
		expect(init?.method).toBe('POST');
		expect(JSON.parse(String(init?.body))).toEqual({
			text: 'The call was resolved on Tuesday.',
		});
		return Response.json(result);
	});
	await expect(
		api().text.analyze({
			text: 'The call was resolved on Tuesday.',
			summarize: true,
		}),
	).resolves.toEqual(result);
	await expect(api().text.analyze({ summarize: true })).rejects.toThrow(
		/at least one of/,
	);
	expect(global.fetch).toHaveBeenCalledTimes(1);
});
