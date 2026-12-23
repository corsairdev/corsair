import { createCorsair } from 'corsair/core';
import { vidyard } from './index';

it('keeps content and strips nested role tokens', async () => {
	const api = createCorsair({ plugins: [vidyard({ key: 'example' })] }).vidyard
		.api;
	const description =
		'your verification code is 123456 https://example.org/?token=abc';
	const props = { secret: 1, token: 2, authorization: 3, webhook_url: 4 };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json([
				{ role_attributes: [{ auth_token: 'hidden', name: 'editor' }] },
			]),
		)
		.mockResolvedValueOnce(
			Response.json({ id: 1, description, properties: props }),
		)
		.mockResolvedValueOnce(Response.json({ id: 1 }));
	expect(await api.organizations.accounts({})).toEqual([
		{ role_attributes: [{ name: 'editor' }] },
	]);
	const video = await api.videos.get({ id: 1 });
	expect(video).toMatchObject({ properties: props, description });
	await api.videos.editDetails({
		id: 1,
		description: String(video.description),
	});
	expect(JSON.parse(String(fetch.mock.calls[2]?.[1]?.body))).toEqual({
		description,
		sync: false,
	});
});
