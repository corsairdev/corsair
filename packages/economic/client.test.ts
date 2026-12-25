import { createCorsair } from 'corsair/core';
import { economic } from './index';

const app = createCorsair({
	plugins: [
		economic({
			key: 'grant',
			appSecretToken: 'app',
			permissions: { mode: 'open' },
		}),
	],
}).economic.api;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const sent = (n = 0) => ({
	url: String(mock.mock.calls[n]?.[0]),
	headers: new Headers(mock.mock.calls[n]?.[1]?.headers),
	body: JSON.parse(String(mock.mock.calls[n]?.[1]?.body ?? 'null')),
});

it('sends both tokens to the host of each API', async () => {
	mock.mockImplementation(async () => Response.json({ items: [], self: 'a' }));
	await app.agreement.get({});
	await app.customers.list({});
	expect([0, 1].map((n) => new URL(sent(n).url).host)).toEqual([
		'restapi.e-conomic.com',
		'apis.e-conomic.com',
	]);
	for (const n of [0, 1]) {
		expect(sent(n).headers.get('X-AgreementGrantToken')).toBe('grant');
		expect(sent(n).headers.get('X-AppSecretToken')).toBe('app');
	}
});

it('writes years and product numbers the way the older API reads them', async () => {
	mock.mockImplementation(async () =>
		Response.json({ collection: [], product: {} }),
	);
	await app.accountingYears.listEntries({ accountingYear: '2025/2026' });
	expect(sent().url).toBe(
		'https://restapi.e-conomic.com/accounting-years/2025_6_2026/entries',
	);
	// The example of the vendor.
	await app.customers.getLineTemplate({
		customerNumber: 1,
		productNumber: 'My Awesome Product_Discount5%',
	});
	expect(new URL(sent(1).url).pathname).toBe(
		'/customers/1/templates/invoiceline/My_9_Awesome_9_Product_8_Discount5_3_',
	);
});

it('names the wrong fields of both kinds of refusals', async () => {
	// The older API: fields are keys.
	mock.mockResolvedValueOnce(
		Response.json(
			{
				message: 'Validation failed. 1 error found.',
				errorCode: 'E04300',
				errors: {
					name: { errors: [{ errorMessage: 'Private', errorCode: 'E04020' }] },
				},
			},
			{ status: 400 },
		),
	);
	await expect(app.units.create({ name: 'Hours' })).rejects.toThrow(
		'e-conomic units.create failed (400 E04300): the request was not accepted. Check name.',
	);
	// The newer APIs: fields are in a list.
	mock.mockResolvedValueOnce(
		Response.json(
			{
				title: 'Validation failed',
				errorCode: 'ValidationError',
				errors: [{ message: 'Private', errorCode: 'Empty', property: 'name' }],
			},
			{ status: 400 },
		),
	);
	await expect(
		app.dimensions.create({ name: 'a', active: true }),
	).rejects.toThrow(
		'(400 ValidationError): the request was not accepted. Check name.',
	);
});

it('reports two tokens that do not fit as 401', async () => {
	// The answer of the live server to wrong tokens.
	mock.mockResolvedValueOnce(
		Response.json(
			{
				httpStatusCode: 401,
				message: 'Token does not correspond to a valid grant.',
				errorCode: 'E02250',
			},
			{ status: 401 },
		),
	);
	await expect(app.agreement.get({})).rejects.toMatchObject({ status: 401 });
});

