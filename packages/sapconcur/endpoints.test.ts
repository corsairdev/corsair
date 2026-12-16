import { createCorsair, createIntegrationKeyManager } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sapconcurEndpointMeta } from './endpoints/catalog';
import { sapconcur } from './index';

const reportId = '764428DD6A664AF0BFCB';
const userID = '32C2FCC3-B2E8-4907-9672-5B3F49B1C643';
const args = { userID, reportId, contextType: 'TRAVELER' as const };
const origin = 'https://us2.api.concursolutions.com';
const emea = 'https://eu2.api.concursolutions.com';
const token = 'mock-concur-access';
const kek = '0123456789abcdef0123456789abcdef';
const report = { reportId, userId: userID, name: 'Conference expenses' };
function response(body: unknown, status = 200) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}
afterEach(() => jest.restoreAllMocks());

it('encodes the report context and sends the locale and OAuth token', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(report));
	const c = createCorsair({
		plugins: [sapconcur({ key: token, geolocation: emea })],
	});
	await expect(
		c.sapconcur.api.reports.get({ ...args, acceptLanguage: 'en-US' }),
	).resolves.toEqual(report);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		`${emea}/expensereports/v4/users/${userID}/context/TRAVELER/reports/${reportId}`,
	);
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe(`Bearer ${token}`);
	expect(headers.get('Accept-Language')).toBe('en-US');
});

it('sends COMPACT mode and preserves purchase order and exception arrays', async () => {
	const compact = {
		purchaseRequestId: userID,
		purchaseOrders: [{ purchaseOrderNumber: 'PO10001' }],
		purchaseRequestExceptions: [{ exceptionCode: '0070071', isCleared: false }],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(compact));
	const c = createCorsair({
		plugins: [sapconcur({ key: token, geolocation: origin })],
	});
	await expect(
		c.sapconcur.api.purchaseRequests.get({ id: userID, mode: 'COMPACT' }),
	).resolves.toEqual(compact);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		`${origin}/purchaserequest/v4/purchaserequests/${userID}?mode=COMPACT`,
	);
	expect(init?.method).toBe('GET');
});

it.each([
	{ userId: userID },
	{ userEmail: 'buyer@example.test' },
	{ userLoginId: 'buyer-login' },
])(
	'creates a purchase request with one employee identifier and line item arrays',
	async (employee) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response({ id: userID }, 202));
		const c = createCorsair({
			plugins: [sapconcur({ key: token, geolocation: origin })],
		});
		const lineItems = [
			{
				purchaseType: 'GOODS',
				vendorCode: 'VEN1',
				vendorAddressCode: 'ADDR1',
				description: 'Office supplies',
				quantity: '1',
				unitPrice: '12.50',
				url: ['https://example.test/item'],
			},
		];
		const input = { ...employee, currencyCode: 'USD', lineItems };
		await expect(
			c.sapconcur.api.purchaseRequests.create(input),
		).resolves.toMatchObject({ id: userID });
		const [url, init] = fetch.mock.calls[0] ?? [];
		expect(String(url)).toBe(`${origin}/purchaserequest/v4/purchaserequests`);
		expect(init?.method).toBe('POST');
		expect(JSON.parse(String(init?.body))).toEqual(input);
	},
);

it('prefers stored OAuth credentials and geolocation field by field with a database', async () => {
	const env = createTestDatabase();
	try {
		await createIntegrationAndAccount(env.db, 'sapconcur');
		const { sapconcur: concur } = createCorsair({
			plugins: [sapconcur({ key: token, geolocation: origin })],
			database: env.db,
			kek,
		});
		await concur.keys.issue_new_dek();
		expect(await concur.keys.get_access_token()).toBeNull();
		expect(await concur.keys.get_geolocation()).toBeNull();
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => response(report));
		await concur.api.reports.get(args);
		await concur.keys.set_geolocation(emea);
		await concur.api.reports.get(args);
		await concur.keys.set_access_token('mock-stored-concur-token');
		await concur.api.reports.get(args);
		expect(
			fetch.mock.calls.map(([url, init]) => [
				new URL(String(url)).origin,
				new Headers(init?.headers).get('Authorization'),
			]),
		).toEqual([
			[origin, `Bearer ${token}`],
			[emea, `Bearer ${token}`],
			[emea, 'Bearer mock-stored-concur-token'],
		]);
	} finally {
		env.cleanup();
	}
});

