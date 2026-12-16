// Y13: method, URL and body written out by hand for AvaTax's file uploads and downloads, its
// JSON Patch route, its nested transaction body, its report export and every route whose body
// is a JSON list. Bodies are the request examples from the AvaTax v2 swagger
// (rest.avatax.com/swagger/v2/swagger.json), with URLs spelled out from its paths.
//
// Response samples: the swagger documents no 2xx examples. The 2xx samples below are the ones
// AvaTax's guides print, verbatim: the CreateTransaction response from "Avalara client as a
// merchant" (developer.avalara.com/companion/enhanced-vat-calculations-v2/pky9143573634107/) and
// the PingResultModel from the field examples on the Ping reference page.
import { createAvalaraOperation, getAvalaraOutputSchema } from './endpoints';
import type { AvalaraContext } from './index';

const KEY = 'A1B2C3D4E5F60718';
const ACCOUNT_ID = '2001234567';
const API = 'https://rest.avatax.com/api/v2';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

/** Answers every call with `body` (JSON, or bytes with a content type). */
// `unknown` because each case answers its own JSON body.
function respond(body: unknown, contentType = 'application/json') {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body ?? request?.body,
		});
		const payload =
			body instanceof Uint8Array
				? body
				: body === undefined
					? null
					: JSON.stringify(body);
		return new Response(payload, {
			status: 200,
			headers: body === undefined ? {} : { 'content-type': contentType },
		});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

function context(): AvalaraContext {
	return {
		key: KEY,
		keys: {},
		options: { accountId: ACCOUNT_ID },
		db: {},
		$getAccountId: async () => '',
	} as unknown as AvalaraContext;
}

// `unknown` because a sent body is a string, FormData, a Blob or bytes depending on the route.
function json(body: unknown): unknown {
	return JSON.parse(String(body));
}

// "Avalara client as a merchant", Example request.
const MERCHANT_REQUEST = {
	addresses: {
		shipFrom: { line1: '37715 Duderstadt', city: 'Duderstadt', country: 'DE' },
		shipTo: { line1: '3343 Walcherbauer', city: 'Walcherbauer', country: 'AT' },
	},
	lines: [
		{
			number: '1',
			quantity: 1,
			amount: 15,
			taxCode: 'P0000000',
			description: 'Yarn',
			discounted: false,
			taxIncluded: false,
			marketplaceLiabilityType: 'Seller',
			merchantSellerIdentifier: 'MP-101',
		},
	],
	parameters: [
		{ name: 'Transport', value: 'Seller', unit: '' },
		{ name: 'MerchantEstablishmentCountry', value: 'US' },
		{ name: 'MerchantName', value: 'Merchant Company Name LLC' },
	],
	type: 'SalesOrder',
	date: '2022-12-30',
	companyCode: 'USECASESVATMARKETPLACE',
	customerCode: 'MerchantSellerMP',
	code: 'MerchantSellerMP1122',
	reportingLocationCode: 'MP-101',
	currencyCode: 'EUR',
	isSellerImporterOfRecord: false,
	debugLevel: 'Diagnostic',
};

// "Avalara client as a merchant", Example response.
const MERCHANT_RESPONSE = {
	id: 0,
	code: 'MerchantSellerMP1122',
	companyId: 7844814,
	date: '2022-12-30',
	paymentDate: '2022-12-30',
	status: 'Temporary',
	type: 'SalesOrder',
	currencyCode: 'EUR',
	exchangeRateCurrencyCode: 'EUR',
	customerVendorCode: 'MerchantSellerMP',
	customerCode: 'MerchantSellerMP',
	locationCode: 'MP-101',
	reportingLocationCode: 'MP-101',
	totalAmount: 15,
	totalExempt: 0,
	totalDiscount: 0,
	totalTax: 3,
	totalTaxable: 15,
	totalTaxCalculated: 3,
	exchangeRateEffectiveDate: '2022-12-30',
	exchangeRate: 1,
	isSellerImporterOfRecord: false,
	taxDate: '2022-12-30',
	lines: [
		{
			lineNumber: '1',
			description: 'Yarn',
			lineAmount: 15,
			quantity: 1,
			tax: 3,
			taxableAmount: 15,
			taxCalculated: 3,
			taxCode: 'P0000000',
			taxCodeId: 8087,
			taxIncluded: false,
			merchantSellerIdentifier: 'MP-101',
			details: [
				{
					country: 'AT',
					region: 'AT',
					jurisCode: 'AT',
					jurisName: 'AUSTRIA',
					jurisType: 'CNT',
					jurisdictionType: 'Country',
					rate: 0.2,
					tax: 3,
					taxableAmount: 15,
					taxType: 'Output',
					taxSubTypeId: 'O',
					taxName: 'Standard Rate',
					rateType: 'Standard',
					rateTypeCode: 'S',
					liabilityType: 'Seller',
				},
			],
			vatCode: 'ATSA200CDE',
			deemedSupplier: 'Marketplace',
		},
	],
	addresses: [
		{
			line1: '3343 Walcherbauer',
			city: 'Walcherbauer',
			country: 'AT',
			taxRegionId: 205058,
		},
		{
			line1: '37715 Duderstadt',
			city: 'Duderstadt',
			country: 'DE',
			taxRegionId: 205079,
		},
	],
	summary: [
		{
			country: 'AT',
			region: 'AT',
			jurisType: 'Country',
			jurisCode: 'AT',
			jurisName: 'AUSTRIA',
			taxType: 'Output',
			taxSubType: 'O',
			taxName: 'Standard Rate',
			rateType: 'Standard',
			taxable: 15,
			rate: 0.2,
			tax: 3,
			taxCalculated: 3,
		},
	],
	parameters: [
		{ name: 'Transport', value: 'Seller', unit: '' },
		{ name: 'MerchantEstablishmentCountry', value: 'US' },
		{ name: 'MerchantName', value: 'Merchant Company Name LLC' },
	],
	messages: [
		{
			summary: 'Sections applied for the transaction, JSON format',
			details:
				'[{"LineNo":"1","SectionId":1000273,"Type":"Sourcing","Output":"ShipTo","CitationCodes":"Article33.a","Exclude":false},{"LineNo":"1","SectionId":4,"Type":"RateTypeLiability","Output":"S","CitationCodes":"Article193","Exclude":false},{"LineNo":"1","SectionId":1000224,"Type":"DeemedSupplier","DeemedSupplier":"Marketplace","IsNonPassThru":false,"CitationCodes":"Article14a.2","Exclude":false}]',
			severity: 'Success',
			source: 'Avalara.AvaTax.TaxEngine',
		},
	],
};

// Ping reference page, PingResultModel: each field's documented example.
const PING_RESPONSE = {
	version: '1.0.0.0',
	authenticated: true,
	authenticationType: 'None',
	authenticatedUserName: 'TestUser',
	authenticatedUserId: 98765,
	authenticatedAccountId: 123456789,
	authenticatedCompanyId: 123456789,
	crmid: '1111',
};

describe('documented 2xx samples', () => {
	it.each([
		['transactions.create', MERCHANT_RESPONSE],
		['utilities.ping', PING_RESPONSE],
	] as const)('%s parses the documented answer', (id, answer) => {
		const parsed = getAvalaraOutputSchema(id).safeParse(answer);
		expect(parsed.error?.issues ?? []).toEqual([]);
	});
});