it('hides the secret parts of webhooks, and does not save the mask', async () => {
	const hook = {
		eventType: 'INVOICE_BOOKED',
		name: 'Booked',
		url: 'https://hooks.example.com/services/T0/B0/x1y2',
		contentType: 'application/json',
		customHeaders: [{ key: 'Authorization', value: 'Bearer x1y2' }],
		objectVersion: 'a1',
	};
	const shown = {
		...hook,
		url: 'https://hooks.example.com/[set]',
		customHeaders: [{ key: 'Authorization', value: '[set]' }],
	};
	mock.mockResolvedValueOnce(Response.json(hook));
	expect(await app.webhooks.get({ eventType: 'INVOICE_BOOKED' })).toEqual(
		shown,
	);
	mock.mockResolvedValueOnce(Response.json({ items: [hook], cursor: 'b' }));
	expect(await app.webhooks.list({})).toEqual({ items: [shown], cursor: 'b' });
	for (const part of [
		{ url: shown.url },
		{ customHeaders: shown.customHeaders },
	])
		await expect(app.webhooks.update({ ...hook, ...part })).rejects.toThrow(
			'not [set]',
		);
	expect(mock).toHaveBeenCalledTimes(2);
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await app.webhooks.update(hook);
	expect(sent(2).body).toEqual(hook);
});

it.each([
	['HTTPS://hooks.example.com/services/x1', 'https://hooks.example.com/[set]'],
	['https://me:x1@hooks.example.com/in', 'https://hooks.example.com/[set]'],
	['https://me:x1@hooks.example.com', 'https://hooks.example.com/[set]'],
	['https://hooks.example.com?x1', 'https://hooks.example.com/[set]'],
	['x1', '[set]'],
	['https://hooks.example.com', 'https://hooks.example.com/'],
])('shows of the webhook address %s only the server', async (url, shown) => {
	mock.mockResolvedValueOnce(Response.json({ eventType: 'A', url }));
	expect(await app.webhooks.get({ eventType: 'A' })).toEqual({
		eventType: 'A',
		url: shown,
	});
});

it('refuses a webhook reply without a record, and a filter on the hidden address', async () => {
	mock.mockResolvedValueOnce(new Response('null'));
	await expect(app.webhooks.get({ eventType: 'A' })).rejects.toThrow();
	mock.mockResolvedValueOnce(Response.json({ items: [null] }));
	await expect(app.webhooks.list({})).rejects.toThrow();
	for (const filter of ['url$like:a', 'name$eq:a$and:URL $like:a'])
		await expect(app.webhooks.list({ filter })).rejects.toThrow('is hidden');
	expect(mock).toHaveBeenCalledTimes(2);
});

it('keeps the address of a file out of its error', async () => {
	const url = 'https://127.0.0.1/a.pdf?key=x1y2';
	const error: Error = await app.draftInvoices
		.uploadAttachment({ draftInvoiceNumber: 1, file: { url } } as never)
		.then(
			() => new Error('no failure'),
			(e) => e,
		);
	expect(error.message).toContain('Nothing was sent');
	expect(JSON.stringify([error.message, error.cause])).not.toContain('x1y2');
	expect(mock).not.toHaveBeenCalled();
});

it('keeps the contact of a supplier that is sent back as it was read', async () => {
	const supplier = {
		supplierNumber: 1,
		name: 'Example',
		currency: 'DKK',
		paymentTerms: { paymentTermsNumber: 1 },
		supplierGroup: { supplierGroupNumber: 1 },
		vatZone: { vatZoneNumber: 1 },
	};
	mock.mockResolvedValueOnce(Response.json(supplier));
	await app.suppliers.update({
		supplierNumber: 1,
		body: { ...supplier, attention: { number: 2, self: 'https://a.example' } },
	});
	expect(sent().body.attention).toEqual({
		supplierContactNumber: 2,
		number: 2,
		self: 'https://a.example',
	});
});

it('sends the number of a product in the path and in the body', async () => {
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await app.products.update({
		productNumber: 'A 1',
		name: 'Shirt',
		productGroupId: 1,
		isAccessible: true,
		objectVersion: 'a1',
	});
	expect(sent().url).toMatch(/\/products\/A%201$/);
	expect(sent().body.productNumber).toBe('A 1');
});

it('warns when the answer to a booking is lost', async () => {
	await expect(
		app.draftInvoices.book({
			draftInvoice: { draftInvoiceNumber: 4 },
			sendBy: 'none',
		}),
	).rejects.toThrow('Check the outcome before retrying.');
});
