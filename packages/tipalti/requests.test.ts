// Y13: method, URL and body written out by hand for Tipalti's nested and batch bodies, its
// application/json-patch+json routes and its paged lists. Bodies are the request examples on each
// route's reference page (documentation.tipalti.com/reference), with URLs spelled out from its
// paths; answers are the 2xx examples printed on the same pages (documented.test.ts has them all).
// The token exchange follows "Client credentials flow > Step 1: Retrieve access token".
import { AuthMissingError } from 'corsair/core';
import { createTipaltiOperation } from './endpoints';
import type { TipaltiContext } from './index';
import { tipalti } from './index';

const ACCESS_TOKEN = 'at-5e8c1a7d3b9f2e64c0a1';
const API = 'https://api-p.tipalti.com/api/v1';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

/** Answers each call with the next body in `answers` (JSON). */
// `unknown` because each case answers its own JSON body.
function respond(...answers: Array<{ status?: number; body: unknown }>) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body ?? request?.body,
		});
		const answer = answers.shift();
		if (!answer) throw new Error('unmocked fetch');
		return new Response(JSON.stringify(answer.body), {
			status: answer.status ?? 200,
			headers: { 'content-type': 'application/json' },
		});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

function context(key = ACCESS_TOKEN): TipaltiContext {
	return {
		key,
		keys: {},
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as TipaltiContext;
}

function json(body: unknown): unknown {
	return JSON.parse(String(body));
}

// Shaped like the reference page "Create payment batch" request and 201 examples.
const PAYMENT_LINE = {
	payeeId: '1234555550001234567890000',
	amountSubmitted: { amount: 11, currency: 'USD' },
	refCode: 'RefCode1234',
	scheduledDate: '2026-12-15T00:00:00.000Z',
	scheduleType: 'ARRIVAL' as const,
	isVisibleToPayeeWhenScheduled: false,
	isThresholdIgnored: false,
	isMaxWithholdingApplied: false,
	isTaxValidationIgnored: false,
	eWalletMessage: 'String value',
	bankingMessage: 'String value',
	emailMessage: 'String value',
	incomeType: 'String value',
	additionalWithholding: 1.1,
	usSource: 1.1,
	payingEntityId: '1234489550001234567891111',
	customFieldValues: [
		{ customFieldId: '1111489550001234567890000', value: 'MyCustomFieldValue' },
	],
};

describe('nested and batch bodies', () => {
	it('creates a payment batch with the payment instructions as the body', async () => {
		respond({ status: 201, body: { id: '3468489550001234567890000' } });
		const result = await createTipaltiOperation('paymentBatches.create')(
			context(),
			{
				paymentInstructions: [PAYMENT_LINE],
				name: 'String value',
			},
		);
		expect(sent).toHaveLength(1);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${API}/payment-batches`);
		expect(sent[0]?.headers.get('authorization')).toBe(
			`Bearer ${ACCESS_TOKEN}`,
		);
		expect(sent[0]?.headers.get('content-type')).toContain('application/json');
		expect(json(sent[0]?.body)).toEqual({
			paymentInstructions: [PAYMENT_LINE],
			name: 'String value',
		});
		expect(result).toEqual({ id: '3468489550001234567890000' });
	});

	it('creates an invoice batch with the header and the invoice lines', async () => {
		// Reference page "Create invoice batch": request example.
		const invoice = {
			batchItemId: 'aBc123',
			refCode: 'MyRefCode123',
			invoiceNumber: 'INV_11223344',
			subject: 'Beverages for company meeting',
			payeeVatNumber: 'BE01239954XX',
			invoiceDate: '2023-01-08T00:00:00Z',
			dueDate: '2023-01-08T00:00:00Z',
			currency: 'USD',
			payeeId: '4463092781618608436150000',
			description: 'Food and beverages for the new year toast',
			payerEntityId: '4463092781618608436150000',
			apAccountId: '4463092781618608436150000',
			incomeType: 'Patents' as const,
			customFieldValues: [
				{
					customFieldId: '5843667032817017815260000',
					valuesIds: ['5843667032817017815260001'],
					value: null,
				},
			],
			lines: [
				{
					description: 'Pizza with toppings',
					quantity: 1,
					unitPrice: 100.5,
					netAmount: 100.5,
					taxAmount: 15.75,
					taxCodeId: '4463092781618608436150000',
					expenseAccountId: '415309233111860870001234',
					customFieldValues: [
						{
							customFieldId: '5843667032817017815260000',
							valuesIds: ['5843667032817017815260001'],
							value: null,
						},
					],
					externalLineId: 'LINE-001',
				},
			],
		};
		respond({
			status: 201,
			body: {
				id: '4463092781618608436150000',
				status: 'QUEUED',
				timeCreated: '2023-10-03T00:00:00.000Z',
				operationType: 'CREATE',
			},
		});
		await createTipaltiOperation('invoiceBatches.create')(context(), {
			batchHeader: { operationType: 'CREATE' },
			items: [invoice],
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${API}/invoice-batches`);
		expect(json(sent[0]?.body)).toEqual({
			batchHeader: { operationType: 'CREATE' },
			items: [invoice],
		});
	});

	it('refuses an unknown key inside a payment instruction instead of dropping it (Y36)', async () => {
		respond();
		await expect(
			createTipaltiOperation('paymentBatches.create')(context(), {
				paymentInstructions: [{ ...PAYMENT_LINE, approvedBy: 'cfo' }],
			} as never),
		).rejects.toThrow(/paymentInstructions\.0: 1 unknown field/);
		expect(sent).toHaveLength(0);
	});

	it('refuses an unknown top-level key (Y18)', async () => {
		respond();
		await expect(
			createTipaltiOperation('paymentBatches.create')(context(), {
				paymentInstructions: [PAYMENT_LINE],
				autoApprove: true,
			} as never),
		).rejects.toThrow(/1 unknown field; this operation takes/);
		expect(sent).toHaveLength(0);
	});

	it('adds a custom field value option under the field', async () => {
		const answer = {
			id: '3333489550001234567890000',
			externalId: 'ExternalId1234',
			value: 'Value1234',
			payerEntityIds: ['1234489550001234567891111', '123448955000123456789112'],
		};
		respond({ status: 201, body: answer });
		const result = await createTipaltiOperation(
			'customFields.createValueOption',
		)(context(), {
			id: '1111489550001234567890000',
			externalId: 'ExternalId1234',
			value: 'Value1234',
			payerEntityIds: ['1234489550001234567891111', '123448955000123456789112'],
		});
		expect(sent[0]?.url).toBe(
			`${API}/custom-fields/1111489550001234567890000/value-options`,
		);
		expect(json(sent[0]?.body)).toEqual({
			externalId: 'ExternalId1234',
			value: 'Value1234',
			payerEntityIds: ['1234489550001234567891111', '123448955000123456789112'],
		});
		expect(result).toEqual(answer);
	});
});