describe('transactions.create (nested body)', () => {
	it('posts the documented body and returns the documented answer', async () => {
		respond(MERCHANT_RESPONSE);
		const result = await createAvalaraOperation('transactions.create')(
			context(),
			{ ...MERCHANT_REQUEST, include: 'Summary' } as never,
		);
		expect(sent).toHaveLength(1);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${API}/transactions/create?%24include=Summary`);
		expect(sent[0]?.headers.get('content-type')).toContain('application/json');
		expect(json(sent[0]?.body)).toEqual(MERCHANT_REQUEST);
		expect(result.totalTax).toBe(3);
		expect(result.lines?.[0]?.details?.[0]?.jurisName).toBe('AUSTRIA');
	});
});

describe('utilities.ping', () => {
	it('gets the ping route and returns the documented answer', async () => {
		respond(PING_RESPONSE);
		const result = await createAvalaraOperation('utilities.ping')(
			context(),
			{},
		);
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url).toBe(`${API}/utilities/ping`);
		expect(sent[0]?.body).toBeUndefined();
		expect(result.authenticated).toBe(true);
	});
});

describe('items.patch (JSON Patch)', () => {
	it('sends the operations list as application/json-patch+json', async () => {
		const operations = [
			{ op: 'replace', path: '/description', value: 'Cold brew 12 oz' },
			{ op: 'remove', path: '/upc' },
		];
		respond({ id: 56789, companyId: 12345, itemCode: 'CB-12' });
		await createAvalaraOperation('items.patch')(context(), {
			companyId: 12345,
			id: 56789,
			operations,
		} as never);
		expect(sent[0]?.method).toBe('PATCH');
		expect(sent[0]?.url).toBe(`${API}/companies/12345/items/56789`);
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/json-patch+json',
		);
		expect(json(sent[0]?.body)).toEqual(operations);
	});
});

const PDF = Buffer.from('%PDF-1.4 resale certificate Dr. Bob Example');
const PNG = Buffer.from('89504e470d0a1a0a', 'hex');

describe('file uploads (multipart)', () => {
	it.each([
		[
			'certificates.uploadImage',
			{ companyId: 12345, id: 7001 },
			'file',
			{
				base64: PDF.toString('base64'),
				filename: 'resale-certificate.pdf',
				contentType: 'application/pdf',
			},
			'POST',
			`${API}/companies/12345/certificates/7001/attachment`,
			'"Success"',
		],
		[
			'items.uploadImage',
			{ companyId: 12345, itemId: 56789 },
			'imageFile',
			{
				base64: PNG.toString('base64'),
				filename: 'cold-brew-12oz.png',
				contentType: 'image/png',
			},
			'POST',
			`${API}/companies/12345/items/56789/images`,
			{ itemImageId: 'img-1', itemId: 56789 },
		],
		[
			'items.updateImage',
			{ companyId: 12345, itemId: 56789, imageId: 'img-1' },
			'imageFile',
			{
				base64: PNG.toString('base64'),
				filename: 'cold-brew-12oz.png',
				contentType: 'image/png',
			},
			'PUT',
			`${API}/companies/12345/items/56789/images/img-1`,
			{ itemImageId: 'img-1', itemId: 56789 },
		],
	] as const)(
		'%s sends the file as one form part',
		async (id, args, field, file, method, url, answer) => {
			respond(typeof answer === 'string' ? JSON.parse(answer) : answer);
			await createAvalaraOperation(id)(context(), {
				...args,
				[field]: file,
			} as never);
			expect(sent).toHaveLength(1);
			expect(sent[0]?.method).toBe(method);
			expect(sent[0]?.url).toBe(url);
			const form = sent[0]?.body;
			expect(form).toBeInstanceOf(FormData);
			const part = (form as FormData).get(field);
			expect(part).toBeInstanceOf(Blob);
			expect((part as File).name).toBe(file.filename);
			expect((part as Blob).type).toBe(file.contentType);
			expect(Buffer.from(await (part as Blob).arrayBuffer())).toEqual(
				Buffer.from(file.base64, 'base64'),
			);
			expect([...(form as FormData).keys()]).toEqual([field]);
		},
	);
});

describe('file downloads', () => {
	it.each([
		[
			'certificates.downloadImage',
			{ companyId: 12345, id: 7001, type: 'Pdf', page: 1 },
			'GET',
			`${API}/companies/12345/certificates/7001/attachment?%24page=1&%24type=Pdf`,
			undefined,
		],
		[
			'reports.download',
			{ id: 4012 },
			'GET',
			`${API}/reports/4012/attachment`,
			undefined,
		],
		[
			'reports.downloadAuditLog',
			{ id: 'b6d6c1f0-audit' },
			'GET',
			`${API}/reports/exportauditlogs/b6d6c1f0-audit/attachment`,
			undefined,
		],
		[
			'taxContent.buildFile',
			{
				companyCode: 'DEFAULT',
				documentDate: '2026-12-10',
				responseType: 'Csv',
				taxCodes: ['P0000000'],
				locationCodes: ['DEFAULT'],
				includeJurisCodes: true,
			},
			'POST',
			`${API}/pointofsaledata/build`,
			{
				companyCode: 'DEFAULT',
				documentDate: '2026-12-10',
				responseType: 'Csv',
				taxCodes: ['P0000000'],
				locationCodes: ['DEFAULT'],
				includeJurisCodes: true,
			},
		],
		[
			'taxContent.downloadRatesByZipCode',
			{ date: '2026-12-01', region: 'WA' },
			'GET',
			`${API}/taxratesbyzipcode/download/2026-12-01?region=WA`,
			undefined,
		],
	] as const)(
		'%s returns the file bytes',
		async (id, args, method, url, body) => {
			const bytes = new Uint8Array(PDF);
			respond(bytes, 'application/octet-stream');
			const result = (await createAvalaraOperation(id)(
				context(),
				args as never,
			)) as unknown as { base64?: string };
			expect(sent[0]?.method).toBe(method);
			expect(sent[0]?.url).toBe(url);
			if (body === undefined) expect(sent[0]?.body).toBeUndefined();
			else expect(json(sent[0]?.body)).toEqual(body);
			expect(JSON.stringify(result)).toContain(PDF.toString('base64'));
		},
	);
});

describe('reports.exportDocumentLines (async report)', () => {
	it('posts the report request and returns the queued report', async () => {
		const queued = [
			{ id: 4012, reportType: 'ExportDocumentLine', status: 'InQueue' },
		];
		respond(queued);
		const result = await createAvalaraOperation('reports.exportDocumentLines')(
			context(),
			{
				companyId: 12345,
				format: 'CSV',
				startDate: '2026-11-01T00:00:00+00:00',
				endDate: '2026-11-30T00:00:00+00:00',
				country: 'US',
				state: 'All',
				dateFilter: 'DocumentDate',
				docType: 'Sales',
			} as never,
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			`${API}/companies/12345/reports/exportdocumentline/initiate`,
		);
		expect(json(sent[0]?.body)).toEqual({
			format: 'CSV',
			startDate: '2026-11-01T00:00:00+00:00',
			endDate: '2026-11-30T00:00:00+00:00',
			country: 'US',
			state: 'All',
			dateFilter: 'DocumentDate',
			docType: 'Sales',
		});
		expect(result[0]?.status).toBe('InQueue');
	});
});

/** Routes the swagger documents without an answer body. */
const NO_BODY = new Set([
	'certificates.deleteCustomFields',
	'certificates.deletePoNumbers',
	'customers.deleteCustomFields',
]);

// Every route whose body is a JSON list: [operation, method, call, URL, body sent].
const LIST_BODIES: ReadonlyArray<
	readonly [string, string, Record<string, unknown>, string, unknown]
> = [
	[
		'accounts.setConfiguration',
		'POST',
		{
			id: 1,
			items: [
				{ category: 'TaxServiceConfig', name: 'MaxLines', value: '1000' },
			],
		},
		'https://rest.avatax.com/api/v2/accounts/1/configuration',
		[{ category: 'TaxServiceConfig', name: 'MaxLines', value: '1000' }],
	],
	[
		'batches.create',
		'POST',
		{
			companyId: 1,
			items: [
				{
					type: 'TransactionImport',
					batchAgent: 'manual',
					name: 'TestBatch',
					files: [
						{
							name: 'samplebatch.csv',
							content:
								'UHJvY2Vzc0NvZGUsRG9jQ29kZSxEb2NUeXBlLERvY0RhdGUsQ29tcGFueUNvZGUsQ3VzdG9tZXJDb2RlLEVudGl0eVVzZUNvZGUsTGluZU5vLFRheENvZGUsVGF4RGF0ZSxJdGVtQ29kZSxEZXNjcmlwdGlvbixRdHksQW1vdW50LERpc2NvdW50LFJlZjEsUmVmMixFeGVtcHRpb25ObyxSZXZBY2N0LERlc3RBZGRyZXNzLERlc3RDaXR5LERlc3RSZWdpb24sRGVzdFBvc3RhbENvZGUsRGVzdENvdW50cnksT3JpZ0FkZHJlc3MsT3JpZ0NpdHksT3JpZ1JlZ2lvbixPcmlnUG9zdGFsQ29kZSxPcmlnQ291bnRyeSxMb2NhdGlvbkNvZGUsU2FsZXNQZXJzb25Db2RlLFB1cmNoYXNlT3JkZXJObyxDdXJyZW5jeUNvZGUsRXhjaGFuZ2VSYXRlLEV4Y2hhbmdlUmF0ZUVmZkRhdGUsUGF5bWVudERhdGUsVGF4SW5jbHVkZWQsRGVzdFRheFJlZ2lvbixPcmlnVGF4UmVnaW9uLFRheGFibGUsVGF4VHlwZSxUb3RhbFRheCxDb3VudHJ5TmFtZSxDb3VudHJ5Q29kZSxDb3VudHJ5UmF0ZSxDb3VudHJ5VGF4LFN0YXRlTmFtZSxTdGF0ZUNvZGUsU3RhdGVSYXRlLFN0YXRlVGF4LENvdW50eU5hbWUsQ291bnR5Q29kZSxDb3VudHlSYXRlLENvdW50eVRheCxDaXR5TmFtZSxDaXR5Q29kZSxDaXR5UmF0ZSxDaXR5VGF4LE90aGVyMU5hbWUsT3RoZXIxQ29kZSxPdGhlcjFSYXRlLE90aGVyMVRheCxPdGhlcjJOYW1lLE90aGVyMkNvZGUsT3RoZXIyUmF0ZSxPdGhlcjJUYXgsT3RoZXIzTmFtZSxPdGhlcjNDb2RlLE90aGVyM1JhdGUsT3RoZXIzVGF4LE90aGVyNE5hbWUsT3RoZXI0Q29kZSxPdGhlcjRSYXRlLE90aGVyNFRheCxSZWZlcmVuY2VDb2RlLEJ1eWVyc1ZBVE5vLElzU2VsbGVySW1wb3J0ZXJPZlJlY29yZCxCUkJ1eWVyVHlwZSxCUkJ1eWVyX0lzRXhlbXB0T3JDYW5ub3RXSF9JUlJGLEJSQnV5ZXJfSXNFeGVtcHRPckNhbm5vdFdIX1BJU1JGLEJSQnV5ZXJfSXNFeGVtcHRPckNhbm5vdFdIX0NPRklOU1JGLEJSQnV5ZXJfSXNFeGVtcHRPckNhbm5vdFdIX0NTTExSRixCUkJ1eWVyX0lzRXhlbXB0X1BJUyxCUkJ1eWVyX0lzRXhlbXB0X0NPRklOUyxCUkJ1eWVyX0lzRXhlbXB0X0NTTEwsSGVhZGVyX0Rlc2NyaXB0aW9uLEVtYWlsDQozLDlhYzI4MGMzLTNhNTUtNGEzNS1iZWQyLWE4M2RiNTNiMDUxZSwxLDEvMS8yMDE0LERFRkFVTFQsQ3VzdDEsLDEsLCwsLCwxMDAwLCwsLCwsMjM1IEUgNDJuZCBTdCAsTmV3IFlvcmssTlksMTAwMTctNTcwMyAgLFVTLDkwMCBXaW5zbG93IFdheSxCYWluYnJpZGdlIElzbGFuZCxXQSw5ODExMCxVUywsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwNCg==',
							contentType: 'text/csv',
							fileExtension: '.csv',
							filePath: 'samplebatch.csv',
						},
					],
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/batches',
		[
			{
				type: 'TransactionImport',
				batchAgent: 'manual',
				name: 'TestBatch',
				files: [
					{
						name: 'samplebatch.csv',
						content:
							'UHJvY2Vzc0NvZGUsRG9jQ29kZSxEb2NUeXBlLERvY0RhdGUsQ29tcGFueUNvZGUsQ3VzdG9tZXJDb2RlLEVudGl0eVVzZUNvZGUsTGluZU5vLFRheENvZGUsVGF4RGF0ZSxJdGVtQ29kZSxEZXNjcmlwdGlvbixRdHksQW1vdW50LERpc2NvdW50LFJlZjEsUmVmMixFeGVtcHRpb25ObyxSZXZBY2N0LERlc3RBZGRyZXNzLERlc3RDaXR5LERlc3RSZWdpb24sRGVzdFBvc3RhbENvZGUsRGVzdENvdW50cnksT3JpZ0FkZHJlc3MsT3JpZ0NpdHksT3JpZ1JlZ2lvbixPcmlnUG9zdGFsQ29kZSxPcmlnQ291bnRyeSxMb2NhdGlvbkNvZGUsU2FsZXNQZXJzb25Db2RlLFB1cmNoYXNlT3JkZXJObyxDdXJyZW5jeUNvZGUsRXhjaGFuZ2VSYXRlLEV4Y2hhbmdlUmF0ZUVmZkRhdGUsUGF5bWVudERhdGUsVGF4SW5jbHVkZWQsRGVzdFRheFJlZ2lvbixPcmlnVGF4UmVnaW9uLFRheGFibGUsVGF4VHlwZSxUb3RhbFRheCxDb3VudHJ5TmFtZSxDb3VudHJ5Q29kZSxDb3VudHJ5UmF0ZSxDb3VudHJ5VGF4LFN0YXRlTmFtZSxTdGF0ZUNvZGUsU3RhdGVSYXRlLFN0YXRlVGF4LENvdW50eU5hbWUsQ291bnR5Q29kZSxDb3VudHlSYXRlLENvdW50eVRheCxDaXR5TmFtZSxDaXR5Q29kZSxDaXR5UmF0ZSxDaXR5VGF4LE90aGVyMU5hbWUsT3RoZXIxQ29kZSxPdGhlcjFSYXRlLE90aGVyMVRheCxPdGhlcjJOYW1lLE90aGVyMkNvZGUsT3RoZXIyUmF0ZSxPdGhlcjJUYXgsT3RoZXIzTmFtZSxPdGhlcjNDb2RlLE90aGVyM1JhdGUsT3RoZXIzVGF4LE90aGVyNE5hbWUsT3RoZXI0Q29kZSxPdGhlcjRSYXRlLE90aGVyNFRheCxSZWZlcmVuY2VDb2RlLEJ1eWVyc1ZBVE5vLElzU2VsbGVySW1wb3J0ZXJPZlJlY29yZCxCUkJ1eWVyVHlwZSxCUkJ1eWVyX0lzRXhlbXB0T3JDYW5ub3RXSF9JUlJGLEJSQnV5ZXJfSXNFeGVtcHRPckNhbm5vdFdIX1BJU1JGLEJSQnV5ZXJfSXNFeGVtcHRPckNhbm5vdFdIX0NPRklOU1JGLEJSQnV5ZXJfSXNFeGVtcHRPckNhbm5vdFdIX0NTTExSRixCUkJ1eWVyX0lzRXhlbXB0X1BJUyxCUkJ1eWVyX0lzRXhlbXB0X0NPRklOUyxCUkJ1eWVyX0lzRXhlbXB0X0NTTEwsSGVhZGVyX0Rlc2NyaXB0aW9uLEVtYWlsDQozLDlhYzI4MGMzLTNhNTUtNGEzNS1iZWQyLWE4M2RiNTNiMDUxZSwxLDEvMS8yMDE0LERFRkFVTFQsQ3VzdDEsLDEsLCwsLCwxMDAwLCwsLCwsMjM1IEUgNDJuZCBTdCAsTmV3IFlvcmssTlksMTAwMTctNTcwMyAgLFVTLDkwMCBXaW5zbG93IFdheSxCYWluYnJpZGdlIElzbGFuZCxXQSw5ODExMCxVUywsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwNCg==',
						contentType: 'text/csv',
						fileExtension: '.csv',
						filePath: 'samplebatch.csv',
					},
				],
			},
		],
	],
	[
		'certExpressInvites.create',
		'POST',
		{
			companyId: 1,
			customerCode: 'C-1042',
			items: [
				{
					recipient: 'bob@example.org',
					coverLetterTitle: 'STANDARD_REQUEST',
					exposureZones: [89],
					exemptReasons: [70],
					deliveryMethod: 'Email',
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/customers/C-1042/certexpressinvites',
		[
			{
				recipient: 'bob@example.org',
				coverLetterTitle: 'STANDARD_REQUEST',
				exposureZones: [89],
				exemptReasons: [70],
				deliveryMethod: 'Email',
			},
		],
	],
	[
		'certificates.create',
		'POST',
		{
			companyId: 1,
			items: [
				{
					id: 0,
					signedDate: '2016-02-01',
					expirationDate: '2020-12-31',
					filename: '6bddb6a9-c2de-49b8-9824-be77a28ac6ea',
					valid: true,
					exemptPercentage: 0,
					exemptionNumber: 'Exempt-1234',
					exemptionReason: { name: 'RESALE' },
					modifiedDate: '2026-12-10',
					taxNumberType: 'FEIN',
					businessNumberType: 'Business Services',
					customers: [
						{
							companyId: 0,
							customerCode: '2173c9cc-3c6b-435c-ab05-518a08b2437f',
							alternateId: '987654321',
							name: 'Dr. Bob Example',
							attnName: 'Attn: Receiving',
							line1: '645 Main Street',
							city: 'Irvine',
							postalCode: '92614',
							phoneNumber: '(949) 555-1212',
							faxNumber: '949.555.1213',
							emailAddress: 'dr.bob.example@example.org',
							contactName: 'Alice Smith',
							country: 'US',
							region: 'CA',
							exposureZones: [{ name: 'Washington' }],
						},
						{
							companyId: 0,
							customerCode: '40d8144e-d13c-4008-9c7c-95a8af1dc559',
							alternateId: '987654321',
							name: 'Dr. Bob Example',
							attnName: 'Attn: Receiving',
							line1: '645 Main Street',
							city: 'Irvine',
							postalCode: '92614',
							phoneNumber: '(949) 555-1212',
							faxNumber: '949.555.1213',
							emailAddress: 'dr.bob.example@example.org',
							contactName: 'Alice Smith',
							country: 'US',
							region: 'CA',
							exposureZones: [{ name: 'Washington' }],
						},
					],
					exposureZone: { name: 'Washington' },
					jobs: [{ id: 7, phases: [{ tasks: [{}] }] }],
					productExemptionCategories: [{ name: 'Solar equipment' }],
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/certificates',
		[
			{
				id: 0,
				signedDate: '2016-02-01',
				expirationDate: '2020-12-31',
				filename: '6bddb6a9-c2de-49b8-9824-be77a28ac6ea',
				valid: true,
				exemptPercentage: 0,
				exemptionNumber: 'Exempt-1234',
				exemptionReason: { name: 'RESALE' },
				modifiedDate: '2026-12-10',
				taxNumberType: 'FEIN',
				businessNumberType: 'Business Services',
				customers: [
					{
						companyId: 0,
						customerCode: '2173c9cc-3c6b-435c-ab05-518a08b2437f',
						alternateId: '987654321',
						name: 'Dr. Bob Example',
						attnName: 'Attn: Receiving',
						line1: '645 Main Street',
						city: 'Irvine',
						postalCode: '92614',
						phoneNumber: '(949) 555-1212',
						faxNumber: '949.555.1213',
						emailAddress: 'dr.bob.example@example.org',
						contactName: 'Alice Smith',
						country: 'US',
						region: 'CA',
						exposureZones: [{ name: 'Washington' }],
					},
					{
						companyId: 0,
						customerCode: '40d8144e-d13c-4008-9c7c-95a8af1dc559',
						alternateId: '987654321',
						name: 'Dr. Bob Example',
						attnName: 'Attn: Receiving',
						line1: '645 Main Street',
						city: 'Irvine',
						postalCode: '92614',
						phoneNumber: '(949) 555-1212',
						faxNumber: '949.555.1213',
						emailAddress: 'dr.bob.example@example.org',
						contactName: 'Alice Smith',
						country: 'US',
						region: 'CA',
						exposureZones: [{ name: 'Washington' }],
					},
				],
				exposureZone: { name: 'Washington' },
				jobs: [{ id: 7, phases: [{ tasks: [{}] }] }],
				productExemptionCategories: [{ name: 'Solar equipment' }],
			},
		],
	],
	[
		'certificates.deleteCustomFields',
		'DELETE',
		{ companyId: 1, id: 1, items: [{ id: 1 }] },
		'https://rest.avatax.com/api/v2/companies/1/certificates/1/custom-fields',
		[{ id: 1 }],
	],
	[
		'certificates.deletePoNumbers',
		'DELETE',
		{ companyId: 1, id: 1, items: [{ id: 1234, poNumber: 'PO-100' }] },
		'https://rest.avatax.com/api/v2/companies/1/certificates/1/po-numbers',
		[{ id: 1234, poNumber: 'PO-100' }],
	],
	[
		'certificates.linkAttributes',
		'POST',
		{
			companyId: 1,
			id: 1,
			items: [{ id: 0, name: 'DIRECT PAY', isSystemCode: false }],
		},
		'https://rest.avatax.com/api/v2/companies/1/certificates/1/attributes/link',
		[{ id: 0, name: 'DIRECT PAY', isSystemCode: false }],
	],
	[
		'certificates.unlinkAttributes',
		'POST',
		{
			companyId: 1,
			id: 1,
			items: [{ id: 0, name: 'DIRECT PAY', isSystemCode: false }],
		},
		'https://rest.avatax.com/api/v2/companies/1/certificates/1/attributes/unlink',
		[{ id: 0, name: 'DIRECT PAY', isSystemCode: false }],
	],
	[
		'companies.create',
		'POST',
		{
			items: [
				{
					id: 12345,
					accountId: 123456789,
					companyCode: 'DEFAULT',
					name: 'Default Company',
					isDefault: false,
					isActive: true,
					taxpayerIdNumber: '123456789',
					isFein: false,
					hasProfile: true,
					isReportingEntity: false,
					defaultCountry: 'US',
					baseCurrencyCode: 'USD',
					roundingLevelId: 'Document',
					isTest: true,
					taxDependencyLevelId: 'Document',
					inProgress: false,
					isDeleted: false,
					isAdvSave: false,
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies',
		[
			{
				id: 12345,
				accountId: 123456789,
				companyCode: 'DEFAULT',
				name: 'Default Company',
				isDefault: false,
				isActive: true,
				taxpayerIdNumber: '123456789',
				isFein: false,
				hasProfile: true,
				isReportingEntity: false,
				defaultCountry: 'US',
				baseCurrencyCode: 'USD',
				roundingLevelId: 'Document',
				isTest: true,
				taxDependencyLevelId: 'Document',
				inProgress: false,
				isDeleted: false,
				isAdvSave: false,
			},
		],
	],
	[
		'companies.createParameters',
		'POST',
		{
			companyId: 1,
			items: [{ companyId: 0, name: 'IsPrimaryAddress', value: 'true' }],
		},
		'https://rest.avatax.com/api/v2/companies/1/parameters',
		[{ companyId: 0, name: 'IsPrimaryAddress', value: 'true' }],
	],
	[
		'companies.createVatNumbers',
		'POST',
		{
			companyId: 1,
			items: [
				{
					companyId: 0,
					vatNumber: 'DE123456789',
					businessName: 'Example GmbH',
					country: 'DE',
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/vatnumbers',
		[
			{
				companyId: 0,
				vatNumber: 'DE123456789',
				businessName: 'Example GmbH',
				country: 'DE',
			},
		],
	],
	[
		'companies.setConfiguration',
		'POST',
		{
			id: 1,
			items: [
				{
					category: 'AvaCertServiceConfig',
					name: 'AllowPending',
					value: 'true',
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/configuration',
		[{ category: 'AvaCertServiceConfig', name: 'AllowPending', value: 'true' }],
	],
	[
		'contacts.create',
		'POST',
		{
			companyId: 1,
			items: [
				{
					contactCode: 'TestContact6a9bdee228a145',
					firstName: 'Bob',
					lastName: 'McExample',
					title: 'Owner',
					line1: '2000 Main Street',
					city: 'Irvine',
					region: 'CA',
					postalCode: '92614',
					country: 'US',
					email: 'bob@example.org',
					phone: '714 555-1212',
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/contacts',
		[
			{
				contactCode: 'TestContact6a9bdee228a145',
				firstName: 'Bob',
				lastName: 'McExample',
				title: 'Owner',
				line1: '2000 Main Street',
				city: 'Irvine',
				region: 'CA',
				postalCode: '92614',
				country: 'US',
				email: 'bob@example.org',
				phone: '714 555-1212',
			},
		],
	],
	[
		'currencyRoundingRules.create',
		'POST',
		{
			accountId: 1,
			items: [
				{
					currencyCode: 'INR',
					precision: 0,
					effDate: '2026-01-01',
					endDate: '9999-12-31',
				},
			],
		},
		'https://rest.avatax.com/api/v2/accounts/1/currencyroundingrules',
		[
			{
				currencyCode: 'INR',
				precision: 0,
				effDate: '2026-01-01',
				endDate: '9999-12-31',
			},
		],
	],
	[
		'customers.addShipToStates',
		'POST',
		{
			companyId: 1,
			customerCode: 'C-1042',
			items: [
				{
					id: 56844,
					name: 'Ohio',
					initials: 'OH',
					geoCode: 241897,
					country: { id: 48371, name: 'United States', initials: 'US' },
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/customers/C-1042/shiptostate',
		[
			{
				id: 56844,
				name: 'Ohio',
				initials: 'OH',
				geoCode: 241897,
				country: { id: 48371, name: 'United States', initials: 'US' },
			},
		],
	],
	[
		'customers.create',
		'POST',
		{
			companyId: 1,
			items: [
				{
					companyId: 0,
					customerCode: '9b39a79f-a660-4d95-a0e8-15e31239cc8e',
					alternateId: '987654321',
					name: 'Dr. Bob Example',
					attnName: 'Attn: Receiving',
					line1: '645 Main Street',
					city: 'Irvine',
					postalCode: '92614',
					phoneNumber: '(949) 555-1212',
					faxNumber: '949.555.1213',
					emailAddress: 'dr.bob.example@example.org',
					contactName: 'Alice Smith',
					country: 'US',
					region: 'CA',
					exposureZones: [{ name: 'Washington' }],
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/customers',
		[
			{
				companyId: 0,
				customerCode: '9b39a79f-a660-4d95-a0e8-15e31239cc8e',
				alternateId: '987654321',
				name: 'Dr. Bob Example',
				attnName: 'Attn: Receiving',
				line1: '645 Main Street',
				city: 'Irvine',
				postalCode: '92614',
				phoneNumber: '(949) 555-1212',
				faxNumber: '949.555.1213',
				emailAddress: 'dr.bob.example@example.org',
				contactName: 'Alice Smith',
				country: 'US',
				region: 'CA',
				exposureZones: [{ name: 'Washington' }],
			},
		],
	],
	[
		'customers.deleteCustomFields',
		'DELETE',
		{ companyId: 1, customerCode: 'C-1042', items: [{ id: 1 }] },
		'https://rest.avatax.com/api/v2/companies/1/customers/C-1042/custom-fields',
		[{ id: 1 }],
	],
	[
		'customers.linkAttributes',
		'PUT',
		{
			companyId: 1,
			customerCode: 'C-1042',
			items: [
				{
					id: 1,
					name: 'ADDRESS CHANGE NEEDED',
					description: 'Customer address change is needed.',
					isSystemCode: false,
					isNonDeliver: true,
					isChangeable: true,
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/customers/C-1042/attributes/link',
		[
			{
				id: 1,
				name: 'ADDRESS CHANGE NEEDED',
				description: 'Customer address change is needed.',
				isSystemCode: false,
				isNonDeliver: true,
				isChangeable: true,
			},
		],
	],
	[
		'customers.removeShipToStates',
		'DELETE',
		{
			companyId: 1,
			customerCode: 'C-1042',
			items: [
				{
					id: 56844,
					name: 'Ohio',
					initials: 'OH',
					geoCode: 241897,
					country: { id: 48371, name: 'United States', initials: 'US' },
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/customers/C-1042/shiptostate',
		[
			{
				id: 56844,
				name: 'Ohio',
				initials: 'OH',
				geoCode: 241897,
				country: { id: 48371, name: 'United States', initials: 'US' },
			},
		],
	],
	[
		'customers.unlinkAttributes',
		'PUT',
		{
			companyId: 1,
			customerCode: 'C-1042',
			items: [
				{
					id: 1,
					name: 'ADDRESS CHANGE NEEDED',
					description: 'Customer address change is needed.',
					isSystemCode: false,
					isNonDeliver: true,
					isChangeable: true,
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/customers/C-1042/attributes/unlink',
		[
			{
				id: 1,
				name: 'ADDRESS CHANGE NEEDED',
				description: 'Customer address change is needed.',
				isSystemCode: false,
				isNonDeliver: true,
				isChangeable: true,
			},
		],
	],
	[
		'dataSources.create',
		'POST',
		{
			companyId: 1,
			items: [
				{
					companyId: 12345,
					source: 'Amazon v2 Extractor',
					instance: '407746e2-d431-474e-b315-8f7ec877748c',
					isEnabled: false,
					isSynced: false,
					isAuthorized: false,
					name: 'TestName',
					externalState: 'Test Path',
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/datasources',
		[
			{
				companyId: 12345,
				source: 'Amazon v2 Extractor',
				instance: '407746e2-d431-474e-b315-8f7ec877748c',
				isEnabled: false,
				isSynced: false,
				isAuthorized: false,
				name: 'TestName',
				externalState: 'Test Path',
			},
		],
	],
	[
		'distanceThresholds.create',
		'POST',
		{
			companyId: 1,
			items: [
				{
					originCountry: 'FR',
					destinationCountry: 'BR',
					thresholdExceeded: false,
					type: 'Sale',
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/distancethresholds',
		[
			{
				originCountry: 'FR',
				destinationCountry: 'BR',
				thresholdExceeded: false,
				type: 'Sale',
			},
		],
	],
	[
		'itemSyncRegistrations.create',
		'POST',
		{
			companyId: 1,
			items: [
				{
					connectorName: 'big-commerce',
					url: 'https://someurl/',
					typeName: 'Webhook',
					events: ['HSCodeAssigned'],
				},
			],
		},
		'https://rest.avatax.com/api/v2/connector-sync/companies/1/registrations',
		[
			{
				connectorName: 'big-commerce',
				url: 'https://someurl/',
				typeName: 'Webhook',
				events: ['HSCodeAssigned'],
			},
		],
	],
	[
		'items.create',
		'POST',
		{
			companyId: 1,
			items: [
				{
					id: 0,
					itemCode: 'CERMUG',
					taxCode: 'P0000000',
					description: 'Ceramic Mug',
					itemGroup: 'Mugs',
					category: 'Home > Kitchen > Mugs',
					source: 'MTCC',
					classifications: [
						{
							id: 12212,
							productCode: '9011900000',
							systemCode: 'TARIC',
							country: 'DE',
							isPremium: false,
						},
					],
					parameters: [
						{ name: 'ScreenSize', value: '24', unit: 'inch' },
						{ name: 'UPC', value: '123456789012' },
						{
							name: 'Summary',
							value:
								"Ceramic mugs are popular vessels for enjoying hot beverages like coffee, tea, or hot chocolate. They're made from clay that's fired at high temperatures, which gives them durability and heat retention properties",
						},
					],
					customParameters: [{ name: 'Material Used', value: 'Nylon' }],
					properties: { color: 'white' },
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/items',
		[
			{
				id: 0,
				itemCode: 'CERMUG',
				taxCode: 'P0000000',
				description: 'Ceramic Mug',
				itemGroup: 'Mugs',
				category: 'Home > Kitchen > Mugs',
				source: 'MTCC',
				classifications: [
					{
						id: 12212,
						productCode: '9011900000',
						systemCode: 'TARIC',
						country: 'DE',
						isPremium: false,
					},
				],
				parameters: [
					{ name: 'ScreenSize', value: '24', unit: 'inch' },
					{ name: 'UPC', value: '123456789012' },
					{
						name: 'Summary',
						value:
							"Ceramic mugs are popular vessels for enjoying hot beverages like coffee, tea, or hot chocolate. They're made from clay that's fired at high temperatures, which gives them durability and heat retention properties",
					},
				],
				customParameters: [{ name: 'Material Used', value: 'Nylon' }],
				properties: { color: 'white' },
			},
		],
	],
	[
		'items.createClassifications',
		'POST',
		{
			companyId: 1,
			itemId: 1,
			items: [
				{ productCode: '9011900000', systemCode: 'TARIC', country: 'DE' },
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/items/1/classifications',
		[{ productCode: '9011900000', systemCode: 'TARIC', country: 'DE' }],
	],
	[
		'items.createCustomParameters',
		'POST',
		{
			companyId: 1,
			itemId: 1,
			items: [{ name: 'Material Used', value: 'Nylon' }],
		},
		'https://rest.avatax.com/api/v2/companies/1/items/1/custom-parameters',
		[{ name: 'Material Used', value: 'Nylon' }],
	],
	[
		'items.createHsDutyDetail',
		'POST',
		{
			companyId: 1,
			itemId: 1,
			items: [
				{
					countryOfImport: 'DE',
					countryOfExport: 'FR',
					countryOfOrigin: 'GB',
					payload: {
						id: '3123123',
						countryOfExport: 'CN',
						countryOfImport: 'US',
						countryOfManufacture: 'CN',
						hscode: '8471.30.0100',
						manufacturerName: 'Shenzhen Tech Manufacturing Co., Ltd.',
						productName: 'Portable Laptop Computer',
						duty: {
							calculationBasis: 'CIF',
							mfn: {
								rate: '0',
								effectiveRate: '0',
								uom: '%',
								currency: 'USD',
								formula: 'Value * 0%',
							},
							hasPunitiveRate: true,
							punitiveRates: [
								{
									rate: {
										rate: '25',
										effectiveRate: '25',
										uom: '%',
										currency: 'USD',
										formula: 'Value * 25%',
									},
									appliesUnderDeminimis: false,
									hsCode99: '9903.88.03',
									rateLabel: 'Section 301 List 3',
									description:
										'Additional duty under Section 301 for goods originating from China',
									applicability: 'China origin goods',
									calculationMethod: 'Ad Valorem',
									stackable: true,
									taxOnTax: false,
								},
							],
							hasFTARate: false,
							ftaRates: [],
						},
						hasCVD: true,
						cvds: [
							{
								productName: 'Portable Laptop Computer',
								manufacturerName: 'Shenzhen Tech Manufacturing Co., Ltd.',
								rate: {
									rate: '10.5',
									effectiveRate: '10.5',
									uom: '%',
									currency: 'USD',
									formula: 'Value * 10.5%',
								},
								notes: 'Countervailing duty applies per DOC case C-570-001',
							},
						],
						hasADD: true,
						adds: [
							{
								productName: 'Portable Laptop Computer',
								manufacturerName: 'Shenzhen Tech Manufacturing Co., Ltd.',
								rate: {
									rate: '15.2',
									effectiveRate: '15.2',
									uom: '%',
									currency: 'USD',
									formula: 'Value * 15.2%',
								},
								notes: 'Antidumping duty applies per DOC case A-570-002',
							},
						],
						hasRestrictions: true,
						hasPGA: true,
						restrictions: [
							{
								type: 'PGA',
								regulation: 'FCC Import Regulations',
								complianceMessage:
									'Product requires FCC certification prior to import',
								condition: 'FCC ID must be declared at entry',
								hsCode: '8471.30.0100',
								governmentAgency: 'Federal Communications Commission',
								pgaCode: 'FCC',
								programCode: 'FCC2',
								agencyCode: 'FCC',
								flagNote: 'Electronic device subject to FCC rules',
								ruleTitle: 'FCC Declaration Requirement',
								ruleSummary:
									'Radio frequency devices must comply with FCC Part 15 rules',
								searchKeyword: 'laptop, radio frequency device',
								legislationTitle: '47 CFR Part 15',
								legislationSummary: 'Rules governing radio frequency devices',
								textLink: 'https://www.ecfr.gov/current/title-47/part-15',
								webLink: 'https://www.fcc.gov/importation',
								topic: 'Telecommunications Compliance',
							},
						],
						effectiveDate: '2026-01-01',
						effectiveRate: 50.7,
						effectiveRateFormula:
							'MFN(0%) + Section301(25%) + CVD(10.5%) + ADD(15.2%)',
					},
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/items/1/hscode/dutydetails',
		[
			{
				countryOfImport: 'DE',
				countryOfExport: 'FR',
				countryOfOrigin: 'GB',
				payload: {
					id: '3123123',
					countryOfExport: 'CN',
					countryOfImport: 'US',
					countryOfManufacture: 'CN',
					hscode: '8471.30.0100',
					manufacturerName: 'Shenzhen Tech Manufacturing Co., Ltd.',
					productName: 'Portable Laptop Computer',
					duty: {
						calculationBasis: 'CIF',
						mfn: {
							rate: '0',
							effectiveRate: '0',
							uom: '%',
							currency: 'USD',
							formula: 'Value * 0%',
						},
						hasPunitiveRate: true,
						punitiveRates: [
							{
								rate: {
									rate: '25',
									effectiveRate: '25',
									uom: '%',
									currency: 'USD',
									formula: 'Value * 25%',
								},
								appliesUnderDeminimis: false,
								hsCode99: '9903.88.03',
								rateLabel: 'Section 301 List 3',
								description:
									'Additional duty under Section 301 for goods originating from China',
								applicability: 'China origin goods',
								calculationMethod: 'Ad Valorem',
								stackable: true,
								taxOnTax: false,
							},
						],
						hasFTARate: false,
						ftaRates: [],
					},
					hasCVD: true,
					cvds: [
						{
							productName: 'Portable Laptop Computer',
							manufacturerName: 'Shenzhen Tech Manufacturing Co., Ltd.',
							rate: {
								rate: '10.5',
								effectiveRate: '10.5',
								uom: '%',
								currency: 'USD',
								formula: 'Value * 10.5%',
							},
							notes: 'Countervailing duty applies per DOC case C-570-001',
						},
					],
					hasADD: true,
					adds: [
						{
							productName: 'Portable Laptop Computer',
							manufacturerName: 'Shenzhen Tech Manufacturing Co., Ltd.',
							rate: {
								rate: '15.2',
								effectiveRate: '15.2',
								uom: '%',
								currency: 'USD',
								formula: 'Value * 15.2%',
							},
							notes: 'Antidumping duty applies per DOC case A-570-002',
						},
					],
					hasRestrictions: true,
					hasPGA: true,
					restrictions: [
						{
							type: 'PGA',
							regulation: 'FCC Import Regulations',
							complianceMessage:
								'Product requires FCC certification prior to import',
							condition: 'FCC ID must be declared at entry',
							hsCode: '8471.30.0100',
							governmentAgency: 'Federal Communications Commission',
							pgaCode: 'FCC',
							programCode: 'FCC2',
							agencyCode: 'FCC',
							flagNote: 'Electronic device subject to FCC rules',
							ruleTitle: 'FCC Declaration Requirement',
							ruleSummary:
								'Radio frequency devices must comply with FCC Part 15 rules',
							searchKeyword: 'laptop, radio frequency device',
							legislationTitle: '47 CFR Part 15',
							legislationSummary: 'Rules governing radio frequency devices',
							textLink: 'https://www.ecfr.gov/current/title-47/part-15',
							webLink: 'https://www.fcc.gov/importation',
							topic: 'Telecommunications Compliance',
						},
					],
					effectiveDate: '2026-01-01',
					effectiveRate: 50.7,
					effectiveRateFormula:
						'MFN(0%) + Section301(25%) + CVD(10.5%) + ADD(15.2%)',
				},
			},
		],
	],
	[
		'items.createParameters',
		'POST',
		{
			companyId: 1,
			itemId: 1,
			items: [{ name: 'ScreenSize', value: '24', unit: 'inch' }],
		},
		'https://rest.avatax.com/api/v2/companies/1/items/1/parameters',
		[{ name: 'ScreenSize', value: '24', unit: 'inch' }],
	],
	[
		'items.createTags',
		'POST',
		{
			companyId: 1,
			itemId: 1,
			items: [
				{ tagName: 'Import_Restricted', itemId: 151284220, companyId: 8010687 },
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/items/1/tags',
		[{ tagName: 'Import_Restricted', itemId: 151284220, companyId: 8010687 }],
	],
	[
		'items.createTaxCodeBatch',
		'POST',
		{
			companyId: 1,
			items: [
				{
					itemId: 445566,
					description: 'Ceramic Mug',
					category: 'Home > Kitchen > Mugs',
					itemType: 'Physical',
					upc: '123456789012',
					summary: 'A beautiful ceramic mug for hot beverages',
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/taxcode-recommendations/batches',
		[
			{
				itemId: 445566,
				description: 'Ceramic Mug',
				category: 'Home > Kitchen > Mugs',
				itemType: 'Physical',
				upc: '123456789012',
				summary: 'A beautiful ceramic mug for hot beverages',
			},
		],
	],
	[
		'items.fetchHsDutyDetail',
		'POST',
		{
			companyId: 1,
			itemId: 1,
			items: [
				{
					countryOfImport: 'IN',
					countryOfExport: 'DE',
					countryOfOrigin: 'GB',
					manufacturerName: 'ABC Manufacturing',
					hscode: '9011900000',
					startDate: '2026-01-01T00:00:00',
					endDate: '2026-01-01T00:00:00',
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/items/1/hscode/dutydetails/$fetch',
		[
			{
				countryOfImport: 'IN',
				countryOfExport: 'DE',
				countryOfOrigin: 'GB',
				manufacturerName: 'ABC Manufacturing',
				hscode: '9011900000',
				startDate: '2026-01-01T00:00:00',
				endDate: '2026-01-01T00:00:00',
			},
		],
	],
	[
		'items.getSyncTaxCodeRecommendations',
		'POST',
		{
			companyId: 1,
			items: [
				{
					itemId: 445566,
					description: 'Ceramic Mug',
					category: 'Home > Kitchen > Mugs',
					itemType: 'Physical',
					upc: '123456789012',
					summary: 'A beautiful ceramic mug for hot beverages',
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/$taxcode-recommendations',
		[
			{
				itemId: 445566,
				description: 'Ceramic Mug',
				category: 'Home > Kitchen > Mugs',
				itemType: 'Physical',
				upc: '123456789012',
				summary: 'A beautiful ceramic mug for hot beverages',
			},
		],
	],
	[
		'items.initiateHsCodeClassification',
		'POST',
		{
			companyId: 1,
			items: [
				{
					itemId: 12345677890,
					countryOfDestinations: ['US', 'CA', 'BR'],
					isPremiumClassification: false,
					isReclassification: false,
					isDisputed: false,
					isPriority: false,
					isExport: false,
					isExportControl: false,
					isCompliance: false,
					instructions: 'Sample instructions.',
					language: 'en-us',
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/items/$initiate-hscode-classification',
		[
			{
				itemId: 12345677890,
				countryOfDestinations: ['US', 'CA', 'BR'],
				isPremiumClassification: false,
				isReclassification: false,
				isDisputed: false,
				isPriority: false,
				isExport: false,
				isExportControl: false,
				isCompliance: false,
				instructions: 'Sample instructions.',
				language: 'en-us',
			},
		],
	],
	[
		'items.patch',
		'PATCH',
		{
			companyId: 12345,
			id: 56789,
			operations: [
				{
					op: 'replace',
					path: '/description',
					value: 'Cold brew coffee, 12 oz can',
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/12345/items/56789',
		[
			{
				op: 'replace',
				path: '/description',
				value: 'Cold brew coffee, 12 oz can',
			},
		],
	],
	[
		'items.syncCatalogue',
		'POST',
		{
			companyId: 1,
			items: [
				{
					itemId: 0,
					itemCode: 'Item 1',
					description: 'Concord Grape Alpha',
					taxCode: 'P0000000',
					itemGroup: 'Drinks',
					category: 'beverages - vinegar - drink',
					source: 'QBO',
					sourceEntityId: 'QBO_1234',
					properties: { color: 'white' },
					classifications: [
						{
							id: 0,
							productCode: '9011900000',
							systemCode: 'TARIC',
							country: 'DE',
							isPremium: false,
						},
					],
					parameters: [
						{ name: 'ScreenSize', value: '24', unit: 'Inch' },
						{ name: 'UPC', value: '123456789012' },
						{
							name: 'Summary',
							value:
								"Ceramic mugs are popular vessels for enjoying hot beverages like coffee, tea, or hot chocolate. They're made from clay that's fired at high temperatures, which gives them durability and heat retention properties",
						},
					],
					customParameters: [{ name: 'Material Used', value: 'Nylon' }],
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/itemcatalogue',
		[
			{
				itemId: 0,
				itemCode: 'Item 1',
				description: 'Concord Grape Alpha',
				taxCode: 'P0000000',
				itemGroup: 'Drinks',
				category: 'beverages - vinegar - drink',
				source: 'QBO',
				sourceEntityId: 'QBO_1234',
				properties: { color: 'white' },
				classifications: [
					{
						id: 0,
						productCode: '9011900000',
						systemCode: 'TARIC',
						country: 'DE',
						isPremium: false,
					},
				],
				parameters: [
					{ name: 'ScreenSize', value: '24', unit: 'Inch' },
					{ name: 'UPC', value: '123456789012' },
					{
						name: 'Summary',
						value:
							"Ceramic mugs are popular vessels for enjoying hot beverages like coffee, tea, or hot chocolate. They're made from clay that's fired at high temperatures, which gives them durability and heat retention properties",
					},
				],
				customParameters: [{ name: 'Material Used', value: 'Nylon' }],
			},
		],
	],
	[
		'items.updateHsDutyDetail',
		'PUT',
		{
			companyId: 1,
			itemId: 1,
			items: [
				{
					countryOfImport: 'DE',
					countryOfExport: 'FR',
					countryOfOrigin: 'GB',
					payload: {
						id: '3123123',
						countryOfExport: 'CN',
						countryOfImport: 'US',
						countryOfManufacture: 'CN',
						hscode: '8471.30.0100',
						manufacturerName: 'Shenzhen Tech Manufacturing Co., Ltd.',
						productName: 'Portable Laptop Computer',
						duty: {
							calculationBasis: 'CIF',
							mfn: {
								rate: '0',
								effectiveRate: '0',
								uom: '%',
								currency: 'USD',
								formula: 'Value * 0%',
							},
							hasPunitiveRate: true,
							punitiveRates: [
								{
									rate: {
										rate: '25',
										effectiveRate: '25',
										uom: '%',
										currency: 'USD',
										formula: 'Value * 25%',
									},
									appliesUnderDeminimis: false,
									hsCode99: '9903.88.03',
									rateLabel: 'Section 301 List 3',
									description:
										'Additional duty under Section 301 for goods originating from China',
									applicability: 'China origin goods',
									calculationMethod: 'Ad Valorem',
									stackable: true,
									taxOnTax: false,
								},
							],
							hasFTARate: false,
							ftaRates: [],
						},
						hasCVD: true,
						cvds: [
							{
								productName: 'Portable Laptop Computer',
								manufacturerName: 'Shenzhen Tech Manufacturing Co., Ltd.',
								rate: {
									rate: '10.5',
									effectiveRate: '10.5',
									uom: '%',
									currency: 'USD',
									formula: 'Value * 10.5%',
								},
								notes: 'Countervailing duty applies per DOC case C-570-001',
							},
						],
						hasADD: true,
						adds: [
							{
								productName: 'Portable Laptop Computer',
								manufacturerName: 'Shenzhen Tech Manufacturing Co., Ltd.',
								rate: {
									rate: '15.2',
									effectiveRate: '15.2',
									uom: '%',
									currency: 'USD',
									formula: 'Value * 15.2%',
								},
								notes: 'Antidumping duty applies per DOC case A-570-002',
							},
						],
						hasRestrictions: true,
						hasPGA: true,
						restrictions: [
							{
								type: 'PGA',
								regulation: 'FCC Import Regulations',
								complianceMessage:
									'Product requires FCC certification prior to import',
								condition: 'FCC ID must be declared at entry',
								hsCode: '8471.30.0100',
								governmentAgency: 'Federal Communications Commission',
								pgaCode: 'FCC',
								programCode: 'FCC2',
								agencyCode: 'FCC',
								flagNote: 'Electronic device subject to FCC rules',
								ruleTitle: 'FCC Declaration Requirement',
								ruleSummary:
									'Radio frequency devices must comply with FCC Part 15 rules',
								searchKeyword: 'laptop, radio frequency device',
								legislationTitle: '47 CFR Part 15',
								legislationSummary: 'Rules governing radio frequency devices',
								textLink: 'https://www.ecfr.gov/current/title-47/part-15',
								webLink: 'https://www.fcc.gov/importation',
								topic: 'Telecommunications Compliance',
							},
						],
						effectiveDate: '2026-01-01',
						effectiveRate: 50.7,
						effectiveRateFormula:
							'MFN(0%) + Section301(25%) + CVD(10.5%) + ADD(15.2%)',
					},
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/items/1/hscode/dutydetails',
		[
			{
				countryOfImport: 'DE',
				countryOfExport: 'FR',
				countryOfOrigin: 'GB',
				payload: {
					id: '3123123',
					countryOfExport: 'CN',
					countryOfImport: 'US',
					countryOfManufacture: 'CN',
					hscode: '8471.30.0100',
					manufacturerName: 'Shenzhen Tech Manufacturing Co., Ltd.',
					productName: 'Portable Laptop Computer',
					duty: {
						calculationBasis: 'CIF',
						mfn: {
							rate: '0',
							effectiveRate: '0',
							uom: '%',
							currency: 'USD',
							formula: 'Value * 0%',
						},
						hasPunitiveRate: true,
						punitiveRates: [
							{
								rate: {
									rate: '25',
									effectiveRate: '25',
									uom: '%',
									currency: 'USD',
									formula: 'Value * 25%',
								},
								appliesUnderDeminimis: false,
								hsCode99: '9903.88.03',
								rateLabel: 'Section 301 List 3',
								description:
									'Additional duty under Section 301 for goods originating from China',
								applicability: 'China origin goods',
								calculationMethod: 'Ad Valorem',
								stackable: true,
								taxOnTax: false,
							},
						],
						hasFTARate: false,
						ftaRates: [],
					},
					hasCVD: true,
					cvds: [
						{
							productName: 'Portable Laptop Computer',
							manufacturerName: 'Shenzhen Tech Manufacturing Co., Ltd.',
							rate: {
								rate: '10.5',
								effectiveRate: '10.5',
								uom: '%',
								currency: 'USD',
								formula: 'Value * 10.5%',
							},
							notes: 'Countervailing duty applies per DOC case C-570-001',
						},
					],
					hasADD: true,
					adds: [
						{
							productName: 'Portable Laptop Computer',
							manufacturerName: 'Shenzhen Tech Manufacturing Co., Ltd.',
							rate: {
								rate: '15.2',
								effectiveRate: '15.2',
								uom: '%',
								currency: 'USD',
								formula: 'Value * 15.2%',
							},
							notes: 'Antidumping duty applies per DOC case A-570-002',
						},
					],
					hasRestrictions: true,
					hasPGA: true,
					restrictions: [
						{
							type: 'PGA',
							regulation: 'FCC Import Regulations',
							complianceMessage:
								'Product requires FCC certification prior to import',
							condition: 'FCC ID must be declared at entry',
							hsCode: '8471.30.0100',
							governmentAgency: 'Federal Communications Commission',
							pgaCode: 'FCC',
							programCode: 'FCC2',
							agencyCode: 'FCC',
							flagNote: 'Electronic device subject to FCC rules',
							ruleTitle: 'FCC Declaration Requirement',
							ruleSummary:
								'Radio frequency devices must comply with FCC Part 15 rules',
							searchKeyword: 'laptop, radio frequency device',
							legislationTitle: '47 CFR Part 15',
							legislationSummary: 'Rules governing radio frequency devices',
							textLink: 'https://www.ecfr.gov/current/title-47/part-15',
							webLink: 'https://www.fcc.gov/importation',
							topic: 'Telecommunications Compliance',
						},
					],
					effectiveDate: '2026-01-01',
					effectiveRate: 50.7,
					effectiveRateFormula:
						'MFN(0%) + Section301(25%) + CVD(10.5%) + ADD(15.2%)',
				},
			},
		],
	],
	[
		'items.upsertClassifications',
		'PUT',
		{
			companyId: 1,
			itemId: 1,
			items: [
				{ productCode: '9011900000', systemCode: 'TARIC', country: 'DE' },
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/items/1/classifications',
		[{ productCode: '9011900000', systemCode: 'TARIC', country: 'DE' }],
	],
	[
		'items.upsertCustomParameter',
		'PUT',
		{
			companyId: 1,
			itemId: 1,
			items: [{ name: 'Material Used', value: 'Nylon' }],
		},
		'https://rest.avatax.com/api/v2/companies/1/items/1/custom-parameters',
		[{ name: 'Material Used', value: 'Nylon' }],
	],
	[
		'items.upsertParameter',
		'PUT',
		{
			companyId: 1,
			itemId: 1,
			items: [{ name: 'ScreenSize', value: '24', unit: 'inch' }],
		},
		'https://rest.avatax.com/api/v2/companies/1/items/1/parameters',
		[{ name: 'ScreenSize', value: '24', unit: 'inch' }],
	],
	[
		'items.verifyHsCode',
		'POST',
		{
			companyId: 1,
			items: [
				{
					itemId: 10021213,
					country: 'DE',
					hsCode: '9011900000',
					isExport: false,
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/items/hscodes/$verify',
		[
			{
				itemId: 10021213,
				country: 'DE',
				hsCode: '9011900000',
				isExport: false,
			},
		],
	],
	[
		'jurisdictionOverrides.create',
		'POST',
		{
			accountId: 1,
			items: [
				{
					accountId: 0,
					description: 'a test JO',
					line1: '5500 Irvine Center Dr',
					city: 'Irvine',
					region: 'CA',
					postalCode: '92618',
					effectiveDate: '2006-08-01',
					endDate: '2099-01-12',
					jurisdictions: [
						{
							code: '075',
							name: 'LAWRENCE',
							type: 'County',
							region: 'AR',
							county: 'LAWRENCE',
							country: 'US',
							shortName: 'LAWRENCE',
							stateFips: '05',
							countyFips: '075',
							id: 5075,
							effectiveDate: '1999-09-01T00:00:00',
							endDate: '9999-12-31T00:00:00',
							isAcm: true,
							isSst: true,
							signatureCode: 'AQOF',
						},
					],
					taxRegionId: 0,
					radius: 5,
					isDefault: false,
				},
			],
		},
		'https://rest.avatax.com/api/v2/accounts/1/jurisdictionoverrides',
		[
			{
				accountId: 0,
				description: 'a test JO',
				line1: '5500 Irvine Center Dr',
				city: 'Irvine',
				region: 'CA',
				postalCode: '92618',
				effectiveDate: '2006-08-01',
				endDate: '2099-01-12',
				jurisdictions: [
					{
						code: '075',
						name: 'LAWRENCE',
						type: 'County',
						region: 'AR',
						county: 'LAWRENCE',
						country: 'US',
						shortName: 'LAWRENCE',
						stateFips: '05',
						countyFips: '075',
						id: 5075,
						effectiveDate: '1999-09-01T00:00:00',
						endDate: '9999-12-31T00:00:00',
						isAcm: true,
						isSst: true,
						signatureCode: 'AQOF',
					},
				],
				taxRegionId: 0,
				radius: 5,
				isDefault: false,
			},
		],
	],
	[
		'locations.create',
		'POST',
		{
			companyId: 1,
			items: [
				{
					id: 56789,
					locationCode: 'DEFAULT',
					description: "Bob's Artisan Pottery",
					addressTypeId: 'Location',
					addressCategoryId: 'MainOffice',
					isMarketplaceOutsideUsa: false,
					line1: '2000 Main Street',
					city: 'Irvine',
					county: 'Orange',
					region: 'CA',
					postalCode: '92614',
					country: 'US',
					latitude: 33.6846,
					longitude: -117.8265,
					isDefault: true,
					isRegistered: true,
					dbaName: "Bob's Artisan Pottery",
					outletName: 'Main Office',
					registeredDate: '2015-01-01T00:00:00',
					settings: [{ questionId: 17, value: 'abcdefghij' }],
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/locations',
		[
			{
				id: 56789,
				locationCode: 'DEFAULT',
				description: "Bob's Artisan Pottery",
				addressTypeId: 'Location',
				addressCategoryId: 'MainOffice',
				isMarketplaceOutsideUsa: false,
				line1: '2000 Main Street',
				city: 'Irvine',
				county: 'Orange',
				region: 'CA',
				postalCode: '92614',
				country: 'US',
				latitude: 33.6846,
				longitude: -117.8265,
				isDefault: true,
				isRegistered: true,
				dbaName: "Bob's Artisan Pottery",
				outletName: 'Main Office',
				registeredDate: '2015-01-01T00:00:00',
				settings: [{ questionId: 17, value: 'abcdefghij' }],
			},
		],
	],
	[
		'locations.createParameters',
		'POST',
		{
			companyId: 1,
			locationId: 1,
			items: [
				{ id: 0, name: 'NumberOfUnitsForRent', unit: 'Count', value: '10' },
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/locations/1/parameters',
		[{ id: 0, name: 'NumberOfUnitsForRent', unit: 'Count', value: '10' }],
	],
	[
		'nexus.create',
		'POST',
		{
			companyId: 1,
			items: [
				{
					companyId: 0,
					country: 'US',
					region: 'CA',
					jurisdictionTypeId: 'State',
					jurisCode: '06',
					jurisName: 'CALIFORNIA',
					nexusTypeId: 'SalesOrSellersUseTax',
					hasLocalNexus: true,
					hasPermanentEstablishment: true,
					taxTypeGroup: 'SalesAndUse',
					nexusTaxTypeGroup: 'SalesAndUse',
					isSellerImporterOfRecord: false,
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/nexus',
		[
			{
				companyId: 0,
				country: 'US',
				region: 'CA',
				jurisdictionTypeId: 'State',
				jurisCode: '06',
				jurisName: 'CALIFORNIA',
				nexusTypeId: 'SalesOrSellersUseTax',
				hasLocalNexus: true,
				hasPermanentEstablishment: true,
				taxTypeGroup: 'SalesAndUse',
				nexusTaxTypeGroup: 'SalesAndUse',
				isSellerImporterOfRecord: false,
			},
		],
	],
	[
		'nexus.createParameters',
		'POST',
		{
			companyId: 1,
			nexusId: 1,
			items: [{ name: 'IsRemoteSeller', value: 'true' }],
		},
		'https://rest.avatax.com/api/v2/companies/1/nexus/1/parameters',
		[{ name: 'IsRemoteSeller', value: 'true' }],
	],
	[
		'nexus.declareByAddress',
		'POST',
		{
			companyId: 1,
			items: [
				{
					effectiveDate: '2018-01-01T00:00:00',
					endDate: '2020-12-31T00:00:00',
					line1: '2000 Main Street',
					city: 'Irvine',
					region: 'CA',
					country: 'US',
					postalCode: '92614',
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/nexus/byaddress',
		[
			{
				effectiveDate: '2018-01-01T00:00:00',
				endDate: '2020-12-31T00:00:00',
				line1: '2000 Main Street',
				city: 'Irvine',
				region: 'CA',
				country: 'US',
				postalCode: '92614',
			},
		],
	],
	[
		'settings.create',
		'POST',
		{
			companyId: 1,
			items: [
				{ id: 56789, set: 'ItemsToRemember', name: 'Texas', value: 'Alamo' },
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/settings',
		[{ id: 56789, set: 'ItemsToRemember', name: 'Texas', value: 'Alamo' }],
	],
	[
		'taxCodes.create',
		'POST',
		{
			companyId: 1,
			items: [
				{
					taxCode: 'PS081282',
					taxCodeTypeId: 'P',
					description: 'Yarn',
					parentTaxCode: 'PS080100',
					goodsServiceCode: 0,
					entityUseCode: '',
					isActive: true,
					isSSTCertified: false,
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/taxcodes',
		[
			{
				taxCode: 'PS081282',
				taxCodeTypeId: 'P',
				description: 'Yarn',
				parentTaxCode: 'PS080100',
				goodsServiceCode: 0,
				entityUseCode: '',
				isActive: true,
				isSSTCertified: false,
			},
		],
	],
	[
		'taxRules.create',
		'POST',
		{
			companyId: 1,
			items: [
				{
					id: 56789,
					companyId: 12345,
					taxCode: 'FR020800',
					stateFIPS: '04',
					jurisName: 'MARICOPA',
					jurisCode: '013',
					jurisdictionTypeId: 'County',
					taxTypeId: 'BothSalesAndUseTax',
					taxTypeCode: 'ALL',
					taxRuleTypeId: 'ProductTaxabilityRule',
					isAllJuris: false,
					value: 0,
					cap: 0,
					threshold: 0,
					effectiveDate: '2026-12-10',
					description: 'Freight',
					countyFIPS: '013',
					country: 'US',
					region: 'AZ',
					taxTypeGroup: 'SalesAndUse',
					taxSubType: 'ALL',
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/taxrules',
		[
			{
				id: 56789,
				companyId: 12345,
				taxCode: 'FR020800',
				stateFIPS: '04',
				jurisName: 'MARICOPA',
				jurisCode: '013',
				jurisdictionTypeId: 'County',
				taxTypeId: 'BothSalesAndUseTax',
				taxTypeCode: 'ALL',
				taxRuleTypeId: 'ProductTaxabilityRule',
				isAllJuris: false,
				value: 0,
				cap: 0,
				threshold: 0,
				effectiveDate: '2026-12-10',
				description: 'Freight',
				countyFIPS: '013',
				country: 'US',
				region: 'AZ',
				taxTypeGroup: 'SalesAndUse',
				taxSubType: 'ALL',
			},
		],
	],
	[
		'transactions.createVarianceReport',
		'POST',
		{ companyCode: 'DEFAULT', items: [{}] },
		'https://rest.avatax.com/api/v2/companies/DEFAULT/variance',
		[{}],
	],
	[
		'upcs.create',
		'POST',
		{
			companyId: 1,
			items: [
				{ upc: '023032550992', legacyTaxCode: 'PS081282', description: 'Yarn' },
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/upcs',
		[{ upc: '023032550992', legacyTaxCode: 'PS081282', description: 'Yarn' }],
	],
	[
		'users.create',
		'POST',
		{
			accountId: 1,
			items: [
				{
					id: 12345,
					accountId: 123456789,
					companyId: 123456,
					userName: 'dana.okafor',
					firstName: 'Dana',
					lastName: 'Okafor',
					email: 'dr.bob.example@example.org',
					postalCode: '98110',
					securityRoleId: 'AccountUser',
					passwordStatus: 'UserCanChange',
					isActive: true,
					suppressNewUserEmail: false,
					isDeleted: false,
				},
			],
		},
		'https://rest.avatax.com/api/v2/accounts/1/users',
		[
			{
				id: 12345,
				accountId: 123456789,
				companyId: 123456,
				userName: 'dana.okafor',
				firstName: 'Dana',
				lastName: 'Okafor',
				email: 'dr.bob.example@example.org',
				postalCode: '98110',
				securityRoleId: 'AccountUser',
				passwordStatus: 'UserCanChange',
				isActive: true,
				suppressNewUserEmail: false,
				isDeleted: false,
			},
		],
	],
	[
		'vendors.create',
		'POST',
		{
			companyId: 1,
			items: [
				{
					customerCode: '29857dac-212c-4da3-a15e-53e3faad5656',
					isVendor: true,
					vendorAdditionalInfo: {
						id: 1,
						vendorId: 12345,
						costCenterId: 100,
						costCenterCode: 'CC-MAIN',
						itemCodeId: 200,
						itemCode: 'ITEM-001',
						defaultTaxExemption: 'RESALE',
						shipFromLocationId: 1001,
						shipFromLocationCode: 'WAREHOUSE-01',
						shipFromAddressLine: '1234 Warehouse Drive',
						shipFromAddressCity: 'Seattle',
						shipFromAddressState: 'WA',
						shipFromAddressZip: '98101',
						shipFromAddressCountry: 'US',
						shipToLocationId: 2001,
						shipToLocationCode: 'STORE-01',
						shipToAddressLine: '5678 Main Street',
						shipToAddressCity: 'Portland',
						shipToAddressState: 'OR',
						shipToAddressZip: '97201',
						shipToAddressCountry: 'US',
						isTrustedVendor: true,
						isAccrual: false,
						isTaxOnVendor: false,
					},
					companyId: 0,
					alternateId: 'VENDOR123456',
					name: 'ABC Supply Company',
					attnName: 'Attn: Accounts Payable',
					line1: '1234 Industrial Blvd',
					city: 'Chicago',
					postalCode: '60601',
					phoneNumber: '(312) 555-1234',
					faxNumber: '312.555.1235',
					emailAddress: 'accounting@abcsupply.com',
					contactName: 'John Vendor',
					country: 'US',
					region: 'IL',
					exposureZones: [{ name: 'Washington' }],
				},
			],
		},
		'https://rest.avatax.com/api/v2/companies/1/vendors',
		[
			{
				customerCode: '29857dac-212c-4da3-a15e-53e3faad5656',
				isVendor: true,
				vendorAdditionalInfo: {
					id: 1,
					vendorId: 12345,
					costCenterId: 100,
					costCenterCode: 'CC-MAIN',
					itemCodeId: 200,
					itemCode: 'ITEM-001',
					defaultTaxExemption: 'RESALE',
					shipFromLocationId: 1001,
					shipFromLocationCode: 'WAREHOUSE-01',
					shipFromAddressLine: '1234 Warehouse Drive',
					shipFromAddressCity: 'Seattle',
					shipFromAddressState: 'WA',
					shipFromAddressZip: '98101',
					shipFromAddressCountry: 'US',
					shipToLocationId: 2001,
					shipToLocationCode: 'STORE-01',
					shipToAddressLine: '5678 Main Street',
					shipToAddressCity: 'Portland',
					shipToAddressState: 'OR',
					shipToAddressZip: '97201',
					shipToAddressCountry: 'US',
					isTrustedVendor: true,
					isAccrual: false,
					isTaxOnVendor: false,
				},
				companyId: 0,
				alternateId: 'VENDOR123456',
				name: 'ABC Supply Company',
				attnName: 'Attn: Accounts Payable',
				line1: '1234 Industrial Blvd',
				city: 'Chicago',
				postalCode: '60601',
				phoneNumber: '(312) 555-1234',
				faxNumber: '312.555.1235',
				emailAddress: 'accounting@abcsupply.com',
				contactName: 'John Vendor',
				country: 'US',
				region: 'IL',
				exposureZones: [{ name: 'Washington' }],
			},
		],
	],
];

describe('list bodies', () => {
	it.each(LIST_BODIES)(
		'%s sends the list as the JSON body',
		async (id, method, call, url, body) => {
			// AvaTax documents no answer sample for these; an empty answer fits every one.
			respond(
				NO_BODY.has(id)
					? undefined
					: getAvalaraOutputSchema(id as never).safeParse([]).success
						? []
						: {},
			);
			await createAvalaraOperation(id as never)(context(), call as never);
			expect(sent).toHaveLength(1);
			expect(sent[0]?.method).toBe(method);
			expect(sent[0]?.url).toBe(url);
			expect(json(sent[0]?.body)).toEqual(body);
		},
	);
});
