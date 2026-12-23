import { createCorsair } from 'corsair/core';
import { transistor } from './index';

const api = createCorsair({ plugins: [transistor({ key: 'example' })] })
	.transistor.api;
it('preserves editable content and omits only private subscription links', async () => {
	const description =
		'https://example.org/?token=abc your verification code is 123456';
	const props = { secret: 1, token: 2, authorization: 3, webhook_url: 4 };
	const data = { id: 1, type: 'episode', attributes: { description, props } };
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({
				data,
				included: [
					{
						type: 'subscriber',
						id: 2,
						attributes: {
							email: 'listener@example.org',
							feed_url: 'private',
							subscribe_url: 'private',
						},
					},
				],
			}),
		);
	const item = await api.episodes.get({ id: 1 });
	expect(item).toEqual({
		data,
		included: [
			{
				type: 'subscriber',
				id: 2,
				attributes: { email: 'listener@example.org' },
			},
		],
	});
	await api.episodes.editDetails({
		id: 1,
		description: String(item.data.attributes?.description),
	});
	expect(
		new URLSearchParams(String(spy.mock.calls[1]?.[1]?.body)).get(
			'episode[description]',
		),
	).toBe(description);
});