it('refreshes an expired grant on its current host and uses rotated credentials and geolocation', async () => {
	const env = createTestDatabase();
	try {
		await createIntegrationAndAccount(env.db, 'sapconcur');
		const c = createCorsair({ plugins: [sapconcur()], database: env.db, kek });
		const integration = createIntegrationKeyManager({
			authType: 'oauth_2',
			integrationName: 'sapconcur',
			kek,
			database: { db: env.db, isPg: false } as Parameters<
				typeof createIntegrationKeyManager
			>[0]['database'],
		});
		await integration.issue_new_dek();
		await integration.set_client_id('mock-client');
		await integration.set_client_secret('mock-client-secret');
		const { keys, api } = c.sapconcur;
		await keys.issue_new_dek();
		await keys.set_refresh_token('mock-old-refresh');
		await keys.set_access_token('mock-expired-access');
		await keys.set_expires_at('100');
		await keys.set_geolocation(origin);
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				response({
					access_token: 'mock-new-access',
					refresh_token: 'mock-new-refresh',
					expires_in: '3600',
					geolocation: emea,
				}),
			)
			.mockResolvedValueOnce(response(report));
		await expect(api.reports.get(args)).resolves.toEqual(report);
		expect(String(fetch.mock.calls[0]?.[0])).toBe(`${origin}/oauth2/v0/token`);
		expect(
			new URLSearchParams(String(fetch.mock.calls[0]?.[1]?.body)).get(
				'refresh_token',
			),
		).toBe('mock-old-refresh');
		expect(String(fetch.mock.calls[1]?.[0])).toMatch(
			/^https:\/\/eu2\.api\.concursolutions\.com\//,
		);
		expect(await keys.get_refresh_token()).toBe('mock-new-refresh');
		expect(await keys.get_geolocation()).toBe(emea);
	} finally {
		env.cleanup();
	}
});

it('uses PATCH for approval and returns a bodiless success without repeating the action', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(undefined, 204));
	const c = createCorsair({ plugins: [sapconcur({ key: token })] });
	await expect(
		c.sapconcur.api.reportWorkflows.approve({ reportId, comment: 'Approved' }),
	).resolves.toEqual({ success: true, status: 204 });
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		`${origin}/expensereports/v4/reports/${reportId}/approve`,
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('PATCH');
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		comment: 'Approved',
	});
	expect(sapconcurEndpointMeta['reportWorkflows.approve'].riskLevel).toBe(
		'destructive',
	);
	expect(sapconcurEndpointMeta['cashAdvances.issue'].riskLevel).toBe(
		'destructive',
	);
});

it('keeps the vendor error intact when optional text is empty or punctuation only', async () => {
	const errorMessage = 'Please enter a valid report name.';
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => response({ errorMessage }, 400));
	const c = createCorsair({ plugins: [sapconcur({ key: token })] });
	await expect(
		c.sapconcur.api.reports.create({
			userID,
			contextType: 'TRAVELER',
			name: '',
			comment: '',
		}),
	).rejects.toThrow(errorMessage);
	await expect(
		c.sapconcur.api.reports.create({
			userID,
			contextType: 'TRAVELER',
			name: ' ',
			comment: '-',
		}),
	).rejects.toThrow(errorMessage);
});

it('sends a receipt as the documented fileContent multipart field', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(undefined, 201));
	const c = createCorsair({ plugins: [sapconcur({ key: token })] });
	await c.sapconcur.api.quickExpenses.createWithImage({
		userId: userID,
		contextType: 'TRAVELER',
		fileContent: {
			filename: 'receipt.pdf',
			contentType: 'application/pdf',
			base64: 'JVBERi0xLjUK',
		},
	});
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		`${origin}/quickexpense/v4/users/${userID}/context/TRAVELER/quickexpenses/image`,
	);
	expect(
		(fetch.mock.calls[0]?.[1]?.body as FormData).get('fileContent'),
	).toMatchObject({ name: 'receipt.pdf' });
});

it('sends the ERP posting confirmation as JSON to the Financial Integration gateway', async () => {
	const result = [
		{ docId: 'example-doc', postingConfirmationResult: 'SUCCESS' },
	];
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(result));
	const { sapconcur: c } = createCorsair({
		plugins: [sapconcur({ key: token, geolocation: emea })],
	});
	const body = {
		systemId: 'test-erp',
		postingConfirmations: [
			{
				docId: 'example-doc',
				overallPostingStatusCode: 'success' as const,
				systemMessages: [],
			},
		],
	};
	await expect(
		c.api.financialTransactions.postErpPostingConfirmations({
			docType: 'expense',
			...body,
		}),
	).resolves.toEqual(result);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		`${emea}/financialintegration/fi/v4/companies/transactiontypes/expense/transactions/postingconfirmations`,
	);
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual(body);
});

it('returns documented arrays from expense collections and report form fields', async () => {
	const expenses = [{ expenseId: 'example-expense' }];
	const fields = [{ fieldId: 'Name', dataType: 'String' }];
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(expenses))
		.mockResolvedValueOnce(response([]))
		.mockResolvedValueOnce(response(fields));
	const { sapconcur: c } = createCorsair({
		plugins: [sapconcur({ key: token, geolocation: emea })],
	});
	await expect(c.api.expenses.listForReport(args)).resolves.toEqual(expenses);
	await expect(
		c.api.expenses.listItemizations({ ...args, expenseId: 'example-expense' }),
	).resolves.toEqual([]);
	await expect(c.api.reports.getFormFields({ reportId })).resolves.toEqual(
		fields,
	);
});
