// Y13: method, URL and body written out by hand for BILL's file uploads and its routes whose
// body is a list or nested object, and every 2xx response sample BILL documents for these
// operations, verbatim. Sources: the API reference page of each route (developer.bill.com/
// reference) and the "Documents and attachments", "Export", "Get started with BILL OAuth" and
// "Working with BILL webhooks" guides. BILL's OpenAPI files carry no response examples for
// these routes; the guides are where the samples are.
import { createBillcomOperation, getBillcomOutputSchema } from './endpoints';
import type { BillcomContext } from './index';

const ACCESS_TOKEN = 'at-9d2e7c4b1a6f3e8d5c0b7a42';
const GATEWAY = 'https://gateway.prod.bill.com/connect/v3';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

/** Answers every call with `body` (JSON). */
function respond(body: unknown) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body ?? request?.body,
		});
		return new Response(JSON.stringify(body), {
			status: 200,
			headers: { 'content-type': 'application/json' },
		});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

function context(): BillcomContext {
	return {
		key: ACCESS_TOKEN,
		keys: {},
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as BillcomContext;
}

// `unknown` because a sent body is a string, a Blob or bytes depending on the route.
async function bytes(body: unknown): Promise<string> {
	if (body instanceof Blob) {
		return Buffer.from(await body.arrayBuffer()).toString('utf8');
	}
	if (body instanceof Uint8Array) return Buffer.from(body).toString('utf8');
	return String(body);
}

function json(body: unknown): unknown {
	return JSON.parse(String(body));
}

// "Documents and attachments": the upload answer for an attachment, and for a bill document.
const ATTACHMENT_UPLOADED = {
	id: '{attachment_id}',
	name: '{file_name}',
	createdTime: '2026-12-16T23:19:20.000+00:00',
	downloadLink: '{baseUrl}/AttachDownload?id={attachment_id}',
};
const DOCUMENT_UPLOADED = { uploadId: '{document_upload_id}' };

const PDF = '%PDF-1.7 W-9 Happy Music Supplies';
const FILE = {
	base64: Buffer.from(PDF).toString('base64'),
	filename: 'w9-happy-music-supplies.pdf',
	contentType: 'application/pdf',
};

describe('file uploads (raw bytes, name in the query)', () => {
	it.each([
		[
			'attachments.uploadForVendor',
			{ vendorId: '00901ZTKAMYJXLRP3gd4', name: 'w9-happy-music-supplies.pdf' },
			`${GATEWAY}/attachments/vendors/00901ZTKAMYJXLRP3gd4?name=w9-happy-music-supplies.pdf`,
			ATTACHMENT_UPLOADED,
		],
		[
			'attachments.uploadForCustomer',
			{
				customerId: '0cu01QZKWRXTLPJM7h2d',
				name: 'w9-happy-music-supplies.pdf',
			},
			`${GATEWAY}/attachments/customers/0cu01QZKWRXTLPJM7h2d?name=w9-happy-music-supplies.pdf`,
			ATTACHMENT_UPLOADED,
		],
		[
			'attachments.uploadForInvoice',
			{
				invoiceId: '00e01JNHWMHHHZIJ3k8s',
				name: 'w9-happy-music-supplies.pdf',
				replaceInvoicePdf: true,
			},
			`${GATEWAY}/attachments/invoices/00e01JNHWMHHHZIJ3k8s?name=w9-happy-music-supplies.pdf&replaceInvoicePdf=true`,
			ATTACHMENT_UPLOADED,
		],
		[
			'documents.uploadForBill',
			{ billId: '00n01JNHWMHHHZIJ0e27', name: 'w9-happy-music-supplies.pdf' },
			`${GATEWAY}/documents/bills/00n01JNHWMHHHZIJ0e27?name=w9-happy-music-supplies.pdf`,
			DOCUMENT_UPLOADED,
		],
	] as const)('%s posts the file bytes', async (id, args, url, answer) => {
		respond(answer);
		const result = await createBillcomOperation(id)(context(), {
			...args,
			file: FILE,
		} as never);
		expect(sent).toHaveLength(1);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(url);
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/octet-stream',
		);
		expect(sent[0]?.headers.get('authorization')).toBe(
			`Bearer ${ACCESS_TOKEN}`,
		);
		expect(await bytes(sent[0]?.body)).toBe(PDF);
		expect(result).toEqual(answer);
	});
});

