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

function limitsApi() {
	return createCorsair({
		plugins: [documint({ key: 'mock-documint-key' })],
	}).documint.api;
}

it('fails at once when Documint asks for a wait over a minute', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json(
				{ code: 'RATE_LIMITED', message: 'Too many requests', status: 'error' },
				{ status: 429, headers: { 'Retry-After': '3600' } },
			),
		);
	await expect(
		limitsApi().documents.create({
			id: '5f861bf738f0eb0017f70ba1',
			preview: true,
			data: {},
		}),
	).rejects.toHaveProperty('status', 429);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('cuts emails and phone numbers the call did not send from a Documint error', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				code: 'TEMPLATE_LOCKED',
				message:
					'Owner jane.roe@example.org (+1 415 555 0100) locked this template. Contact support@documint.me.',
				status: 'error',
			},
			{ status: 400 },
		),
	);
	await expect(
		limitsApi().documents.create({
			id: '5f861bf738f0eb0017f70ba1',
			preview: true,
			data: {},
		}),
	).rejects.toHaveProperty(
		'message',
		'Documint 400: Owner [REDACTED] ([REDACTED]) locked this template. Contact support@documint.me. (TEMPLATE_LOCKED)',
	);
});
