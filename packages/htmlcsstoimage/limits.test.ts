import { createCorsair } from 'corsair/core';
import { htmlcsstoimage } from './index';

afterEach(() => jest.restoreAllMocks());

it('preserves HCTI validation details with an empty stylesheet', async () => {
	const api = createCorsair({
		plugins: [htmlcsstoimage({ key: 'mock-id:mock-key' })],
	}).htmlcsstoimage.api;
	const message = 'Invalid input. Supply a proxy password and CSS.';
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				success: false,
				error: message,
				referenceId: 'example_reference_id',
				statusCode: 400,
			},
			{ status: 400 },
		),
	);
	await expect(
		api.images.create({ html: '<p>Example</p>', css: '' }),
	).rejects.toHaveProperty(
		'message',
		`HtmlCssToImage 400: ${message} reference ID example_reference_id`,
	);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toMatchObject({
		css: '',
	});
});

function limitsApi() {
	return createCorsair({
		plugins: [htmlcsstoimage({ key: 'mock-id:mock-key' })],
	}).htmlcsstoimage.api;
}

it('fails at once when HCTI asks for a wait over a minute', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json(
				{ success: false, error: 'Too many requests', statusCode: 429 },
				{ status: 429, headers: { 'Retry-After': '3600' } },
			),
		);
	await expect(limitsApi().usage.get({})).rejects.toHaveProperty('status', 429);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('cuts emails and phone numbers the call did not send from an HCTI error', async () => {
	const message =
		'Owner jane.roe@example.org (+1 415 555 0100) is over quota. Contact support@htmlcsstoimage.com.';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				success: false,
				error: message,
				referenceId: 'example_reference_id',
				statusCode: 400,
			},
			{ status: 400 },
		),
	);
	await expect(
		limitsApi().images.create({ html: '<p>Example</p>' }),
	).rejects.toHaveProperty(
		'message',
		'HtmlCssToImage 400: Owner [REDACTED] ([REDACTED]) is over quota. Contact support@htmlcsstoimage.com. reference ID example_reference_id',
	);
});