describe('bodies that are a list or a nested object', () => {
	it('approves and denies bills with the actions list as the body', async () => {
		respond({ status: 'SUCCESS' });
		await createBillcomOperation('billApprovals.approveOrDeny')(context(), {
			actions: [
				{ billId: '00n01JNHWMHHHZIJ0e27', action: 'APPROVE' },
				{
					billId: '00n01KQZWRXTLPJM2b5c',
					action: 'DENY',
					comment: 'Duplicate of INV-20871',
				},
			],
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${GATEWAY}/bill-approvals/actions`);
		expect(json(sent[0]?.body)).toEqual([
			{ billId: '00n01JNHWMHHHZIJ0e27', action: 'APPROVE' },
			{
				billId: '00n01KQZWRXTLPJM2b5c',
				action: 'DENY',
				comment: 'Duplicate of INV-20871',
			},
		]);
	});

	it('creates vendors in bulk with the items list as the body', async () => {
		respond({
			vendors: [{ id: '00901ZTKAMYJXLRP3gd4', name: 'Happy Music Supplies' }],
		});
		const vendor = {
			name: 'Happy Music Supplies',
			address: {
				line1: '113 Salinas Court',
				city: 'Palo Alto',
				stateOrProvince: 'CA',
				zipOrPostalCode: '94301',
				country: 'US',
			},
		} as const;
		await createBillcomOperation('vendors.createMany')(context(), {
			items: [vendor],
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${GATEWAY}/vendors/bulk`);
		expect(json(sent[0]?.body)).toEqual([vendor]);
	});

	it('refuses a key the bulk route does not take instead of dropping it (Y18)', async () => {
		respond({ vendors: [] });
		await expect(
			createBillcomOperation('vendors.createMany')(context(), {
				items: [
					{
						name: 'Happy Music Supplies',
						address: {
							line1: '113 Salinas Court',
							city: 'Palo Alto',
							stateOrProvince: 'CA',
							zipOrPostalCode: '94301',
							country: 'US',
						},
					},
				],
				dryRun: true,
			} as never),
		).rejects.toThrow('1 unknown field; this operation takes items');
		expect(sent).toHaveLength(0);
	});

	it('refuses an unknown key inside a nested request object (Y36)', async () => {
		respond({ id: 'stp01QZKWRXTLPJM6c4e', amount: 1250.5 });
		await expect(
			createBillcomOperation('payments.create')(context(), {
				billId: '00n01JNHWMHHHZIJ0e27',
				amount: 1250.5,
				fundingAccount: {
					type: 'BANK_ACCOUNT',
					id: 'bac01123ABC456DEF789',
					autoApprove: true,
				},
				processingOptions: { requestPayFaster: false },
			} as never),
		).rejects.toThrow('Invalid input for billcom payments.create');
		expect(sent).toHaveLength(0);
	});

	it('asks for exchange rates with the requests list as the body', async () => {
		respond({ exchangeRateBatchId: 4127, exchangeRates: [] });
		await createBillcomOperation('exchangeRates.getMany')(context(), {
			requests: [{ vendorId: '00901ZTKAMYJXLRP3gd4', amount: 1000 }],
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${GATEWAY}/payments/exchange-rate`);
		expect(json(sent[0]?.body)).toEqual([
			{ vendorId: '00901ZTKAMYJXLRP3gd4', amount: 1000 },
		]);
	});

	it('pays a bill with the funding account and options nested', async () => {
		respond({ id: 'stp01QZKWRXTLPJM6c4e', amount: 1250.5 });
		const result = await createBillcomOperation('payments.create')(context(), {
			billId: '00n01JNHWMHHHZIJ0e27',
			amount: 1250.5,
			processDate: '2026-12-18',
			fundingAccount: { type: 'BANK_ACCOUNT', id: 'bac01123ABC456DEF789' },
			processingOptions: { requestPayFaster: false },
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${GATEWAY}/payments`);
		expect(json(sent[0]?.body)).toEqual({
			billId: '00n01JNHWMHHHZIJ0e27',
			amount: 1250.5,
			processDate: '2026-12-18',
			fundingAccount: { type: 'BANK_ACCOUNT', id: 'bac01123ABC456DEF789' },
			processingOptions: { requestPayFaster: false },
		});
		expect(result.id).toBe('stp01QZKWRXTLPJM6c4e');
	});
});

// Every 2xx sample in BILL's guides for an operation this plugin has, verbatim (the line
// breaks the "Working with BILL webhooks" page wraps inside the test payload string removed).
const DOCUMENTED: Array<[string, unknown]> = [
	['attachments.uploadForVendor', ATTACHMENT_UPLOADED],
	['documents.uploadForBill', DOCUMENT_UPLOADED],
	[
		'exports.list',
		{
			results: [
				{
					entity: 'PAYMENT',
					name: 'Export all available fields',
					processedTime: '2026-12-30T23:01:41.013+00:00',
					status: 'SUCCESS',
					fileName: 'SENT_PAY-1769814103540.csv',
					exportId: '{export_id}',
				},
				{
					entity: 'VENDOR',
					name: 'Export all available fields',
					processedTime: '2026-12-01T23:02:53.091+00:00',
					status: 'SUCCESS',
					fileName: 'VENDOR-1764630180616.csv',
					exportId: '{export_id}',
				},
				{
					entity: 'BILL',
					name: 'Export all available fields',
					processedTime: '2026-11-30T21:55:15.377+00:00',
					status: 'SUCCESS',
					fileName: 'BILL-1761861317355.csv',
					exportId: '{export_id}',
				},
			],
		},
	],
	[
		'bills.list',
		{
			results: [
				{
					id: '00n02DEFVQGJLUDdxup8',
					recordStatus: 'ACTIVE',
					archived: false,
					vendorId: '00902JLDTTXQAZM2n8f4',
					vendorName: 'Happy Music Supplies',
					amount: 200.0,
					paidAmount: 200.0,
					dueAmount: 0.0,
					scheduledAmount: 0.0,
					creditAmount: 0.0,
					dueDate: '2025-10-30',
					invoice: { invoiceNumber: '202501', invoiceDate: '2025-09-30' },
					billLineItems: [
						{
							id: 'bli02AKWMRSPIJBhltmm',
							amount: 110.0,
							description: 'headphone',
						},
						{
							id: 'bli02DLPPJIQFSOhltmn',
							amount: 90.0,
							description: 'charger',
						},
					],
					paymentStatus: 'PAID',
					approvalStatus: 'UNASSIGNED',
					createdBy: '00602GCKPMZWVGCZp3u9',
					createdTime: '2025-07-30T18:46:43.000+00:00',
					updatedTime: '2025-09-24T18:00:21.000+00:00',
				},
				{
					id: '00n02GPMKBOIAFAdxulc',
					recordStatus: 'ACTIVE',
					archived: false,
					vendorId: '00902SBXIPMPTPQ2n8dk',
					vendorName: 'Happy Music Supplies',
					amount: 200.0,
					paidAmount: 200.0,
					dueAmount: 0.0,
					scheduledAmount: 0.0,
					creditAmount: 0.0,
					dueDate: '2025-10-30',
					invoice: { invoiceNumber: '202501', invoiceDate: '2025-09-30' },
					billLineItems: [
						{
							id: 'bli02CSELABEFXEhltif',
							amount: 120.0,
							description: 'headphone',
						},
						{
							id: 'bli02GRIVALVYEWhltig',
							amount: 80.0,
							description: 'charger',
						},
					],
					paymentStatus: 'PAID',
					approvalStatus: 'UNASSIGNED',
					createdBy: '00602GCKPMZWVGCZp3u9',
					createdTime: '2025-07-30T16:00:32.000+00:00',
					updatedTime: '2025-09-24T18:00:20.000+00:00',
				},
			],
		},
	],
	[
		'webhookSubscriptions.create',
		{
			id: '{subscription_id}',
			name: 'Bill management',
			organizationId: '{organization_id}',
			status: { enabled: true, actor: 'CLIENT' },
			events: [
				{ type: 'bill.created', version: '1' },
				{ type: 'bill.updated', version: '1' },
				{ type: 'bill.archived', version: '1' },
			],
			notificationUrl: 'https://example.com/billmanagement',
			createdTime: '2026-12-10T23:25:27.127+00:00',
			securityKey: '{security_key}',
		},
	],
	[
		'webhookSubscriptions.sendTest',
		{
			id: '{event_id}',
			type: 'test',
			version: '1',
			subscriptionId: '{subscription_id}',
			payload:
				'{"metadata":{"eventId":"{event_id}","subscriptionId":"{subscription_id}","organizationId":"{organization_id}","eventType":"test","version":"1"},"payload":{"createdDate":"2026-12-15T23:15:27.127+00:00"}}',
			createdTime: '2026-12-15T23:15:27.127+00:00',
			statusCode: 200,
		},
	],
];

it('parses every documented 2xx response sample with its output schema', () => {
	expect(DOCUMENTED).toHaveLength(6);
	const failed = DOCUMENTED.filter(
		([id, body]) => !getBillcomOutputSchema(id).safeParse(body).success,
	).map(([id]) => id);
	expect(failed).toEqual([]);
});

it('keeps the documented fields of a listed bill', () => {
	const [, body] = DOCUMENTED.find(([id]) => id === 'bills.list') ?? [];
	const parsed = getBillcomOutputSchema('bills.list').parse(body) as {
		results: Array<{ id: string; billLineItems: Array<{ amount: number }> }>;
	};
	expect(parsed.results.map((bill) => bill.id)).toEqual([
		'00n02DEFVQGJLUDdxup8',
		'00n02GPMKBOIAFAdxulc',
	]);
	expect(parsed.results[1]?.billLineItems[1]?.amount).toBe(80);
});

it("leaves a receipt's presigned upload URL out of a transaction read (Y20, Y32)", async () => {
	respond({
		id: 'dHJhbnNhY3Rpb246MTIzNDU2',
		uuid: '3b8f2c1e-7d4a-4c9e-9f3b-5a8e1d2c4b70',
		receipts: [
			{
				url: 'https://bill-receipts.s3.amazonaws.com/upload/3b8f2c1e?X-Amz-Signature=5d1c',
				filename: 'receipt-1042.png',
				uuid: '9ddf9db2-210c-45cc-a5b8-c25f3f741721',
			},
		],
	});
	const transaction = await createBillcomOperation('spend.transactions.get')(
		context(),
		{ transactionId: '3b8f2c1e-7d4a-4c9e-9f3b-5a8e1d2c4b70' },
	);
	expect(sent[0]?.url).toBe(
		`${GATEWAY}/spend/transactions/3b8f2c1e-7d4a-4c9e-9f3b-5a8e1d2c4b70`,
	);
	expect(transaction.receipts).toEqual([
		{
			filename: 'receipt-1042.png',
			uuid: '9ddf9db2-210c-45cc-a5b8-c25f3f741721',
		},
	]);
	expect(JSON.stringify(transaction)).not.toContain('X-Amz-Signature');
});
