import { createCorsair } from 'corsair/core';
import { bookstack } from './index';

const api = createCorsair({
	plugins: [
		bookstack({
			server: 'https://docs.example.org',
			tokenId: 'test',
			key: 'example',
		}),
	],
}).bookstack.api;
it('returns internal attachments as files and updates them with a method override', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id: 1, name: 'a.txt', external: false, content: 'SGk=' }),
		)
		.mockResolvedValueOnce(Response.json({ id: 1 }));
	expect(await api.attachments.get({ id: 1 })).toMatchObject({
		content: { text: 'Hi', byteLength: 2 },
	});
	await api.attachments.update({
		id: 1,
		file: { base64: 'SGk=', filename: 'a.txt' },
	});
	const init = spy.mock.calls[1]?.[1];
	expect(init?.method).toBe('POST');
	if (!(init?.body instanceof FormData))
		throw new Error('Expected a multipart update');
	expect(init.body.get('_method')).toBe('PUT');
});
it('round-trips customer tag names and text', async () => {
	const tags = ['secret', 'token', 'authorization', 'webhook_url'].map(
		(name) => ({
			name,
			value: 'https://example.org/?token=abc your verification code is 123456',
		}),
	);
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ id: 1, tags }));
	const page = await api.pages.get({ id: 1 });
	await api.pages.update({ id: 1, tags: page.tags ?? undefined });
	expect(JSON.parse(String(spy.mock.calls[1]?.[1]?.body))).toEqual({ tags });
});

it('accepts an empty initial tag list on a multipart creation', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ id: 1, name: 'Guide', tags: [] }));
	await api.books.create({
		name: 'Guide',
		tags: [],
		image: { filename: 'cover.png', base64: 'SGk=' },
	});
	const body = spy.mock.calls[0]?.[1]?.body;
	if (!(body instanceof FormData)) throw new Error('Expected multipart fields');
	expect(body.has('tags')).toBe(false);
	expect(body.get('image')).toBeInstanceOf(File);
});
