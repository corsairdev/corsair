import { endpoints } from './endpoints';

// The handlers read the key alone from the bound context.
const ctx = { key: 'mock-access' } as never;
const mock = () => jest.spyOn(globalThis, 'fetch');
const pdf = {
	base64: Buffer.from('%PDF-1.4').toString('base64'),
	filename: 'ricevuta_20_08_2020.pdf',
	contentType: 'application/pdf',
};

it.each([
	['issuedDocuments', 'issued_documents'],
	['receivedDocuments', 'received_documents'],
	['f24', 'taxes'],
	['archive', 'archive'],
] as const)('%s uploads a file and returns its token', async (group, path) => {
	const reply = { data: { attachment_token: 'YmMyNWYxYzIwMTU3N2Y4ZGE3' } };
	const spy = mock().mockResolvedValueOnce(Response.json(reply));
	expect(
		await endpoints[group].uploadAttachment(ctx, {
			company_id: 12345,
			file: pdf,
		}),
	).toEqual(reply);
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe(
		'https://api-v2.fattureincloud.it/c/12345/' + path + '/attachment',
	);
	expect(init?.method).toBe('POST');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer mock-access');
	// fetch adds the multipart boundary itself.
	expect(headers.get('Content-Type')).toBeNull();
	const body = init?.body as FormData;
	expect(body.get('filename')).toBe(pdf.filename);
	expect(await (body.get('attachment') as File).text()).toBe('%PDF-1.4');
});
it('refuses a file type the vendor does not take', async () => {
	const spy = mock();
	await expect(
		endpoints.archive.uploadAttachment(ctx, {
			company_id: 1,
			file: { ...pdf, filename: 'notes.exe' },
		}),
	).rejects.toThrow('Fatture in Cloud takes PNG');
	expect(spy).not.toHaveBeenCalled();
});
it('returns the e-invoice as an XML file', async () => {
	const xml = '<?xml version="1.0"?><p:FatturaElettronica/>';
	const spy = mock().mockResolvedValueOnce(
		new Response(xml, { headers: { 'Content-Type': 'text/xml' } }),
	);
	const file = await endpoints.eInvoices.getXml(ctx, {
		company_id: 12345,
		document_id: 7,
		include_attachment: false,
	});
	expect(file).toMatchObject({
		contentType: 'text/xml',
		filename: 'e-invoice-7.xml',
		text: xml,
	});
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe(
		'https://api-v2.fattureincloud.it/c/12345/issued_documents/7/e_invoice/xml?include_attachment=false',
	);
	expect(new Headers(init?.headers).get('Accept')).toBe('text/xml');
	mock().mockResolvedValueOnce(new Response(''));
	await expect(
		endpoints.eInvoices.getXml(ctx, { company_id: 1, document_id: 7 }),
	).rejects.toThrow('Invalid or empty');
});
it('leaves company tokens out and keeps the rest of the record', async () => {
	mock().mockResolvedValueOnce(
		Response.json({
			data: {
				companies: [
					{
						id: 1,
						access_token: 'hidden',
						controlled_companies: [{ id: 2, access_token: 'hidden' }],
					},
				],
			},
		}),
	);
	const out = await endpoints.user.listCompanies(ctx, {});
	expect(JSON.stringify(out)).not.toContain('hidden');
	expect(out.data).toEqual({
		companies: [{ id: 1, controlled_companies: [{ id: 2 }] }],
	});
});
it('sends a record back exactly as it was read', async () => {
	const client = {
		id: 16451,
		name: 'Avv. Maria Rossi',
		notes:
			'https://example.com/reset-password/{{token}}?token=abc and your code is 123456',
		default_payment_method: null,
		secret: 'kept',
		webhook_url: 'https://example.org',
	};
	const spy = mock().mockImplementation(async () =>
		Response.json({ data: client }),
	);
	const read = await endpoints.clients.get(ctx, {
		company_id: 1,
		client_id: 16451,
	});
	expect(read.data).toEqual(client);
	await endpoints.clients.update(ctx, {
		company_id: 1,
		client_id: 16451,
		body: { data: client },
	});
	expect(JSON.parse(String(spy.mock.calls[1]![1]?.body))).toEqual({
		data: client,
	});
});
it('tells a used-up quota from a missing permission', async () => {
	mock()
		.mockResolvedValueOnce(
			Response.json({}, { status: 403, headers: { 'Retry-After': '3600' } }),
		)
		.mockResolvedValueOnce(Response.json({}, { status: 403 }));
	await expect(endpoints.user.get(ctx, {})).rejects.toMatchObject({
		retryAfter: 3_600_000,
		message: expect.stringContaining('quota is used up'),
	});
	await expect(endpoints.user.get(ctx, {})).rejects.toThrow(
		'does not allow this',
	);
});

it('says what is wrong with the XML of an e-invoice', async () => {
	// The example in the vendor's Errors page.
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: {
					message: 'Validation step 1',
					validation_result: {
						xml_errors: ['Il Codice Fiscale del cliente non è valido.'],
					},
				},
			},
			{ status: 422 },
		),
	);
	await expect(
		endpoints.eInvoices.verifyXml(ctx, { company_id: 1, document_id: 2 }),
	).rejects.toThrow('Il Codice Fiscale del cliente non è valido');
});
