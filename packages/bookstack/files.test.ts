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
	expect((init?.body as FormData).get('_method')).toBe('PUT');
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
	await api.pages.update({ id: 1, tags: page.tags as typeof tags });
	expect(JSON.parse(String(spy.mock.calls[1]?.[1]?.body))).toEqual({ tags });
});