describe('application/json-patch+json routes', () => {
	it('sends an ACH payment method as JSON Patch and masks the numbers in the answer', async () => {
		// Reference page "Update payee payment method": ACH request and response examples.
		const information = {
			nameOnAccount: 'John Doe',
			accountNumber: '123456789',
			routingCode: '123456789',
			bankName: 'Bank of America',
			accountType: 'SAVINGS' as const,
		};
		respond({
			body: {
				paymentMethodInformation: information,
				paymentMethodType: 'ACH',
				currency: 'USD',
			},
		});
		const result = await createTipaltiOperation('payees.updatePaymentMethod')(
			context(),
			{
				id: '3468489550001234567890000',
				paymentMethodType: 'ACH',
				paymentMethodInformation: information,
			},
		);
		expect(sent[0]?.method).toBe('PATCH');
		expect(sent[0]?.url).toBe(
			`${API}/payees/3468489550001234567890000/payment-method`,
		);
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/json-patch+json',
		);
		expect(json(sent[0]?.body)).toEqual({
			paymentMethodType: 'ACH',
			paymentMethodInformation: information,
		});
		expect(result.paymentMethodInformation).toEqual({
			...information,
			accountNumber: '****6789',
			routingCode: '****6789',
		});
	});

	it('updates a payee with the JSON Patch media type', async () => {
		respond({ body: { id: '3468489550001234567890000', status: 'BLOCKED' } });
		await createTipaltiOperation('payees.update')(context(), {
			id: '3468489550001234567890000',
			status: 'BLOCKED',
			statusReason: 'Duplicate of RefCode1234',
		});
		expect(sent[0]?.method).toBe('PATCH');
		expect(sent[0]?.url).toBe(`${API}/payees/3468489550001234567890000`);
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/json-patch+json',
		);
		expect(json(sent[0]?.body)).toEqual({
			status: 'BLOCKED',
			statusReason: 'Duplicate of RefCode1234',
		});
	});
});

