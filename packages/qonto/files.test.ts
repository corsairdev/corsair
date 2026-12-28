import type { ApiError } from 'corsair/http';
import { endpoints } from './endpoints';

// The handler reads only the token and the renewal from the bound context.
const ctx = (extra: object = {}) => ({ key: 'mock-access', ...extra }) as never;
const pdf = Buffer.from('%PDF-1.7 mock');
const file = (name = 'invoice.pdf') => ({
	base64: pdf.toString('base64'),
	filename: name,
	contentType: 'application/pdf',
});
const mock = () => jest.spyOn(globalThis, 'fetch');
const sent = (n = 0) => {
	const [url, init] = mock().mock.calls[n]!;
	const form = init?.body instanceof FormData ? [...init.body] : [];
	return {
		url: String(url),
		method: init?.method,
		headers: new Headers(init?.headers),
		form: form.map(([name, value]) => [
			name,
			typeof value === 'string' ? value : value.name,
		]),
	};
};

it('uploads an attachment with its key', async () => {
	mock().mockResolvedValueOnce(Response.json({ attachment: { id: 'a1' } }));
	const args = { file: file(), idempotency_key: 'k-1' };
	expect(await endpoints.attachments.upload(ctx(), args)).toEqual({
		attachment: { id: 'a1' },
	});
	const { url, method, headers, form } = sent();
	expect([method, url]).toEqual([
		'POST',
		'https://thirdparty.qonto.com/v2/attachments',
	]);
	expect(headers.get('X-Qonto-Idempotency-Key')).toBe('k-1');
	// fetch sets the type itself, with the boundary of the form.
	expect(headers.has('Content-Type')).toBe(false);
	expect(form).toEqual([['file', 'invoice.pdf']]);
});
it('attaches a file to a transaction, whose reply is empty', async () => {
	mock().mockResolvedValueOnce(new Response(''));
	const args = { id: 't1', file: file(), idempotency_key: 'k-2' };
	expect(await endpoints.transactions.uploadAttachment(ctx(), args)).toBeNull();
	expect(sent()).toMatchObject({
		url: 'https://thirdparty.qonto.com/v2/transactions/t1/attachments',
		form: [['file', 'invoice.pdf']],
	});
});
it('uploads a file for an invoice', async () => {
	const data = { type: 'client_invoices_upload', id: 'u1', attributes: {} };
	mock().mockResolvedValueOnce(Response.json({ data }, { status: 201 }));
	expect(
		await endpoints.clientInvoices.uploadFile(ctx(), { file: file() }),
	).toEqual({ data });
	expect(sent().form).toEqual([['client_invoices_upload', 'invoice.pdf']]);
});
it('imports several invoices in one request', async () => {
	const client_invoices = [{ invoice_id: 'i1', file_name: '1.pdf' }];
	mock().mockResolvedValueOnce(Response.json({ client_invoices }));
	const args = { files: [file('1.pdf'), file('2.pdf')], import_clients: false };
	expect(await endpoints.clientInvoices.importFiles(ctx(), args)).toEqual({
		client_invoices,
	});
	expect(sent().form).toEqual([
		['client_invoices', '1.pdf'],
		['client_invoices', '2.pdf'],
		['import_clients', 'false'],
	]);
});
it('keeps each supplier invoice next to its key and returns the errors', async () => {
	const answer = {
		supplier_invoices: [{ id: 's1' }],
		errors: [{ code: 'invalid', detail: 'The file is not readable' }],
	};
	mock().mockResolvedValueOnce(Response.json(answer));
	const supplier_invoices = [
		{ file: file(), idempotency_key: 'k-1' },
		{ attachment_id: 'a1', idempotency_key: 'k-2' },
	];
	expect(
		await endpoints.supplierInvoices.importFiles(ctx(), {
			supplier_invoices,
			skip_attachment_matcher: true,
		}),
	).toEqual(answer);
	expect(sent().form).toEqual([
		['supplier_invoices[][file]', 'invoice.pdf'],
		['supplier_invoices[][idempotency_key]', 'k-1'],
		['supplier_invoices[][attachment_id]', 'a1'],
		['supplier_invoices[][idempotency_key]', 'k-2'],
		['skip_attachment_matcher', 'true'],
	]);
});
it('says when an import comes back with the name of a file that nobody sent', async () => {
	const run = (sources: object[], names: (string | undefined)[]) => {
		mock()
			.mockReset()
			.mockResolvedValueOnce(
				Response.json({
					supplier_invoices: names.map((file_name, n) => ({
						id: 's' + n,
						file_name,
					})),
				}),
			);
		const supplier_invoices = sources.map((source, n) => ({
			...source,
			idempotency_key: 'k-' + n,
		}));
		// The two kinds of source are mixed here, and the operation checks each of them.
		return endpoints.supplierInvoices.importFiles(ctx(), {
			supplier_invoices,
		} as never);
	};
	const own = { file: file() };
	const saved = { attachment_id: 'a1' };
	for (const [sources, names] of [
		[[own], ['invoice.pdf']],
		[[own], ['INVOICE pdf']],
		[[own], [undefined]],
		// The name of an attachment is not known, so one new name is fine here.
		[
			[own, saved],
			['invoice.pdf', 'rent.pdf'],
		],
	] as [object[], (string | undefined)[]][])
		expect((await run(sources, names)).supplier_invoices).toHaveLength(
			names.length,
		);
	for (const [sources, names] of [
		[[own], ['earlier.pdf']],
		[
			[own, saved],
			['earlier.pdf', 'rent.pdf'],
		],
	] as [object[], string[]][]) {
		const error = await run(sources, names).catch((e) => e);
		expect(error.message).toContain('the name of a file differs');
		expect(error.message).toContain(
			': look at supplierInvoices.list before you repeat this.',
		);
		expect(error.message.length).toBeLessThanOrEqual(200);
		expect(error).not.toHaveProperty('status');
	}
});
it('sends nothing when the input or the size is wrong', async () => {
	const spy = mock();
	const both = { file: file(), attachment_id: 'a1', idempotency_key: 'k' };
	await expect(
		endpoints.supplierInvoices.importFiles(ctx(), {
			supplier_invoices: [both],
		}),
	).rejects.toThrow('Give either a file or an attachment_id');
	await expect(
		endpoints.clientInvoices.importFiles(ctx(), {
			files: [],
			import_clients: false,
		}),
	).rejects.toThrow('input at files');
	const big = {
		...file(),
		base64: Buffer.alloc(4.9 * 1024 * 1024).toString('base64'),
	};
	await expect(
		endpoints.clientInvoices.importFiles(ctx(), {
			files: [big, big, big, big],
			import_clients: false,
		}),
	).rejects.toThrow('sent nothing: the files are over 15 MB together');
	await expect(
		endpoints.attachments.upload(ctx(), {
			file: file(),
			idempotency_key: 'a b',
		}),
	).rejects.toThrow('input at idempotency_key');
	expect(spy).not.toHaveBeenCalled();
});
it('renews a refused upload once with a new form', async () => {
	mock()
		.mockResolvedValueOnce(Response.json({ errors: [] }, { status: 401 }))
		.mockResolvedValueOnce(Response.json({ attachment: { id: 'a1' } }));
	const _refreshAuth = jest.fn(async () => 'fresh');
	await endpoints.attachments.upload(ctx({ _refreshAuth }), {
		file: file(),
		idempotency_key: 'k',
	});
	expect(sent(1).headers.get('Authorization')).toBe('Bearer fresh');
	expect(sent(1).form).toEqual(sent(0).form);
});
it('says to check first when an upload answers something else', async () => {
	mock().mockResolvedValueOnce(Response.json({ attachment: {} }));
	await expect(
		endpoints.attachments.upload(ctx(), { file: file(), idempotency_key: 'k' }),
	).rejects.toThrow(
		'its reply was unexpected. It may be done. Repeat it only with the same idempotency_key',
	);
	mock().mockResolvedValueOnce(
		Response.json({ errors: [{ code: 'invalid_file' }] }, { status: 422 }),
	);
	const error: ApiError = await endpoints.attachments
		.upload(ctx(), { file: file(), idempotency_key: 'k' })
		.then(
			() => undefined as never,
			(e) => e,
		);
	expect(error.status).toBe(422);
	expect(error.message).toContain('(invalid_file)');
});

