import { createCorsair } from 'corsair/core';
import { documint } from './index';

afterEach(() => jest.restoreAllMocks());

it('preserves Documint error codes, provider support and an empty optional merge field', async () => {
	const api = createCorsair({
		plugins: [documint({ key: 'mock-documint-key' })],
	}).documint.api;
	const message =
		'Failed to authenticate API key. Contact support@documint.me.';
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				code: 'API_KEY_INVALID',
				message,
				status: 'error',
			},
			{ status: 401 },
		),
	);
	await expect(
		api.documents.create({
			id: '5f861bf738f0eb0017f70ba1',
			preview: true,
			data: { notes: '', api_key: '' },
		}),
	).rejects.toHaveProperty(
		'message',
		`Documint 401: ${message} (API_KEY_INVALID)`,
	);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		notes: '',
		api_key: '',
	});
});
