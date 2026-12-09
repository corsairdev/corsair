import { createCorsair } from 'corsair/core';
import { errorHandlers } from './error-handlers';
import { vlmrun } from './index';

const api = () =>
	createCorsair({ plugins: [vlmrun({ key: 'vlmrun-test-key' })] }).vlmrun.api;
const prediction = {
	id: 'pred_abc123',
	status: 'completed',
	domain: 'document.invoice',
	response: { invoice_number: 'INV-1042' },
	created_at: '2025-06-24T12:00:00Z',
	completed_at: '2025-06-24T12:00:03Z',
} as const;

afterEach(() => jest.restoreAllMocks());

it('retrieves the next prediction page using skip and limit', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([prediction]))
		.mockResolvedValueOnce(Response.json([]));
	const predictions = api().predictions;
	expect(await predictions.list({ skip: 0, limit: 1 })).toEqual([prediction]);
	expect(await predictions.list({ skip: 1, limit: 1 })).toEqual([]);
	expect(fetch.mock.calls.map(([url, req]) => [url, req?.method])).toEqual([
		['https://api.vlm.run/v1/predictions?skip=0&limit=1', 'GET'],
		['https://api.vlm.run/v1/predictions?skip=1&limit=1', 'GET'],
	]);
});

it('sends the documented async invoice form as JSON', async () => {
	const final = {
		...prediction,
		status: 'enqueued',
		response: null,
		completed_at: null,
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(final));
	expect(
		await api().documents.generate({
			file_id: 'file_abc123',
			domain: 'document.invoice',
			batch: true,
		}),
	).toEqual(final);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.vlm.run/v1/document/generate',
		expect.objectContaining({
			method: 'POST',
			body: '{"file_id":"file_abc123","domain":"document.invoice","batch":true}',
		}),
	);
});

it('deletes a file using its file ID', async () => {
	const file = {
		id: 'file_abc123',
		filename: 'invoice.pdf',
		bytes: 1284,
		object: 'file',
		purpose: 'user_data',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(file));
	expect(await api().files.delete({ file_id: 'file_abc123' })).toEqual(file);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.vlm.run/v1/files/file_abc123',
		expect.objectContaining({ method: 'DELETE' }),
	);
});

it('keeps the Gateway 402 and the reason for exhausted credits', async () => {
	const detail =
		'Access denied. Your credits are exhausted. Please move to Pay-As-You-Go to continue using the service.';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ detail }, { status: 402 }));
	const error = await api()
		.gatewayModels.list({})
		.catch((value: unknown) => value);
	expect(error).toMatchObject({
		status: 402,
		message: expect.stringContaining(detail),
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(error as Error)).toBe(true);
});

it('sends the account key to the Gateway host in Authorization', async () => {
	const data = {
		object: 'list',
		data: [{ id: 'qwen/qwen3.8-27b', object: 'model' }],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(data));
	expect(await api().gatewayModels.list({})).toEqual(data);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://gateway.vlm.run/openai/models',
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer vlmrun-test-key');
});
