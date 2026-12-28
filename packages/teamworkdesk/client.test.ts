import { createCorsair } from 'corsair/core';
import { resolveFileInput } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import {
	teamworkdeskEndpointInputSchemas as inputs,
	teamworkdesk,
} from './index';
import { baseOf } from './site';

jest.mock('corsair/http', () => {
	const http =
		jest.requireActual<typeof import('corsair/http')>('corsair/http');
	return { ...http, resolveFileInput: jest.fn(http.resolveFileInput) };
});
const fetched = jest.mocked(resolveFileInput);
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const api = createCorsair({
	plugins: [
		teamworkdesk({
			key: 'private-key',
			site: 'acme',
			permissions: { mode: 'open' },
		}),
	],
}).teamworkdesk.api;
const sent = () => {
	const [address, init] = mock.mock.calls.at(-1)!;
	return {
		url: new URL(String(address)),
		body: init?.body ? JSON.parse(String(init.body)) : null,
	};
};
const answers = (body: object, status = 200) =>
	mock.mockImplementation(async () => Response.json(body, { status }));
const takes = (id: keyof typeof inputs, value: object) =>
	inputs[id].safeParse(value).success;

test('a ticket emails the customer only when that was asked for', async () => {
	answers({ ticket: { id: 1 } });
	const ticket = {
		subject: 'Invoice',
		message: 'Hello',
		inboxId: 9760,
		customerId: '550214',
	};
	await api.tickets.create(ticket);
	expect(sent().body).toEqual({
		ticket: {
			subject: 'Invoice',
			message: 'Hello',
			inbox: { id: 9760, type: 'inboxes' },
			customer: { id: 550214, type: 'customers' },
			notifyCustomer: false,
		},
	});
	await api.tickets.createAndEmail({
		...ticket,
		customerId: undefined,
		customerEmail: 'joe@acme.test',
	});
	expect(sent().body.ticket).toMatchObject({
		customer: { email: 'joe@acme.test' },
		notifyCustomer: true,
	});
	for (const id of ['tickets.create', 'tickets.createAndEmail'] as const) {
		expect(takes(id, { ...ticket, customerEmail: 'joe@acme.test' })).toBe(
			false,
		);
		expect(takes(id, { ...ticket, customerId: undefined })).toBe(false);
		expect(takes(id, { ...ticket, notifyCustomer: true })).toBe(false);
	}
	// A copy would be an email, so the quiet call has none.
	expect(takes('tickets.create', { ...ticket, cc: ['joe@acme.test'] })).toBe(
		false,
	);
});

test('a note and a draft never go to the customer', async () => {
	answers({ message: { id: 5, threadType: 'note' } }, 201);
	await api.messages.addNote({
		ticketId: 7,
		message: 'Ask billing',
		mentionIds: [238860],
	});
	expect(sent().body).toEqual({
		message: 'Ask billing',
		mentions: [{ id: 238860, type: 'users' }],
		threadType: 'note',
		isDraft: false,
	});
	await api.messages.saveDraft({ ticketId: 7, message: 'Hi Joe' });
	expect(sent().body).toEqual({
		message: 'Hi Joe',
		threadType: 'message',
		isDraft: true,
	});
	await api.messages.reply({ ticketId: 7, message: 'Hi Joe', statusId: 5 });
	expect(sent().body).toEqual({
		message: 'Hi Joe',
		status: { id: 5, type: 'ticketstatuses' },
		threadType: 'message',
		isDraft: false,
	});
	for (const id of [
		'messages.addNote',
		'messages.saveDraft',
		'messages.reply',
	] as const)
		for (const extra of [
			{ threadType: 'message' },
			{ isDraft: false },
			{ to: 'joe@acme.test' },
		])
			expect(takes(id, { ticketId: 7, message: 'Hi', ...extra })).toBe(false);
	expect(
		takes('messages.addNote', {
			ticketId: 7,
			message: 'Hi',
			cc: ['joe@acme.test'],
		}),
	).toBe(false);
	expect(endpointMeta['messages.reply']).toMatchObject({
		riskLevel: 'destructive',
		irreversible: true,
	});
	expect(endpointMeta['messages.addNote'].riskLevel).toBe('destructive');
});

