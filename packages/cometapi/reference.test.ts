import { createCorsair } from 'corsair/core';
import { errorHandlers } from './error-handlers';
import type { CometApiOperationId } from './index';
import { cometapi, getCometApiOutputSchema } from './index';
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
		'https://api.cometapi.com/api/usage/token',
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
				error: { message: 'Invalid API key', type: 'authentication_error' },
			},
			{ status: 401 },
		),
	);
	const error = await api()
		.usage.get({})
		.catch((value: unknown) => value);
	expect(error).toMatchObject({
		status: 401,
		message: expect.stringContaining('Invalid API key'),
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
