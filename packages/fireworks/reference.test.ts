import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { fireworks } from './index';

function connect() {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	return {
		fetchMock,
		api: createCorsair({
			plugins: [fireworks({ key: 'mock-fireworks-api-key' })],
		}).fireworks.api,
	};
}

afterEach(() => jest.restoreAllMocks());

it('follows the Fireworks models page token with bearer authentication', async () => {
	const { api, fetchMock } = connect();
	const first = {
		models: [{ name: 'accounts/fireworks/models/llama-v3p1-8b-instruct' }],
		nextPageToken: 'cGFnZS0y',
	};
	const second = {
		models: [{ name: 'accounts/fireworks/models/llama-v3p1-70b-instruct' }],
	};
	fetchMock
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const page = await api.models.list({ account_id: 'fireworks', pageSize: 1 });
	expect(page).toEqual(first);
	await expect(
		api.models.list({
			account_id: 'fireworks',
			pageSize: 1,
			pageToken: page.nextPageToken ?? '',
		}),
	).resolves.toEqual(second);
	const calls = fetchMock.mock.calls.map(([url, request]) => [
		url,
		request?.method,
		new Headers(request?.headers).get('authorization'),
	]);
	expect(calls).toEqual([
		[
			'https://api.fireworks.ai/v1/accounts/fireworks/models?pageSize=1',
			'GET',
			'Bearer mock-fireworks-api-key',
		],
		[
			'https://api.fireworks.ai/v1/accounts/fireworks/models?pageSize=1&pageToken=cGFnZS0y',
			'GET',
			'Bearer mock-fireworks-api-key',
		],
	]);
});

it('sends the Fireworks chat model and messages on the inference host', async () => {
	const { api, fetchMock } = connect();
	const request = {
		model: 'accounts/fireworks/models/llama-v3p1-8b-instruct',
		messages: [{ role: 'user' as const, content: 'What is a comet?' }],
	};
	const response = {
		id: 'chatcmpl-123',
		object: 'chat.completion',
		choices: [
			{
				index: 0,
				message: { role: 'assistant', content: 'A comet is an icy body.' },
				finish_reason: 'stop',
			},
		],
	};
	fetchMock.mockResolvedValueOnce(Response.json(response));
	await expect(api.inference.generateChat(request)).resolves.toEqual(response);
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://api.fireworks.ai/inference/v1/chat/completions');
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual(request);
});

it('deletes a documented batch inference job', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(Response.json({}));
	await api.batchInferenceJobs.delete({
		account_id: 'fireworks',
		batch_inference_job_id: 'support-classification',
	});
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://api.fireworks.ai/v1/accounts/fireworks/batchInferenceJobs/support-classification',
	);
	expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('DELETE');
	expect(fetchMock.mock.calls[0]?.[1]?.body).toBeUndefined();
});

it('preserves the gateway error code and reason with the HTTP status', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json({ code: 5, message: 'Model not found' }, { status: 404 }),
	);
	const error = await api.models
		.get({ account_id: 'fireworks', model_id: 'llama-3' })
		.catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 404,
		body: { code: 5 },
		message: 'Fireworks 404 (5): Model not found',
	});
});

it('reads model metadata without starting or enqueueing inference', async () => {
	const { api, fetchMock } = connect();
	const model = {
		name: 'accounts/fireworks/models/llama-v3p1-8b-instruct',
		displayName: 'Llama 3.1 8B Instruct',
	};
	fetchMock.mockResolvedValueOnce(Response.json(model));
	await expect(
		api.models.get({
			account_id: 'fireworks',
			model_id: 'llama-v3p1-8b-instruct',
		}),
	).resolves.toEqual(model);
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://api.fireworks.ai/v1/accounts/fireworks/models/llama-v3p1-8b-instruct',
	);
	expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('GET');
	expect(fetchMock.mock.calls[0]?.[1]?.body).toBeUndefined();
});

it('preserves a provider reason when a prompt matches its key', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json({ message: 'Model not found' }, { status: 404 }),
	);
	await expect(
		api.inference.generateChat({
			model: 'accounts/fireworks/models/llama-v3p1-8b-instruct',
			messages: [{ role: 'user', content: 'message' }],
		}),
	).rejects.toMatchObject({ message: 'Fireworks 404: Model not found' });
});