describe('paged lists', () => {
	it('sends the filter, page size and cursor under the reference page names', async () => {
		respond({
			body: {
				totalCount: 35,
				pageInfo: { hasNextPage: true, nextPageCursor: 'Mg==' },
				items: [],
			},
		});
		const page = await createTipaltiOperation('payees.list')(context(), {
			filter: 'status=="ACTIVE"',
			'page-size': 10,
			'page-cursor': 'MQ==',
		});
		const url = new URL(String(sent[0]?.url));
		expect(`${url.origin}${url.pathname}`).toBe(`${API}/payees`);
		expect(url.searchParams.get('filter')).toBe('status=="ACTIVE"');
		expect(url.searchParams.get('page-size')).toBe('10');
		expect(url.searchParams.get('page-cursor')).toBe('MQ==');
		expect(page.pageInfo?.nextPageCursor).toBe('Mg==');
	});
});

describe('the token exchange (client credentials)', () => {
	function keyBuilder(plugin: ReturnType<typeof tipalti>) {
		// `unknown` because the key builder's context type is wider than these cases build.
		return plugin.keyBuilder as unknown as (
			ctx: unknown,
			source: 'endpoint' | 'webhook',
		) => Promise<string>;
	}

	const stored = (environment: string | null, tenant: string) => ({
		get_environment: () => Promise.resolve(environment),
		get_client_id: () => Promise.resolve(`app-${tenant}`),
		get_api_key: () => Promise.resolve(`client-secret-${tenant}`),
	});

	it('asks for the one scope the route needs and sends the token to the environment host', async () => {
		respond(
			{
				body: {
					access_token: 'at-sandbox-1',
					expires_in: 3600,
					token_type: 'Bearer',
				},
			},
			{ body: { totalCount: 0, pageInfo: { hasNextPage: false }, items: [] } },
		);
		const plugin = tipalti();
		const key = await keyBuilder(plugin)(
			{
				tenantId: 'harbor',
				meteredOperationId: 'payees.list',
				keys: stored('sandbox', 'harbor'),
			},
			'endpoint',
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe('https://sso.sandbox.tipalti.com/connect/token');
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		const form = new URLSearchParams(String(sent[0]?.body));
		expect(Object.fromEntries(form)).toEqual({
			client_id: 'app-harbor',
			client_secret: 'client-secret-harbor',
			grant_type: 'client_credentials',
			scope: 'tipalti.api.payee.read',
		});
		expect(JSON.parse(key)).toEqual({
			environment: 'sandbox',
			accessToken: 'at-sandbox-1',
		});
		await createTipaltiOperation('payees.list')(context(key), {});
		expect(sent[1]?.url).toBe('https://api-sb.tipalti.com/api/v1/payees');
		expect(sent[1]?.headers.get('authorization')).toBe('Bearer at-sandbox-1');
	});

	it('reuses a token per tenant and scope, and asks again for a write scope', async () => {
		respond(
			{ body: { access_token: 'at-read', expires_in: 3600 } },
			{ body: { access_token: 'at-write', expires_in: 3600 } },
		);
		const plugin = tipalti();
		const build = (id: string) =>
			keyBuilder(plugin)(
				{
					tenantId: 'reuse',
					meteredOperationId: id,
					keys: stored(null, 'reuse'),
				},
				'endpoint',
			);
		expect(JSON.parse(await build('payments.list')).accessToken).toBe(
			'at-read',
		);
		expect(JSON.parse(await build('payments.get')).accessToken).toBe('at-read');
		expect(JSON.parse(await build('paymentBatches.create')).accessToken).toBe(
			'at-write',
		);
		expect(
			sent.map((call) => new URLSearchParams(String(call.body)).get('scope')),
		).toEqual(['tipalti.api.payment.read', 'tipalti.api.payment-batch.write']);
		expect(sent[0]?.url).toBe('https://sso.tipalti.com/connect/token');
	});

	it('mints a new token after Tipalti refuses the cached one (Y63)', async () => {
		respond(
			{ body: { access_token: 'at-revoked', expires_in: 3600 } },
			// Tipalti documents no 401 body ("Client authentication failed").
			{ status: 401, body: {} },
			{ body: { access_token: 'at-fresh', expires_in: 3600 } },
		);
		const plugin = tipalti();
		const build = () =>
			keyBuilder(plugin)(
				{
					tenantId: 'refused',
					meteredOperationId: 'payees.list',
					keys: stored(null, 'refused'),
				},
				'endpoint',
			);
		const first = await build();
		await expect(
			createTipaltiOperation('payees.list')(context(first), {}),
		).rejects.toThrow('Tipalti 401');
		// Without the 401 this would still be the cached `at-revoked` for an hour.
		expect(JSON.parse(await build()).accessToken).toBe('at-fresh');
		expect(sent.map((call) => new URL(call.url).pathname)).toEqual([
			'/connect/token',
			'/api/v1/payees',
			'/connect/token',
		]);
	});

	it('keeps the token on a 403, a missing scope a new token would not fix (Y63)', async () => {
		respond(
			{ body: { access_token: 'at-kept', expires_in: 3600 } },
			{ status: 403, body: {} },
		);
		const plugin = tipalti();
		const build = () =>
			keyBuilder(plugin)(
				{
					tenantId: 'forbidden',
					meteredOperationId: 'payees.list',
					keys: stored(null, 'forbidden'),
				},
				'endpoint',
			);
		const first = await build();
		await expect(
			createTipaltiOperation('payees.list')(context(first), {}),
		).rejects.toThrow('Tipalti 403');
		expect(JSON.parse(await build()).accessToken).toBe('at-kept');
		expect(sent).toHaveLength(2);
	});

	it('names the missing scope and keeps the client secret out of the message', async () => {
		respond({ status: 400, body: { error: 'invalid_scope' } });
		const plugin = tipalti();
		const failure = await keyBuilder(plugin)(
			{
				tenantId: 'scopeless',
				meteredOperationId: 'taxCodes.update',
				keys: stored(null, 'scopeless'),
			},
			'endpoint',
		).catch((caught: unknown) => caught);
		expect(failure).toBeInstanceOf(AuthMissingError);
		expect(String((failure as Error).message)).toContain(
			'Tipalti refused the tipalti.api.tax-code.write scope (HTTP 400: invalid_scope)',
		);
		expect(String((failure as Error).message)).not.toContain('client-secret');
	});

	it('asks the account to connect again when the client is refused', async () => {
		respond({ status: 400, body: { error: 'invalid_client' } });
		const plugin = tipalti();
		const failure = await keyBuilder(plugin)(
			{
				tenantId: 'revoked',
				meteredOperationId: 'glAccounts.list',
				keys: stored(null, 'revoked'),
			},
			'endpoint',
		).catch((caught: unknown) => caught);
		expect(failure).toBeInstanceOf(AuthMissingError);
		expect(String((failure as Error).message)).toContain(
			'Tipalti refused the client credentials (HTTP 400: invalid_client)',
		);
	});

	it('redacts the secret before cutting a long reason (CodeRabbit auth.ts:122)', async () => {
		// The secret starts at character 290, across the 300-character cap.
		respond({
			status: 400,
			body: {
				error: 'invalid_client',
				error_description: `${'x'.repeat(273)} client-secret-cut was refused`,
			},
		});
		const failure = await keyBuilder(tipalti())(
			{
				tenantId: 'cut',
				meteredOperationId: 'glAccounts.list',
				keys: stored(null, 'cut'),
			},
			'endpoint',
		).catch((caught: unknown) => caught);
		const message = String((failure as Error).message);
		expect(message).toContain('[REDACTED]');
		expect(message).not.toContain('client-secret');
		expect(message).not.toContain('client-sec');
	});
});