const downloads = [
	[
		'iban',
		() =>
			endpoints.bankAccounts.downloadIbanCertificate(ctx(), {
				id: 'b1',
				locale: 'fr',
			}),
		'GET',
		'/v2/bank_accounts/b1/iban_certificate?locale=fr',
		'iban-b1.pdf',
	],
	[
		'credit note',
		() => endpoints.creditNotes.download(ctx(), { id: 'n1' }),
		'GET',
		'/v2/credit_notes/n1/file',
		'credit-note-n1.pdf',
	],
	[
		'proof',
		() => endpoints.sepaTransfers.downloadProof(ctx(), { id: 't1' }),
		'POST',
		'/v2/sepa/transfers/t1/download_proof',
		'transfer-t1.pdf',
	],
] as const;
it.each(downloads)(
	'returns the %s as a file',
	async (_, run, method, path, filename) => {
		mock().mockResolvedValueOnce(
			new Response(pdf, { headers: { 'Content-Type': 'application/pdf' } }),
		);
		expect(await run()).toMatchObject({
			filename,
			contentType: 'application/pdf',
			contentBase64: pdf.toString('base64'),
		});
		expect(sent()).toMatchObject({
			method,
			url: 'https://thirdparty.qonto.com' + path,
		});
		mock().mockResolvedValueOnce(new Response('<html>sign in</html>'));
		await expect(run()).rejects.toThrow('did not return a PDF');
	},
);
it('returns the content of a PDF over the usual limit', async () => {
	const pdf = Buffer.concat([
		Buffer.from('%PDF-1.7'),
		Buffer.alloc(800_000, 7),
	]);
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(pdf, { headers: { 'Content-Type': 'application/pdf' } }),
		);
	const found = await endpoints.creditNotes.download(ctx(), { id: 'n1' });
	expect(found.contentOmitted).toBeUndefined();
	expect(Buffer.from(found.contentBase64!, 'base64').equals(pdf)).toBe(true);
});