test('correcting a message sends nothing unless asked', async () => {
	answers({ message: { id: 5 } });
	await api.messages.update({ ticketId: 7, messageId: 5, message: 'Better' });
	expect(sent().body).toEqual({ message: 'Better', resendNotification: false });
	mock.mockImplementation(async (_, init) =>
		Response.json(
			init?.method === 'GET'
				? {
						messages: [
							{ id: 5, threadType: 'message' },
							{ id: 6, threadType: { id: 3, name: 'note' } },
						],
					}
				: { message: { id: 5 } },
		),
	);
	await api.messages.updateAndResend({
		ticketId: 7,
		messageId: 5,
		message: 'Better',
	});
	expect(sent().body).toEqual({ message: 'Better', resendNotification: true });
	// A note is for the team, and what the ticket does not show may be one.
	mock.mockClear();
	await expect(
		api.messages.updateAndResend({
			ticketId: 7,
			messageId: 6,
			message: 'Better',
		}),
	).rejects.toMatchObject({
		status: 400,
		body: { message: expect.stringContaining('This is a note for your team') },
	});
	await expect(
		api.messages.updateAndResend({
			ticketId: 7,
			messageId: 9,
			message: 'Better',
		}),
	).rejects.toThrow('Nothing was changed or sent.');
	expect(mock.mock.calls.every(([, init]) => init?.method === 'GET')).toBe(
		true,
	);
});

