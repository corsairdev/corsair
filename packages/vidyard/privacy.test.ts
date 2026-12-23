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

it('accepts string attribute types, integer audio durations and tag substrings', async () => {
	const api = createCorsair({ plugins: [vidyard({ key: 'example' })] }).vidyard
		.api;
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ name: 'Colors' }))
		.mockResolvedValueOnce(Response.json({ id: 2 }))
		.mockResolvedValueOnce(Response.json({ tags: [] }));
	await api.attributes.createDefault({
		name: 'Colors',
		attribute_type: 'String',
		value: 'Blue',
	});
	await api.audioTracks.create({
		video_id: 1,
		language: 'en',
		original_file_url: 'https://example.com/audio.mp3',
		duration: 93450,
	});
	await api.tags.getTagNames({ query: 'sales' });
	expect(JSON.parse(String(spy.mock.calls[0]?.[1]?.body)).attribute_type).toBe(
		'String',
	);
	expect(JSON.parse(String(spy.mock.calls[1]?.[1]?.body)).duration).toBe(93450);
	expect(
		new URL(String(spy.mock.calls[2]?.[0])).searchParams.get('query'),
	).toBe('sales');
});
