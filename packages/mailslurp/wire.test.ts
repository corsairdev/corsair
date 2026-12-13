import { createCorsair } from 'corsair/core';
import { mailslurp } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [mailslurp({ key })] }).mailslurp.api;

it('inboxes.count sends the documented GET request', async () => {
	const fixture = { totalElements: 1 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.inboxes.count({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailslurp.com/inboxes/count',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('inboxes.count rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.inboxes.count({})).rejects.toThrow(/response/);
});

it('inboxes.list sends the documented GET request', async () => {
	const fixture = {
		content: [
			{
				id: '5e6665b0-c276-494f-abfc-01e7b1151461',
				emailAddress: 'test@example.org',
				createdAt: '2026-01-21T15:00:00Z',
			},
		],
		totalElements: 1,
		totalPages: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.inboxes.list({ page: 0, size: 20, tag: 'qa', sort: 'DESC' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailslurp.com/inboxes/paginated',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '0',
		size: '20',
		tag: 'qa',
		sort: 'DESC',
	});
	expect(init?.body).toBeUndefined();
});
it('inboxes.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.inboxes.list({ page: 0, size: 20, tag: 'qa', sort: 'DESC' }),
	).rejects.toThrow(/response/);
});

it('inboxes.get sends the documented GET request', async () => {
	const fixture = {
		id: '5e6665b0-c276-494f-abfc-01e7b1151461',
		emailAddress: 'test@example.org',
		createdAt: '2026-01-21T15:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.inboxes.get({ inboxId: '5e6665b0-c276-494f-abfc-01e7b1151461' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailslurp.com/inboxes/5e6665b0-c276-494f-abfc-01e7b1151461',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('inboxes.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.inboxes.get({ inboxId: '5e6665b0-c276-494f-abfc-01e7b1151461' }),
	).rejects.toThrow(/response/);
});

it('inboxes.countEmails sends the documented GET request', async () => {
	const fixture = { totalElements: 2 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.inboxes.countEmails({
			inboxId: '5e6665b0-c276-494f-abfc-01e7b1151461',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailslurp.com/inboxes/5e6665b0-c276-494f-abfc-01e7b1151461/emails/count',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('inboxes.countEmails rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.inboxes.countEmails({
			inboxId: '5e6665b0-c276-494f-abfc-01e7b1151461',
		}),
	).rejects.toThrow(/response/);
});

it('emails.unreadCount sends the documented GET request', async () => {
	const fixture = { count: 1 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.emails.unreadCount({
			inboxId: '5e6665b0-c276-494f-abfc-01e7b1151461',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailslurp.com/emails/unreadCount',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		inboxId: '5e6665b0-c276-494f-abfc-01e7b1151461',
	});
	expect(init?.body).toBeUndefined();
});
it('emails.unreadCount rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.emails.unreadCount({ inboxId: '5e6665b0-c276-494f-abfc-01e7b1151461' }),
	).rejects.toThrow(/response/);
});

it('emails.list sends the documented GET request', async () => {
	const fixture = {
		content: [
			{
				id: '804ac929-7c46-404f-a166-72c6b3cea049',
				inboxId: '5e6665b0-c276-494f-abfc-01e7b1151461',
				read: false,
				subject: 'Receipt',
				createdAt: '2026-01-21T15:00:00Z',
			},
		],
		totalElements: 1,
		totalPages: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.emails.list({
			inboxId: '5e6665b0-c276-494f-abfc-01e7b1151461',
			page: 0,
			size: 20,
			unreadOnly: true,
			searchFilter: 'Receipt & tax',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.mailslurp.com/emails');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		inboxId: '5e6665b0-c276-494f-abfc-01e7b1151461',
		page: '0',
		size: '20',
		unreadOnly: 'true',
		searchFilter: 'Receipt & tax',
	});
	expect(init?.body).toBeUndefined();
});
it('emails.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.emails.list({
			inboxId: '5e6665b0-c276-494f-abfc-01e7b1151461',
			page: 0,
			size: 20,
			unreadOnly: true,
			searchFilter: 'Receipt & tax',
		}),
	).rejects.toThrow(/response/);
});

it('emails.get sends the documented GET request', async () => {
	const fixture = {
		id: '804ac929-7c46-404f-a166-72c6b3cea049',
		inboxId: '5e6665b0-c276-494f-abfc-01e7b1151461',
		read: false,
		subject: 'Receipt',
		createdAt: '2026-01-21T15:00:00Z',
		body: 'Thanks',
		to: ['test@example.org'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.emails.get({ emailId: '804ac929-7c46-404f-a166-72c6b3cea049' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailslurp.com/emails/804ac929-7c46-404f-a166-72c6b3cea049',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('emails.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.emails.get({ emailId: '804ac929-7c46-404f-a166-72c6b3cea049' }),
	).rejects.toThrow(/response/);
});

it('emails.textLines sends the documented GET request', async () => {
	const fixture = { body: 'Thanks', lines: ['Thanks'] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.emails.textLines({
			emailId: '804ac929-7c46-404f-a166-72c6b3cea049',
			decodeHtmlEntities: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailslurp.com/emails/804ac929-7c46-404f-a166-72c6b3cea049/textLines',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		decodeHtmlEntities: 'true',
	});
	expect(init?.body).toBeUndefined();
});
it.each(['\n', '\r\n', ' ', ' | '])(
	'preserves the exact textLines separator %j in the query string',
	async (lineSeparator) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ body: 'Thanks', lines: ['Thanks'] }),
			);
		await api.emails.textLines({
			emailId: '804ac929-7c46-404f-a166-72c6b3cea049',
			lineSeparator,
		});
		const [target] = wire.mock.calls[0]!;
		expect(new URL(String(target)).searchParams.get('lineSeparator')).toBe(
			lineSeparator,
		);
	},
);
it('emails.textLines rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.emails.textLines({
			emailId: '804ac929-7c46-404f-a166-72c6b3cea049',
			decodeHtmlEntities: true,
		}),
	).rejects.toThrow(/response/);
});

it('emails.queryHtml sends the documented GET request', async () => {
	const fixture = { body: '<p class="receipt">Thanks</p>', lines: ['Thanks'] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.emails.queryHtml({
			emailId: '804ac929-7c46-404f-a166-72c6b3cea049',
			htmlSelector: '.receipt',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailslurp.com/emails/804ac929-7c46-404f-a166-72c6b3cea049/htmlQuery',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		htmlSelector: '.receipt',
	});
	expect(init?.body).toBeUndefined();
});
it('emails.queryHtml rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.emails.queryHtml({
			emailId: '804ac929-7c46-404f-a166-72c6b3cea049',
			htmlSelector: '.receipt',
		}),
	).rejects.toThrow(/response/);
});

it('emails.listAttachments sends the documented GET request', async () => {
	const fixture = [
		{
			id: 'item',
			name: 'receipt.pdf',
			contentType: 'application/pdf',
			contentLength: 315,
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.emails.listAttachments({
			emailId: '804ac929-7c46-404f-a166-72c6b3cea049',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailslurp.com/emails/804ac929-7c46-404f-a166-72c6b3cea049/attachments',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('emails.listAttachments rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.emails.listAttachments({
			emailId: '804ac929-7c46-404f-a166-72c6b3cea049',
		}),
	).rejects.toThrow(/response/);
});
