import { endpoints } from './endpoints';

// The handler reads only the token from the bound context.
const ctx = { key: 'mock-access' } as never;
const add = endpoints.lists.addBook;
const args = { body: { list_id: 55, book_id: 427578 } };
const mock = () => jest.spyOn(globalThis, 'fetch');
const lists = (...found: object[]) =>
	Response.json({ data: { me: [{ lists: found }] } });

it('adds to a list that only the person can see', async () => {
	const record = {
		id: 901,
		list_book: { id: 901, list_id: 55, book_id: 427578 },
	};
	const spy = mock()
		.mockResolvedValueOnce(
			lists({ id: 55, privacy_setting_id: 3, list_books: [] }),
		)
		.mockResolvedValueOnce(
			Response.json({ data: { insert_list_book: record } }),
		);
	expect(await add(ctx, args)).toEqual(record);
	const sent = JSON.parse(String(spy.mock.calls[1]![1]?.body));
	expect(sent.query).toContain('insert_list_book');
	expect(sent.variables).toEqual({ object: args.body });
});
it.each([
	[
		'a public list',
		[{ id: 55, privacy_setting_id: 1 }],
		'others can see this list',
	],
	[
		'a list for followers',
		[{ id: 55, privacy_setting_id: 2 }],
		'others can see this list',
	],
	['a list without a setting', [{ id: 55 }], 'others can see this list'],
	['an unknown list', [], 'you have no list 55'],
])('changes nothing for %s', async (_, found, text) => {
	const spy = mock().mockResolvedValueOnce(lists(...found));
	await expect(add(ctx, args)).rejects.toThrow(text);
	expect(spy).toHaveBeenCalledTimes(1);
});
it('says to check when the change may have worked', async () => {
	mock()
		.mockResolvedValueOnce(lists({ id: 55, privacy_setting_id: 3 }))
		.mockRejectedValueOnce(new Error('private'));
	await expect(add(ctx, args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
});
