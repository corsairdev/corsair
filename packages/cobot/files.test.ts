import { endpoints } from './endpoints';

// The handler reads only the token from the bound context.
const ctx = { key: 'mock-access' } as never;
const get = endpoints.invoices.downloadPdf;
const mock = () => jest.spyOn(globalThis, 'fetch');
const pdf = Buffer.from('%PDF-1.7 invoice');

it('returns an invoice as a file', async () => {
	const spy = mock().mockResolvedValueOnce(new Response(pdf));
	const reply = await get(ctx, { invoice_id: '411f2702', e_invoice: true });
	expect(reply).toMatchObject({
		filename: 'invoice-411f2702.pdf',
		contentType: 'application/pdf',
	});
	expect(JSON.stringify(reply)).toContain(pdf.toString('base64'));
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe(
		'https://api.cobot.me/invoices/411f2702.pdf?e_invoice=true',
	);
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer mock-access',
	);
});
it('does not pass off another reply as the invoice', async () => {
	mock()
		.mockResolvedValueOnce(new Response('<html>'))
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}, { status: 404 }));
	for (let i = 0; i < 2; i++)
		await expect(get(ctx, { invoice_id: 'a1' })).rejects.toThrow(
			'did not return a PDF',
		);
	await expect(get(ctx, { invoice_id: 'a1' })).rejects.toMatchObject({
		status: 404,
	});
	await expect(get(ctx, { invoice_id: '../user' })).rejects.toThrow(
		'input at invoice_id.',
	);
});
