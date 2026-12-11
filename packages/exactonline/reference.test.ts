import { createCorsair } from 'corsair/core';
import { exactonline } from './index';

const division = 123456;
const recordId = '5b3debef-9b1c-4bcd-b7ae-003e8d4139df';
const api = () =>
	createCorsair({
		plugins: [exactonline({ key: 'mock-exact-token', site: 'uk' })],
	}).exactonline.api;
function reply(body: unknown, status = 200, headers?: Record<string, string>) {
	return jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(body === undefined ? undefined : JSON.stringify(body), {
			status,
			headers,
		}),
	);
}

it('follows the documented OData skip token in the selected country site', async () => {
	const next = `https://start.exactonline.co.uk/api/v1/123456/crm/Accounts?$skiptoken=guid'${recordId}'`;
	const fetch = reply({
		d: { results: [{ ID: recordId, Name: 'Northwind Trading' }], __next: next },
	});
	fetch.mockResolvedValueOnce(
		new Response(JSON.stringify({ d: { results: [] } })),
	);
	await expect(
		api().accounts.list({ division, filter: "Code eq '1000'", top: 1 }),
	).resolves.toEqual({
		items: [{ ID: recordId, Name: 'Northwind Trading' }],
		nextSkipToken: `guid'${recordId}'`,
	});
	await expect(
		api().accounts.list({
			division,
			filter: "Code eq '1000'",
			top: 1,
			skipToken: `guid'${recordId}'`,
		}),
	).resolves.toEqual({ items: [] });
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://start.exactonline.co.uk/api/v1/123456/crm/Accounts?%24top=1&%24filter=Code+eq+%271000%27',
	);
	expect(fetch.mock.calls[1]?.[0]).toBe(
		`https://start.exactonline.co.uk/api/v1/123456/crm/Accounts?%24top=1&%24skiptoken=guid%27${recordId}%27&%24filter=Code+eq+%271000%27`,
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer mock-exact-token');
});

it('sends an invoice with its lines using Exact Online field capitalization', async () => {
	const fetch = reply({ d: { InvoiceID: recordId, OrderNumber: 381 } }, 201);
	const body = {
		Journal: '70',
		OrderedBy: recordId,
		SalesInvoiceLines: [{ Item: recordId, Quantity: 1, UnitPrice: 100 }],
	};
	await expect(
		api().salesInvoices.create({ division, ...body }),
	).resolves.toHaveProperty('InvoiceID', recordId);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://start.exactonline.co.uk/api/v1/123456/salesinvoice/SalesInvoices',
	);
	expect(request?.method).toBe('POST');
	expect(JSON.parse(String(request?.body))).toEqual(body);
});

it('deletes a CRM account with OData guid syntax', async () => {
	const fetch = reply(undefined, 204);
	await expect(api().accounts.delete({ division, recordId })).resolves.toEqual({
		success: true,
		status: 204,
	});
	expect(fetch.mock.calls[0]).toEqual([
		`https://start.exactonline.co.uk/api/v1/123456/crm/Accounts(guid'${recordId}')`,
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	]);
});

it.each(['', ' ', '-'])(
	'preserves the OData error reason for punctuation-only remarks (%j)',
	async (Remarks) => {
		reply(
			{
				error: {
					code: '',
					message: { lang: 'en-US', value: 'An account name is required.' },
				},
			},
			400,
		);
		await expect(
			api().accounts.update({ division, recordId, Remarks }),
		).rejects.toMatchObject({
			status: 400,
			message: 'ExactOnline 400: An account name is required.',
		});
	},
);

it('reports exhausted daily quota without retrying', async () => {
	const fetch = reply(
		{
			error: { message: { lang: 'en-US', value: 'Daily rate limit reached' } },
		},
		429,
		{ 'X-RateLimit-Remaining': '0' },
	);
	await expect(
		api().accounts.list({ division, filter: "Code eq '1000'" }),
	).rejects.toMatchObject({
		status: 429,
		message: expect.stringContaining('Daily rate limit reached'),
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});