test('an ordinary change of a ticket cannot solve, move or hand it to another customer', () => {
	for (const extra of [
		{ statusId: 5 },
		{ inboxId: 1 },
		{ customerId: 1 },
		{ state: 'deleted' },
		{ ticket: {} },
	])
		expect(
			takes('tickets.update', { ticketId: 1, subject: 'New', ...extra }),
		).toBe(false);
	expect(takes('tickets.update', { ticketId: 1 })).toBe(false);
	for (const id of [
		'tickets.setStatus',
		'tickets.moveToInbox',
		'tickets.setCustomer',
		'tickets.share',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
	expect(takes('tickets.setStatus', { ticketId: 1 })).toBe(false);
});

test('tags are added and taken off one by one, as the guide shows it', async () => {
	answers({ ticket: { id: 83654453 } });
	await api.tickets.update({
		ticketId: 83654453,
		addTagIds: [7],
		removeTagIds: ['2'],
	});
	expect(sent().body).toEqual({
		ticket: {
			tags: [
				{ id: 7, type: 'tags' },
				{ id: 2, type: 'tags', delete: true },
			],
		},
	});
});

test('who sees the tickets of a company is its own decision', async () => {
	answers({ company: { id: 16 }, customer: { id: 1 } }, 201);
	await api.companies.create({ name: 'Acme' });
	expect(sent().body).toEqual({ company: { name: 'Acme', permission: 'own' } });
	await api.customers.create({ email: 'joe@acme.test' });
	expect(sent().body).toEqual({
		customer: { email: 'joe@acme.test', sendWelcomeEmail: false },
	});
	for (const extra of [
		{ permission: 'all' },
		{ companyId: 1 },
		{ email: 'eve@acme.test' },
		{ password: 'x' },
		{ trusted: true },
	])
		expect(
			takes('customers.update', { customerId: 1, firstName: 'Joe', ...extra }),
		).toBe(false);
	expect(takes('companies.update', { companyId: 1, permission: 'all' })).toBe(
		false,
	);
	expect(
		takes('customers.create', { email: 'joe@acme.test', companyId: 1 }),
	).toBe(false);
	expect(takes('customers.setCompany', { customerId: 1 })).toBe(false);
});

test('an article is written as a draft', async () => {
	answers({ helpdocarticle: { id: 3 } }, 201);
	await api.helpDocs.createArticle({
		siteId: 1,
		title: 'Reset',
		contents: '<p>Hi</p>',
		categoryIds: ['4'],
	});
	expect(sent().body).toEqual({
		helpdocarticle: {
			title: 'Reset',
			contents: '<p>Hi</p>',
			categories: [4],
			status: 'draft',
		},
	});
	expect(
		takes('helpDocs.updateArticle', {
			siteId: 1,
			articleId: 3,
			status: 'published',
		}),
	).toBe(false);
	expect(takes('helpDocs.updateArticle', { siteId: 1, articleId: 3 })).toBe(
		false,
	);
	expect(
		takes('helpDocs.updateArticle', {
			siteId: 1,
			articleId: 3,
			isPrivate: false,
		}),
	).toBe(false);
});

test('a filter goes out as JSON and never asks for passwords', async () => {
	answers({ customers: [] });
	const filter: Record<string, never> = JSON.parse(
		'{"$or":[{"firstName":"Joe"},{"updatedAt":{"$gte":"2026-04-01"}}]}',
	);
	await api.customers.list({
		filter,
		includes: ['companies', 'users'],
		pageSize: 5,
	});
	expect(JSON.parse(sent().url.searchParams.get('filter')!)).toEqual(filter);
	expect(sent().url.searchParams.get('includes')).toBe('companies,users');
	for (const wrong of [
		{},
		{ password: { $contains: 'a' } },
		{ $and: [{ password: 'a' }] },
		{ token: 'a' },
	])
		expect(takes('customers.list', { filter: wrong })).toBe(false);
	expect(
		takes('customers.list', { orderBy: 'createdAt', orderMode: 'down' }),
	).toBe(false);
	expect(takes('inboxes.list', { includes: ['oauth2tokens'] })).toBe(false);
	expect(takes('inboxes.list', { includes: ['all'] })).toBe(false);
});

test('a sender is somebody, not everybody', () => {
	for (const term of [
		'spammer@acme.test',
		'acme.test',
		'127.0.0.1',
		' acme.test ',
	])
		expect(takes('spamRules.create', { term, type: 'blacklist' })).toBe(true);
	for (const term of [
		'*',
		'**',
		'*@*',
		'@',
		' ',
		'.',
		'*.test',
		'com',
		'.org',
		'@net',
		'de',
		'co.uk',
	])
		expect(takes('spamRules.create', { term, type: 'blacklist' })).toBe(false);
	expect(takes('customers.list', { orderBy: 'password' })).toBe(false);
	expect(takes('customers.search', { orderBy: 'lastName,createdAt' })).toBe(
		true,
	);
});

test('a search names its lists the way Desk reads them', async () => {
	answers({ tickets: [] });
	await api.tickets.search({
		search: 'invoice',
		statusIds: [1, 3],
		excludeTagIds: [9],
	});
	expect([...sent().url.searchParams]).toEqual([
		['search', 'invoice'],
		['statuses', '1'],
		['statuses', '3'],
		['excludeTags', '9'],
	]);
	answers({ customers: [] });
	await api.customers.search({ companyIds: [16] });
	expect([...sent().url.searchParams]).toEqual([['companies[]', '16']]);
});

test('leaves out passwords, keys and open file addresses, also in what comes along', async () => {
	answers({
		inbox: {
			id: 1,
			name: 'Support',
			smtpPassword: 'hunter2',
			oauth2token: { id: 4 },
		},
		included: {
			oauth2tokens: [{ id: 4, tokenType: 'bearer' }],
			files: [
				{
					id: 7,
					filename: 'a.pdf',
					downloadURL: 'https://files.example/a?proxyKey=1',
					proxyKey: 'open',
				},
			],
			users: [{ id: 2, ldKey: 'hidden', email: 'jane@acme.test' }],
		},
	});
	expect(await api.inboxes.get({ inboxId: 1 })).toEqual({
		inbox: { id: 1, name: 'Support' },
		included: {
			files: [{ id: 7, filename: 'a.pdf' }],
			users: [{ id: 2, email: 'jane@acme.test' }],
		},
	});
});

test('a change is done only when the answer names the record', async () => {
	for (const body of [
		{},
		{ ticket: {} },
		{ errors: [{ code: 'E9' }] },
		{ message: 'Failed' },
	]) {
		answers(body);
		await expect(
			api.tickets.assign({ ticketId: 1, agentId: 2 }),
		).rejects.toThrow();
		await expect(
			api.messages.reply({ ticketId: 1, message: 'Hi' }),
		).rejects.toThrow();
	}
});

test('a file kept elsewhere is read without the key', async () => {
	const place = 'https://files.example/a.pdf?sig=private';
	const moved = (location?: string) =>
		mock.mockImplementation(
			async () =>
				new Response(null, {
					status: 302,
					headers: location ? { Location: location } : {},
				}),
		);
	const get = () => api.tickets.downloadFile({ ticketId: 1, fileId: 2 });
	moved(place);
	const bytes = Buffer.from('Hello');
	fetched.mockResolvedValueOnce({
		bytes,
		filename: 'a.pdf',
		contentType: 'application/pdf',
		file: new File([bytes], 'a.pdf'),
	});
	await expect(get()).resolves.toMatchObject({
		byteLength: 5,
		contentType: 'application/pdf',
		filename: 'a.pdf',
	});
	// Corsair's own download: it takes the address alone, and only a public one.
	expect(fetched).toHaveBeenLastCalledWith(
		{ url: place },
		{ httpsOnly: true, maxBytes: expect.any(Number) },
	);
	// A refusal of the file server is no file, though the address gives it a name.
	const refusal = Buffer.from('{"success":false,"error":"not available"}');
	const gives = (filename: string, contentType: string, content = bytes) =>
		fetched.mockResolvedValueOnce({
			bytes: content,
			filename,
			contentType,
			file: new File([new Uint8Array(content)], filename),
		});
	gives('a.pdf', 'application/json', refusal);
	await expect(get()).rejects.toThrow('the answer reports an error');
	gives('a.pdf', 'text/html');
	await expect(get()).rejects.toThrow('a web page came back');
	// A name of its own says that it is the file, whatever stands in it.
	for (const [name, type, content] of [
		['result.json', 'application/json', refusal],
		['page.html', 'text/html', bytes],
		['report+2026, "final".csv', 'text/csv', bytes],
		['Übersicht.csv', 'application/octet-stream', bytes],
	] as const) {
		gives(name, type, content);
		await expect(get()).resolves.toMatchObject({
			filename: name,
			contentType: type,
			byteLength: content.length,
		});
	}
	// So does JSON that is no refusal, by the name in its address.
	gives('a.pdf', 'application/json', Buffer.from('{"total":3}'));
	await expect(get()).resolves.toMatchObject({ filename: 'a.pdf' });
	fetched.mockRejectedValueOnce(new Error('private'));
	const failed = get();
	await expect(failed).rejects.toThrow(
		'could not be read from where it is kept',
	);
	await expect(failed).rejects.not.toThrow('private');
	for (const location of [undefined, 'http://files.example/a.pdf', '/local']) {
		moved(location);
		await expect(get()).rejects.toThrow('without an address');
	}
	moved('https://127.0.0.1/a.pdf');
	await expect(get()).rejects.toThrow(
		'could not be read from where it is kept',
	);
});

test('an id is a number, so no word reaches the calls for many records', async () => {
	// DELETE /tickets/delete.json deletes what a filter matches, and /tickets/emptytrash.json empties the trash.
	const words = [
		'delete',
		'update',
		'restore',
		'emptytrash',
		'triggerapply',
		'reorder',
		'draft',
		'merge',
		'0',
		'-1',
		'1.5',
		'1e3',
		'01',
		'9'.repeat(16),
	];
	let checked = 0;
	for (const [id, { path }] of Object.entries(routes))
		for (const [, name] of path.matchAll(/\{(\w+)\}/g)) {
			// The union of all inputs is too large to infer, so the fields are read by name and take any value.
			const shape = inputs[id as keyof typeof inputs] as unknown as {
				shape: Record<
					string,
					{ safeParse(value: unknown): { success: boolean } }
				>;
			};
			for (const word of words)
				expect([
					id,
					name,
					word,
					shape.shape[name!]!.safeParse(word).success,
				]).toEqual([id, name, word, false]);
			for (const number of [7, '7'])
				expect(shape.shape[name!]!.safeParse(number).success).toBe(true);
			checked++;
		}
	expect(checked).toBeGreaterThan(70);
	await expect(api.tickets.delete({ ticketId: 'delete' })).rejects.toThrow(
		'Give the number of the record',
	);
	expect(mock).not.toHaveBeenCalled();
});

test('the key goes only to a site of Teamwork', () => {
	for (const [given, base] of [
		['acme', 'https://acme.teamwork.com'],
		['acme.eu', 'https://acme.eu.teamwork.com'],
		[' https://Acme.teamwork.com/desk/tickets/1 ', 'https://acme.teamwork.com'],
		['acme.eu.teamwork.com', 'https://acme.eu.teamwork.com'],
	] as const)
		expect(baseOf('users.getMe', given)).toBe(base);
	for (const wrong of [
		'',
		'www',
		'eu',
		'www.teamwork.com',
		'support.example.com',
		'acme.teamwork.com.evil.test',
		'evil.test/acme.teamwork.com',
		'acme@evil.test',
		'a b',
		'acme:8080',
		'http://acme.teamwork.com',
		'.eu',
		'acme.us',
	])
		expect(() => baseOf('users.getMe', wrong)).toThrow(
			'needs the name of your site',
		);
});

test('says which fault it was without repeating the answer', async () => {
	answers(
		{
			errors: [
				{
					id: '9034a034',
					title: 'Unauthenticated',
					code: 'E5',
					detail: 'private words',
				},
			],
		},
		401,
	);
	await expect(api.users.getMe({})).rejects.toThrow(
		/401 E5\): the API key was not accepted\. It has to be a v2 key/,
	);
});

test('a note that Desk did not save as a note is never reported as done', async () => {
	const note = (saved: object, listed?: object[]) => {
		mock.mockReset().mockImplementation(async (_, init) =>
			Response.json(init?.method === 'GET' ? { messages: listed } : saved, {
				status: init?.method === 'GET' ? 200 : 201,
			}),
		);
		return api.messages.addNote({ ticketId: 7, message: 'Ask billing' });
	};
	// Every way in which the guides write it.
	for (const threadType of ['note', 3, { id: 3, name: 'note' }]) {
		await expect(
			note({ message: { id: 5, threadType } }),
		).resolves.toMatchObject({ message: { id: 5 } });
		expect(mock).toHaveBeenCalledTimes(1);
		await expect(
			note({ message: { id: 5 } }, [
				{ id: 4, threadType: 1 },
				{ id: 5, threadType },
			]),
		).resolves.toMatchObject({ message: { id: 5 } });
	}
	for (const threadType of ['message', 1, { id: 1, name: 'message' }]) {
		await expect(note({ message: { id: 5, threadType } })).rejects.toThrow(
			'did not save this as a note, so it can have gone to the customer. Look at the ticket',
		);
		await expect(
			note({ message: { id: 5 } }, [{ id: 5, threadType }]),
		).rejects.toMatchObject({
			body: {
				message: expect.stringContaining('it can have gone to the customer'),
			},
		});
	}
	await expect(note({ message: { id: 5 } }, [])).rejects.toThrow(
		'does not say whether this was saved as a note',
	);
	// The reference shows the ticket as the answer. Then the text tells which message it is.
	const others = { id: 4, htmlBody: '<p>Hello</p>', threadType: 'message' };
	await expect(
		note({ ticket: { id: 7 } }, [
			others,
			{ id: 5, htmlBody: '<p>Ask&nbsp;billing</p>', threadType: 'note' },
		]),
	).resolves.toMatchObject({ ticket: { id: 7 } });
	await expect(
		note({ ticket: { id: 7 } }, [
			others,
			{ id: 5, htmlBody: 'Ask billing', threadType: 'message' },
		]),
	).rejects.toThrow('it can have gone to the customer');
	// An older note with the same text says nothing about the new one, in whatever order they come.
	const twins = [
		{ id: 3, htmlBody: 'Ask billing', threadType: 'note' },
		{ id: 9, htmlBody: 'Ask billing', threadType: 'message' },
	];
	const older = [
		{ ...twins[0]!, threadType: 'message' },
		{ ...twins[1]!, threadType: 'note' },
	];
	for (const listed of [twins, [...twins].reverse(), older])
		await expect(note({ ticket: { id: 7 } }, listed)).rejects.toThrow(
			'it can have gone to the customer',
		);
	// Desk can write the same text in another way, and what looks like a tag can be text.
	mock.mockReset().mockImplementation(async (_, init) =>
		Response.json(
			init?.method === 'GET'
				? {
						messages: [
							{
								id: 5,
								htmlBody: '<p>2 &lt; 3 and 5 &gt; 4</p>',
								threadType: 'note',
							},
						],
					}
				: { ticket: { id: 7 } },
		),
	);
	await expect(
		api.messages.addNote({
			ticketId: 7,
			message: `2 < 3 and 5 > 4${'<'.repeat(64_000)}`,
		}),
	).resolves.toMatchObject({ ticket: { id: 7 } });
	// When each of them is a note, ours is one too.
	await expect(
		note(
			{ ticket: { id: 7 } },
			twins.map((twin) => ({ ...twin, threadType: 'note' })),
		),
	).resolves.toMatchObject({ ticket: { id: 7 } });
	answers({ message: { id: 5, isDraft: false } }, 201);
	await expect(
		api.messages.saveDraft({ ticketId: 7, message: 'Hi' }),
	).rejects.toThrow('this is no draft, so it can have been sent');
	answers({ message: { id: 5 } }, 201);
	await expect(
		api.messages.saveDraft({ ticketId: 7, message: 'Hi' }),
	).resolves.toMatchObject({ message: { id: 5 } });
});

test('looks for a message on the later pages of a long ticket too', async () => {
	const asked: (string | null)[] = [];
	mock.mockImplementation(async (address, init) => {
		if (init?.method !== 'GET') return Response.json({ message: { id: 5 } });
		const page = new URL(String(address)).searchParams.get('page');
		asked.push(page);
		return Response.json({
			messages: [{ id: page === '12' ? 5 : 1, threadType: 'message' }],
			pagination: { hasMorePages: true },
		});
	});
	await api.messages.updateAndResend({
		ticketId: 7,
		messageId: 5,
		message: 'Better',
	});
	expect(asked).toHaveLength(12);
	expect(asked.slice(0, 2)).toEqual([null, '2']);
	// A list that never ends stops after some time.
	let now = 0;
	const clock = jest.spyOn(Date, 'now').mockImplementation(() => (now += 4000));
	try {
		asked.length = 0;
		await expect(
			api.messages.updateAndResend({
				ticketId: 7,
				messageId: 99,
				message: 'Better',
			}),
		).rejects.toThrow(
			'too long to find this message in it. Nothing was changed or sent.',
		);
		expect(asked.length).toBeLessThan(10);
	} finally {
		clock.mockRestore();
	}
});

test('a page that never comes ends the search, and nothing is sent', async () => {
	jest.useFakeTimers();
	try {
		mock.mockImplementation(() => new Promise(() => {}));
		const failed = expect(
			api.messages.updateAndResend({
				ticketId: 7,
				messageId: 5,
				message: 'Better',
			}),
		).rejects.toThrow('Nothing was changed or sent.');
		await jest.advanceTimersByTimeAsync(20_000);
		await failed;
		expect(mock.mock.calls.map(([, init]) => init?.method)).toEqual(['GET']);
	} finally {
		jest.useRealTimers();
	}
});

test('an empty text never goes out', () => {
	for (const message of [
		'',
		'   ',
		'<p></p>',
		'<p>&nbsp;</p><br/>',
		'<!-- draft -->',
		'<p><!-- a\nb --></p>',
		'<!-- <img src="https://acme.test/a.png"> -->',
		'<!-- <img src="https://acme.test/a.png">',
		'<!---->'.repeat(64_000),
	]) {
		for (const id of [
			'messages.reply',
			'messages.addNote',
			'messages.saveDraft',
		] as const)
			expect(takes(id, { ticketId: 7, message })).toBe(false);
		expect(
			takes('messages.updateAndResend', { ticketId: 7, messageId: 5, message }),
		).toBe(false);
		expect(
			takes('tickets.createAndEmail', {
				subject: 'Invoice',
				message,
				inboxId: 1,
				customerId: 2,
			}),
		).toBe(false);
	}
	expect(
		takes('messages.reply', {
			ticketId: 7,
			message: '<img src="https://acme.test/a.png">',
		}),
	).toBe(true);
	expect(
		takes('messages.reply', {
			ticketId: 7,
			message: '<!-- a --><p>Hi</p><!-- b -->',
		}),
	).toBe(true);
	// One pass over the text: a pattern took seconds for comments that never end.
	// CPU time, because the clock also counts the time other suites take.
	const before = process.cpuUsage();
	for (const many of ['<!--', '<img ', '<!-- <img ']) {
		const long = many.repeat(64_000);
		expect(
			takes('messages.reply', { ticketId: 7, message: `<p>Hi</p>${long}` }),
		).toBe(true);
		expect([
			many,
			takes('messages.reply', { ticketId: 7, message: long }),
		]).toEqual([many, many === '<img ']);
	}
	const { user, system } = process.cpuUsage(before);
	expect(user + system).toBeLessThan(1_000_000);
	for (const link of [
		'<https://acme.test>',
		'<joe@acme.test>',
		'[Link](https://acme.test)',
		'2 < 3',
	])
		expect(
			takes('messages.reply', {
				ticketId: 7,
				editMethod: 'markdown',
				message: link,
			}),
		).toBe(true);
});

test('the same tag is not added and taken off, or merged with itself', () => {
	expect(
		takes('tickets.update', {
			ticketId: 1,
			addTagIds: [7],
			removeTagIds: ['7'],
		}),
	).toBe(false);
	expect(takes('tags.merge', { name: 'Billing', tagIds: [7, '7'] })).toBe(
		false,
	);
	expect(takes('tags.merge', { name: 'Billing', tagIds: [7, 8] })).toBe(true);
});

test('a time log is read in both spellings', async () => {
	const log = {
		ticketId: 7,
		seconds: 1800,
		date: '2026-12-15T09:00:00Z',
		billable: false,
	};
	for (const name of ['timelog', 'timeLog']) {
		answers({ [name]: { id: 4 } }, 201);
		await expect(api.timelogs.create(log)).resolves.toMatchObject({
			timelog: { id: 4 },
		});
	}
	answers({ timeLogs: [{ id: 4 }] });
	await expect(api.timelogs.list({})).resolves.toMatchObject({
		timelogs: [{ id: 4 }],
	});
});

test('waits as long as Desk says, in its own header too', async () => {
	for (const [header, wait] of [
		['7200', 7_200_000],
		['0', 0],
	] as const) {
		mock.mockImplementation(
			async () =>
				new Response(null, {
					status: 429,
					headers: { 'Retry-After': header, 'X-Rate-Limit-Reset': '20' },
				}),
		);
		await expect(
			api.messages.reply({ ticketId: 7, message: 'Hi' }),
		).rejects.toMatchObject({ status: 429, retryAfter: wait });
	}
	mock.mockImplementation(
		async () =>
			new Response(null, {
				status: 429,
				headers: {
					'Retry-After': new Date(Date.now() + 7_200_000).toUTCString(),
				},
			}),
	);
	const late = await api.messages
		.reply({ ticketId: 7, message: 'Hi' })
		.catch((error) => error);
	expect(late.retryAfter).toBeGreaterThan(7_000_000);
	mock.mockImplementation(
		async () =>
			new Response(null, {
				status: 429,
				headers: { 'X-Rate-Limit-Reset': '20' },
			}),
	);
	await expect(
		api.messages.reply({ ticketId: 7, message: 'Hi' }),
	).rejects.toMatchObject({ status: 429, retryAfter: 20_000 });
	mock.mockImplementation(
		async () =>
			new Response(null, {
				status: 429,
				headers: { 'X-Rate-Limit-Reset': '1798761600' },
			}),
	);
	await expect(
		api.messages.reply({ ticketId: 7, message: 'Hi' }),
	).rejects.toMatchObject({ status: 429, retryAfter: undefined });
});
