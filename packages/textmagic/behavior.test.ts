import { createCorsair } from 'corsair/core';
import { textmagic } from './index';

const api = createCorsair({
	plugins: [
		textmagic({
			username: 'sam',
			key: 'secret',
			permissions: { mode: 'open' },
		}),
	],
}).textmagic.api;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const sent = (n = 0) => {
	const [url, init] = mock.mock.calls[n]!;
	return { url: new URL(String(url)), body: init?.body };
};
const link = { id: 7, href: '/api/v2/contacts/7' };

it('sends flags as 1 and 0 where the API wants numbers, and as true and false elsewhere', async () => {
	mock.mockImplementation(async () => Response.json({ resources: [] }));
	await api.contacts.search({ query: '7860', local: true, exactMatch: false });
	expect(Object.fromEntries(sent().url.searchParams)).toEqual({
		query: '7860',
		local: '1',
		exactMatch: '0',
	});
	mock.mockImplementation(async () => new Response(null, { status: 204 }));
	await api.contacts.removeMany({ all: true });
	expect(JSON.parse(String(sent(1).body))).toEqual({ all: 1 });
	await api.templates.removeMany({ all: true });
	expect(JSON.parse(String(sent(2).body))).toEqual({ all: true });
	await api.contacts.removeMany({ ids: '1,2' });
	expect(JSON.parse(String(sent(3).body))).toEqual({ ids: '1,2' });
});

it('sends a picture and an import file under the form field each call wants', async () => {
	mock.mockImplementation(async () => Response.json(link, { status: 201 }));
	const file = {
		base64: Buffer.from('phone\n447860021130').toString('base64'),
		filename: 'people.csv',
		contentType: 'text/csv',
	};
	await api.contacts.import({ file, column: '0:phone', listId: 5 });
	expect(sent().url.search).toBe('?column=0%3Aphone&listId=5');
	const form = sent().body as FormData;
	expect([...form.keys()]).toEqual(['file']);
	expect(await (form.get('file') as File).text()).toContain('447860021130');
	await api.contacts.setAvatar({
		id: 7,
		file: { ...file, filename: 'sam.png', contentType: 'image/png' },
	});
	expect(sent(1).url.pathname).toBe('/api/v2/contacts/7/avatar');
	expect((sent(1).body as FormData).get('image')).toMatchObject({
		name: 'sam.png',
	});
});

it.each([
	['account.setAvatar', {}, '/api/v2/user/avatar', 'image'],
	['lists.setAvatar', { id: 5 }, '/api/v2/lists/5/avatar', 'image'],
	['messages.uploadAttachment', {}, '/api/v2/messages/attachment', 'file'],
	['messages.uploadMms', {}, '/api/v2/messages/mms/attachment', 'file'],
] as const)('sends the file of %s', async (id, args, path, field) => {
	mock.mockResolvedValueOnce(Response.json(link, { status: 201 }));
	const [group, verb] = id.split('.') as [string, string];
	const file = {
		base64: Buffer.from('picture').toString('base64'),
		filename: 'menu.png',
		contentType: 'image/png',
	};
	// The four calls share one shape apart from the ID.
	const groups = api as unknown as Record<
		string,
		Record<string, (args: object) => Promise<unknown>>
	>;
	await groups[group]![verb]!({ ...args, file });
	expect(sent().url.pathname).toBe(path);
	const form = sent().body as FormData;
	expect([...form.keys()]).toEqual([field]);
	expect(form.get(field)).toMatchObject({
		name: 'menu.png',
		type: 'image/png',
	});
	expect(await (form.get(field) as File).text()).toBe('picture');
});

it('accepts a send that is taken in without an answer body', async () => {
	mock.mockResolvedValueOnce(new Response(null, { status: 202 }));
	expect(await api.messages.send({ text: 'Hello', lists: '55315' })).toBeNull();
	// The purchase call documents no reply.
	mock.mockResolvedValueOnce(new Response('"ok"', { status: 201 }));
	expect(
		await api.numbers.buy({ phone: '447860021130', country: 'GB', userId: 1 }),
	).toBeNull();
	mock.mockResolvedValueOnce(new Response('<html>', { status: 200 }));
	await expect(
		api.numbers.buy({ phone: '447860021130', country: 'GB', userId: 1 }),
	).rejects.toThrow('Check the outcome before retrying');
});

it('names the fields at fault, never the vendor text', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{
				code: 400,
				message: 'Validation Failed',
				errors: { fields: { phones: ['private'], text: ['private'] } },
			},
			{ status: 400 },
		),
	);
	const refused = api.messages.send({ text: 'Hello', phones: '1' });
	await expect(refused).rejects.toThrow('(400, check phones and text)');
	await expect(refused).rejects.not.toThrow('private');
});

it('cannot delete a chat by status or change one while reading it', async () => {
	const status = 'd' as 'a';
	await expect(api.chats.setStatus({ id: 1, status })).rejects.toThrow();
	const reopen = { phone: '447860021130', upsert: true };
	await expect(api.chats.getByPhone(reopen)).rejects.toThrow('upsert');
	const blocked = { phone: '447860021130', lists: '1', blocked: true };
	await expect(api.contacts.create(blocked)).rejects.toThrow('blocked');
	expect(mock).not.toHaveBeenCalled();
});

it('pages through history with the last ID', async () => {
	mock.mockImplementation(async () =>
		Response.json({ lastId: 90, nextLastId: 80, limit: 2, resources: [] }),
	);
	const first = await api.messages.listHistory({ limit: 2 });
	await api.messages.listHistory({ limit: 2, lastId: first.nextLastId! });
	expect(sent(1).url.searchParams.get('lastId')).toBe('80');
});

it('refuses a username or key that cannot travel in a header', async () => {
	const plugin = textmagic({ username: 'sam\nx', key: 'secret' });
	const key = plugin.keyBuilder!(
		// Only the fields the key builder reads are given.
		{
			tenantId: 'default',
			authType: 'api_key',
			hasExplicitAccount: false,
		} as never,
		'endpoint',
	);
	await expect(key).rejects.toThrow('username');
});
