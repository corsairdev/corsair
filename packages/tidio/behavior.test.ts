import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { tidio } from './index';

const api = createCorsair({
	plugins: [
		tidio({
			clientId: 'ci_fixture',
			key: 'cs_fixture',
			permissions: { mode: 'open' },
		}),
	],
}).tidio.api;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const sent = (n = 0) => JSON.parse(String(mock.mock.calls[n]![1]?.body));

it('keeps 20-digit report IDs exact and usable in the next filter', async () => {
	const row = (id: string) =>
		`[{"_unique_id":${id},"message_content":"code 12345678901234567, \\"1234567890123456789\\"","thread_id":42}]`;
	mock.mockResolvedValueOnce(new Response(row('15664967821407535453')));
	mock.mockResolvedValueOnce(new Response('[]'));
	const rows = await api.analytics.listChatMessages({ limit: 1 });
	expect(rows[0]).toEqual({
		_unique_id: '15664967821407535453',
		message_content: 'code 12345678901234567, "1234567890123456789"',
		thread_id: 42,
	});
	await api.analytics.listChatMessages({
		_unique_id: 'gt.' + rows[0]!._unique_id,
		or: '(actor.eq.visitor,actor.eq.agent)',
		limit: 1,
	});
	const url = new URL(String(mock.mock.calls[1]![0]));
	expect(url.origin).toBe('https://taa.data.tidio.com');
	expect(url.searchParams.get('_unique_id')).toBe('gt.15664967821407535453');
	expect(url.searchParams.get('or')).toBe('(actor.eq.visitor,actor.eq.agent)');
});

it('names the database code of a refused report', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ detail: { code: 'PGRST100', message: 'private' } },
			{ status: 500 },
		),
	);
	const refused = api.analytics.listTickets({ limit: 1 });
	await expect(refused).rejects.toThrow('(500, PGRST100)');
	await expect(refused).rejects.not.toThrow('private');
});

it('saves new articles as drafts and leaves publishing to its own operation', async () => {
	mock.mockImplementation(async () => new Response(null, { status: 204 }));
	const text = { title: 'Returns', body_html: '<p>30 days</p>' };
	await api.articles.addTranslation({
		articleId: '01JHN0F3M7Q2X8V4N6J9K1H5GT',
		language: 'en',
		...text,
	});
	expect(sent(0)).toEqual({ language: 'en', ...text, published: false });
	await expect(
		api.articles.saveDraft({
			articleId: '01JHN0F3M7Q2X8V4N6J9K1H5GT',
			language: 'en',
			// @ts-expect-error a draft cannot be published here
			published: true,
		}),
	).rejects.toThrow('published');
});

it('never lets a note reach the customer', async () => {
	mock.mockResolvedValueOnce(Response.json({ id: '1' }, { status: 201 }));
	await api.tickets.addNote({ ticketId: 7, content: 'Internal' });
	expect(sent(0)).toEqual({
		content: 'Internal',
		message_type: 'internal',
		author_type: 'operator',
	});
	mock.mockResolvedValueOnce(Response.json({ id: '2' }, { status: 201 }));
	await api.tickets.reply({
		ticketId: 7,
		content: 'Hello',
		author_type: 'operator',
	});
	expect(sent(1).message_type).toBe('public');
});

it('passes a cursor on unchanged and returns contact properties as they are', async () => {
	const cursor = 'aWRfX2U2+/==';
	const properties = [
		{ name: 'token', value: 'kept' },
		{ name: 'webhook_url', value: 'https://example.org/reset?token=abc' },
	];
	mock.mockResolvedValueOnce(
		Response.json({
			contacts: [{ id: 'c1', email: null, properties }],
			meta: { cursor, limit: 100 },
		}),
	);
	mock.mockResolvedValueOnce(
		Response.json({ contacts: [], meta: { cursor: null, limit: 100 } }),
	);
	const first = await api.contacts.list({});
	expect(first.contacts[0]?.properties).toEqual(properties);
	await api.contacts.list({ cursor: first.meta?.cursor ?? undefined });
	expect(
		new URL(String(mock.mock.calls[1]![0])).searchParams.get('cursor'),
	).toBe(cursor);
});

it('needs a yes before Lyro learns from an article or a contact gets another ID', async () => {
	const articleId = '01JHN0F3M7Q2X8V4N6J9K1H5GT';
	const text = {
		language: 'en',
		title: 'Returns',
		body_html: '<p>30 days</p>',
		used_by: { lyro: true },
	};
	await expect(api.articles.create({ siteId: 's1', ...text })).rejects.toThrow(
		'used_by',
	);
	await expect(
		api.articles.addTranslation({ articleId, ...text }),
	).rejects.toThrow('used_by');
	const contact = { first_name: 'Sam', distinct_id: 'customer-7' };
	await expect(
		api.contacts.update({ contactId: 'c1', ...contact }),
	).rejects.toThrow('distinct_id');
	await expect(
		api.contacts.updateMany({ contacts: [{ id: 'c1', ...contact }] }),
	).rejects.toThrow('distinct_id');
	expect(mock).not.toHaveBeenCalled();
	expect(endpointMeta['articles.updateTranslation'].riskLevel).toBe(
		'destructive',
	);
	expect(endpointMeta['contacts.setDistinctId'].riskLevel).toBe('destructive');
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await api.contacts.setDistinctId({
		contactId: 'c1',
		distinct_id: 'customer-7',
	});
	expect(sent()).toEqual({ distinct_id: 'customer-7' });
});
