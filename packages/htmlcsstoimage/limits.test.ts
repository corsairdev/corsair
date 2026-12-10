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
