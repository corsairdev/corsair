import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { holdedEndpointMeta } from './endpoints/catalog';
import { holded } from './index';

const key = 'mock-holded-key';
const id = '507f1f77bcf86cd799439011';
const cursor = 'eyJwYWdlIjoyfQ==';
const client = () => createCorsair({ plugins: [holded({ key })] }).holded;

function reply(body: unknown, status = 200) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}
function fetcher(...responses: Response[]) {
	const mocked = jest.spyOn(globalThis, 'fetch');
	for (const response of responses) mocked.mockResolvedValueOnce(response);
	return mocked;
}
afterEach(() => jest.restoreAllMocks());

it('lists products with bearer auth and carries the opaque cursor into the next request', async () => {
	const first = {
		items: [{ id, kind: 'simple', name: 'Desk', price: '99.95' }],
		cursor,
		has_more: true,
	};
	const mock = fetcher(
		reply(first),
		reply({ items: [], cursor: null, has_more: false }),
	);
	const c = client();
	await expect(c.api.products.list({ limit: 1 })).resolves.toEqual(first);
	await c.api.products.list({ limit: 1, cursor });
	expect(String(mock.mock.calls[1]?.[0])).toBe(
		'https://api.holded.com/api/v2/products?cursor=eyJwYWdlIjoyfQ%3D%3D&limit=1',
	);
	expect(
		new Headers(mock.mock.calls[0]?.[1]?.headers).get('Authorization'),
	).toBe(`Bearer ${key}`);
});

it('gives the stored key priority with a database and falls back when the getter is empty', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'holded');
		const { holded: c } = createCorsair({
			database: database.db,
			plugins: [holded({ key })],
			kek: '0123456789abcdef0123456789abcdef',
		});
		await c.keys.issue_new_dek();
		expect(await c.keys.get_api_key()).toBeNull();
		const mock = fetcher(reply({ items: [] }), reply({ items: [] }));
		await c.api.products.list({});
		await c.keys.set_api_key('mock-holded-stored-key');
		await c.api.products.list({});
		expect(
			mock.mock.calls.map(([, opts]) =>
				new Headers(opts?.headers).get('Authorization'),
			),
		).toEqual([`Bearer ${key}`, 'Bearer mock-holded-stored-key']);
	} finally {
		database.cleanup();
	}
});

it('posts invoice payments as decimal strings and requires approval', async () => {
	const mock = fetcher(reply(undefined, 201));
	await expect(
		client().api.invoices.createInvoicePayment({
			invoiceId: id,
			amount: '19.95',
			currency: 'EUR',
		}),
	).resolves.toEqual({ success: true, status: 201 });
	const [url, init] = mock.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		`https://api.holded.com/api/v2/invoices/${id}/payments`,
	);
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({
		amount: '19.95',
		currency: 'EUR',
	});
	expect(holdedEndpointMeta['invoices.createInvoicePayment'].riskLevel).toBe(
		'destructive',
	);
});

it('uploads the inbox document field and downloads the exact file bytes', async () => {
	const bytes = Buffer.from('%PDF-1.5\n');
	const file = {
		base64: bytes.toString('base64'),
		filename: 'invoice.pdf',
		contentType: 'application/pdf',
	};
	const mock = fetcher(
		reply({ id }, 201),
		new Response(bytes, { headers: { 'Content-Type': 'application/pdf' } }),
	);
	const c = client();
	await c.api.inbox.upload({ document: file });
	const [url, init] = mock.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api.holded.com/api/v2/inbox');
	expect(new Headers(init?.headers).has('Content-Type')).toBe(false);
	expect((init?.body as FormData).get('document')).toMatchObject({
		name: 'invoice.pdf',
		type: 'application/pdf',
	});
	await expect(
		c.api.invoices.getInvoicePdf({ invoiceId: id }),
	).resolves.toMatchObject({
		contentType: 'application/pdf',
		contentBase64: file.base64,
	});
});

it('encodes an attachment filename as a single path segment', async () => {
	const mock = fetcher(
		new Response('abc', {
			headers: { 'Content-Type': 'application/octet-stream' },
		}),
	);
	await client().api.contacts.getContactAttachment({
		contactId: id,
		filename: 'a/../b c',
	});
	expect(String(mock.mock.calls[0]?.[0])).toBe(
		`https://api.holded.com/api/v2/contacts/${id}/attachments/a%2F..%2Fb%20c`,
	);
});

it('rejects a bulk delete with an empty ID array or unknown filters before fetch', async () => {
	const mock = fetcher();
	await expect(client().api.invoices.bulkDelete({ ids: [] })).rejects.toThrow(
		/Invalid input/,
	);
	await expect(
		client().api.invoices.bulkDelete({ ids: [id], typo: true } as never),
	).rejects.toThrow(/Invalid input/);
	expect(mock).not.toHaveBeenCalled();
});

it('reports a 2xx write even if its response does not parse, and strips credential fields', async () => {
	fetcher(
		reply(
			[
				'ok',
				{
					secret: 'whsec_mock_only',
					iban: 'DE0000123',
					id_number: 'test-private',
				},
			],
			202,
		),
	);
	await expect(
		client().api.contacts.create({ name: 'Example Customer' }),
	).resolves.toEqual({ success: true, status: 202, body: ['ok', {}] });
});

it('treats an empty 200 as completed and rejects HTML on a read', async () => {
	fetcher(
		reply(undefined),
		new Response('<html>proxy</html>', {
			headers: { 'Content-Type': 'text/html' },
		}),
	);
	const products = client().api.products;
	await expect(products.list({})).resolves.toEqual({
		success: true,
		status: 200,
	});
	await expect(products.list({})).rejects.toThrow(
		'response did not match its documented schema',
	);
});

it('preserves a provider error when contact name and tax ID contain only spaces or punctuation', async () => {
	const message = 'The name and tax ID must be valid.';
	fetcher(reply({ message }, 400), reply({ message }, 400));
	const contacts = client().api.contacts;
	await expect(contacts.create({ name: '', code: '' })).rejects.toThrow(
		`Holded 400: ${message}`,
	);
	await expect(contacts.create({ name: ' ', code: '-' })).rejects.toThrow(
		`Holded 400: ${message}`,
	);
});

it('retains the rate limit reason and delay without waiting out a monthly quota', async () => {
	const mock = fetcher(
		new Response(JSON.stringify({ message: 'Monthly quota reached' }), {
			status: 429,
			headers: { 'Content-Type': 'application/json', 'Retry-After': '3600' },
		}),
	);
	await expect(client().api.products.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 3600000,
		message: 'Holded 429: Monthly quota reached',
	});
	expect(mock).toHaveBeenCalledTimes(1);
});
