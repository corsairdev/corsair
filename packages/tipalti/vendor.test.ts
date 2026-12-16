// Tipalti's own behaviour, from its docs: error bodies ("API responses", "HTTP status codes" and the
// 400/409/500 examples on each reference page), the 429 body and headers ("Rate limit"), payee
// payment method numbers (masked here, rule 15) and the review rules that need a vendor body.
import { createTipaltiOperation } from './endpoints';
import { tipaltiEndpointMeta } from './endpoints/catalog';
import type { TipaltiContext } from './index';
import { maskTipaltiBankDetails, TIPALTI_TOO_DEEP } from './mask';

const ACCESS_TOKEN = 'at-5e8c1a7d3b9f2e64c0a1';
const API = 'https://api-p.tipalti.com/api/v1';
const PAYEE_ID = '3468489550001234567890000';

type Sent = { url: string; method: string; body: unknown };
let sent: Sent[] = [];

/** Answers each call with the next [status, body, headers] in `answers`. */
// `unknown` because each case answers its own JSON body.
function respond(answers: Array<[number, unknown, Record<string, string>?]>) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
			method: String(init?.method ?? request?.method ?? 'GET'),
			body: init?.body ?? request?.body,
		});
		const answer = answers.shift();
		if (!answer) throw new Error('unmocked fetch');
		const [status, body, headers] = answer;
		return new Response(body === undefined ? null : JSON.stringify(body), {
			status,
			headers: {
				...(body === undefined ? {} : { 'content-type': 'application/json' }),
				...headers,
			},
		});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

function context(): TipaltiContext {
	return {
		key: ACCESS_TOKEN,
		keys: {},
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as TipaltiContext;
}

async function failure(call: Promise<unknown>): Promise<Error> {
	try {
		await call;
	} catch (error) {
		return error as Error;
	}
	throw new Error('expected the call to fail');
}

describe('errors (API responses, HTTP status codes)', () => {
	it("keeps the documented 400 body's code, parameter, doc link and trace id (Y10, Y51)", async () => {
		// The 400 "Response example" on every reference page, verbatim.
		respond([
			[
				400,
				{
					errors: [
						{
							code: 'GNRL-123456',
							message: 'Error message',
							docUrl: 'https://documentation.tipalti.com',
							parameter: 'invalidParameterName',
						},
					],
					traceId: 'ab12c3456d7890123efg4h56ijk789lm',
				},
			],
		]);
		const error = await failure(
			createTipaltiOperation('payees.list')(context(), {}),
		);
		expect(error.message).toBe(
			'Tipalti 400: GNRL-123456: Error message (parameter invalidParameterName); see https://documentation.tipalti.com (trace ab12c3456d7890123efg4h56ijk789lm)',
		);
	});

	it("keeps the 409 conflict reason on a closed payee's update", async () => {
		// "Update payee": the 409 "Response example".
		respond([
			[
				409,
				{
					errors: [
						{
							code: 'PYEE-100013',
							message: 'Closed account cannot be updated',
							parameter: 'isAccountClosed',
						},
					],
					traceId: 'ab12c3456d7890123efg4h56ijk789lm',
				},
			],
		]);
		const error = await failure(
			createTipaltiOperation('payees.update')(context(), {
				id: PAYEE_ID,
				isAccountClosed: false,
			}),
		);
		expect(error.message).toBe(
			'Tipalti 409: PYEE-100013: Closed account cannot be updated (parameter isAccountClosed) (trace ab12c3456d7890123efg4h56ijk789lm)',
		);
	});

	it('keeps the trace id of a 500 and a 404, which carry no message', async () => {
		respond([
			[500, { traceId: 'ab12c3456d7890123efg4h56ijk789lm' }],
			[404, { traceId: 'cd34e5678f9012345ghi6j78klm901no' }],
		]);
		const serverError = await failure(
			createTipaltiOperation('payments.get')(context(), { id: PAYEE_ID }),
		);
		expect(serverError.message).toBe(
			'Tipalti 500: Internal Server Error (trace ab12c3456d7890123efg4h56ijk789lm)',
		);
		const notFound = await failure(
			createTipaltiOperation('payments.get')(context(), { id: PAYEE_ID }),
		);
		expect(notFound.message).toBe(
			'Tipalti 404: Not Found (trace cd34e5678f9012345ghi6j78klm901no)',
		);
	});

	it("reads the 429 body's Content and fails at once past a minute's Retry-After", async () => {
		respond([
			[
				429,
				{
					Content:
						'API calls quota exceeded! The maximum number of requests allowed: 1500 per 1m',
				},
				{ 'retry-after': '120' },
			],
		]);
		const error = await failure(
			createTipaltiOperation('payments.list')(context(), {}),
		);
		expect(error.message).toBe(
			'Tipalti 429: API calls quota exceeded! The maximum number of requests allowed: 1500 per 1m',
		);
		expect(sent).toHaveLength(1);
	});
});

describe('masking (rule 15, Y44)', () => {
	// "Update payee payment method": the eCheck response example.
	const ECHECK = {
		nameOnAccount: 'John Doe',
		accountNumber: '123456789',
		bankName: 'Bank of America',
		accountType: 'SAVINGS',
		bankCode: '026009593',
		iban: 'US12345678901234567890',
		swift: 'BOFAUS3N',
		ifsc: 'BOFA0000001',
		branchCode: '1234',
		bankGiroNumber: '123-4567',
		bankAddress: '100 N Tryon St, Charlotte, NC 28202, USA',
	};
	const MASKED = {
		...ECHECK,
		accountNumber: '****6789',
		iban: '****7890',
		bankGiroNumber: '****4567',
	};
	const payee = {
		id: PAYEE_ID,
		refCode: 'RefCode1234',
		status: 'ACTIVE',
		paymentMethod: {
			paymentMethodType: 'E_CHECK',
			currency: 'USD',
			paymentMethodInformation: ECHECK,
		},
	};

	it.each([
		['payees.get', { id: PAYEE_ID }, payee],
		['payees.update', { id: PAYEE_ID, status: 'ACTIVE' }, payee],
		['payees.create', { refCode: 'RefCode1234' }, payee],
		[
			'payees.list',
			{},
			{ totalCount: 1, pageInfo: { hasNextPage: false }, items: [payee] },
		],
		[
			'payees.updatePaymentMethod',
			{
				id: PAYEE_ID,
				paymentMethodType: 'E_CHECK',
				paymentMethodInformation: ECHECK,
			},
			{
				paymentMethodType: 'E_CHECK',
				currency: 'USD',
				paymentMethodInformation: ECHECK,
			},
		],
	] as const)('%s masks the same bank numbers', async (id, args, answer) => {
		respond([[200, answer]]);
		const result = await createTipaltiOperation(id)(context(), args as never);
		const text = JSON.stringify(result);
		expect(text).toContain(JSON.stringify(MASKED).slice(1, -1));
		for (const value of [
			'"accountNumber":"123456789"',
			'US12345678901234567890',
			'"bankGiroNumber":"123-4567"',
		]) {
			expect(text).not.toContain(value);
		}
		// Bank identifiers stay: they name the bank, not the account.
		expect(text).toContain('BOFAUS3N');
	});
});

describe('personal ids (Y100)', () => {
	it("masks the payee's date of birth whole", async () => {
		respond([
			[
				200,
				{
					id: PAYEE_ID,
					refCode: 'RefCode1234',
					contactInformation: {
						firstName: 'James',
						lastName: 'Smith',
						countryOfBirthCode: 'US',
						dateOfBirth: '1970-01-01T00:00:00.000Z',
					},
				},
			],
		]);
		const result = await createTipaltiOperation('payees.get')(context(), {
			id: PAYEE_ID,
		});
		const text = JSON.stringify(result);
		expect(text).toContain('"dateOfBirth":"****"');
		expect(text).not.toContain('1970');
		expect(text).toContain('James');
	});

	it("masks the payee's VAT number on an invoice to the last 4", () => {
		const masked = maskTipaltiBankDetails({
			id: 'inv_1',
			payeeVatNumber: 'DE123456789',
		});
		expect(masked).toEqual({ id: 'inv_1', payeeVatNumber: '****6789' });
	});

	it('masks a non-string value under a masked key (CodeRabbit mask.ts:77)', () => {
		const masked = maskTipaltiBankDetails({
			accountNumber: 123456789,
			dateOfBirth: { year: 1980 },
			taxId: null,
		});
		expect(masked).toEqual({
			accountNumber: '****',
			dateOfBirth: '****',
			taxId: null,
		});
	});

	it('leaves out a value nested past the depth limit instead of passing it through', () => {
		let nested: Record<string, unknown> = { accountNumber: '123456789' };
		for (let level = 0; level < 20; level++) nested = { inner: nested };
		const text = JSON.stringify(maskTipaltiBankDetails(nested));
		expect(text).not.toContain('123456789');
		expect(text).toContain(TIPALTI_TOO_DEEP);
	});
});

describe('risk levels (rule 3, Y29, Y33, Y38)', () => {
	it('rates money movement, payee payment changes and payout settings destructive', () => {
		const levels = Object.fromEntries(
			Object.entries(tipaltiEndpointMeta).map(([id, meta]) => [
				id,
				meta.riskLevel,
			]),
		);
		for (const id of [
			'paymentBatches.create',
			'invoiceBatches.create',
			'payees.create',
			'payees.update',
			'payees.updatePaymentMethod',
			'payees.createInvitation',
			'paymentTerms.create',
			'paymentTerms.update',
			'taxCodes.update',
		]) {
			expect([id, levels[id]]).toEqual([id, 'destructive']);
		}
		expect(levels['taxCodes.create']).toBe('write');
		expect(levels['customFields.updateValueOption']).toBe('write');
		// X76: closing the account is permanent, a name or address change isn't; the description says so.
		expect('irreversible' in tipaltiEndpointMeta['payees.update']).toBe(false);
		expect(tipaltiEndpointMeta['payees.update'].description).toContain(
			"can't be undone",
		);
	});
});

describe('review 3 rules (Y43, Y47, Y49)', () => {
	it('fails closed when a test sends a call it did not queue (Y43)', async () => {
		jest.restoreAllMocks();
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
			throw new Error(`unmocked fetch: ${String(input).split('?')[0]}`);
		});
		const error = await failure(
			createTipaltiOperation('payees.get')(context(), { id: PAYEE_ID }),
		);
		expect(error.message).toContain('unmocked fetch');
	});

	it("keeps zod's reason for a wrong type (Y47)", async () => {
		respond([]);
		const error = await failure(
			createTipaltiOperation('payees.list')(context(), {
				'page-size': 'twenty',
			} as never),
		);
		expect(error.message).toContain(
			'page-size: Invalid input: expected number',
		);
		expect(error.message).not.toContain('twenty');
		expect(sent).toHaveLength(0);
	});

	it('names the fields a nested object takes when a key is unknown (Y47)', async () => {
		respond([]);
		const error = await failure(
			createTipaltiOperation('paymentBatches.create')(context(), {
				paymentInstructions: [
					{
						payeeId: PAYEE_ID,
						amountSubmitted: {
							amount: 11,
							currency: 'USD',
							memo: 'James William Smith',
						},
						refCode: 'RefCode1234',
					},
				],
			} as never),
		);
		expect(error.message).toContain(
			'paymentInstructions.0.amountSubmitted: 1 unknown field; this object takes amount, currency',
		);
		expect(error.message).not.toContain('James William Smith');
		expect(error.message).not.toContain('memo');
	});

	it('keeps the enum values Tipalti quotes back (Y49)', async () => {
		respond([
			[
				400,
				{
					errors: [
						{
							code: 'PYEE-100021',
							message:
								'Status BLOCKED requires a status reason for payee James William Smith',
							parameter: 'statusReason',
						},
					],
					traceId: 'ab12c3456d7890123efg4h56ijk789lm',
				},
			],
		]);
		const error = await failure(
			createTipaltiOperation('payees.update')(context(), {
				id: PAYEE_ID,
				status: 'BLOCKED',
				contactInformation: {
					firstName: 'James',
					middleName: 'William',
					lastName: 'Smith',
				},
			}),
		);
		expect(error.message).toContain('Status BLOCKED requires a status reason');
		expect(error.message).toContain('(parameter statusReason)');
		expect(error.message).not.toContain('James');
		expect(error.message).not.toContain('Smith');
	});
});

describe('review 4 rules (Y64, Y79)', () => {
	it('gives up once the retries would wait more than 60 s in all (Y64)', async () => {
		jest.useFakeTimers({
			doNotFake: ['nextTick', 'setImmediate', 'queueMicrotask'],
		});
		try {
			const quota = {
				Content:
					'API calls quota exceeded! The maximum number of requests allowed: 1500 per 1m',
			};
			respond([
				[429, quota, { 'retry-after': '40' }],
				[429, quota, { 'retry-after': '40' }],
			]);
			const call = failure(
				createTipaltiOperation('payments.list')(context(), {}),
			);
			await jest.advanceTimersByTimeAsync(40_000);
			expect((await call).message).toBe(`Tipalti 429: ${quota.Content}`);
			// 40 s waited once; a second 40 s wait would pass 60 s in all.
			expect(sent).toHaveLength(2);
		} finally {
			jest.useRealTimers();
		}
	});

	it('keeps every word of the reason except the company name it sent (Y79)', async () => {
		// `BLOCKED` is sent and is a word of Tipalti's sentence (an enum value, kept, Y49), and
		// `US` is sent too; only the payee's company name may go.
		respond([
			[
				400,
				{
					errors: [
						{
							code: 'PYEE-100021',
							message:
								'Status BLOCKED requires a status reason for US payee Tipalti',
							parameter: 'statusReason',
						},
					],
					traceId: 'ab12c3456d7890123efg4h56ijk789lm',
				},
			],
		]);
		const error = await failure(
			createTipaltiOperation('payees.update')(context(), {
				id: PAYEE_ID,
				status: 'BLOCKED',
				contactInformation: {
					companyName: 'Tipalti',
					beneficiaryCountryCode: 'US',
				},
			}),
		);
		expect(error.message).toBe(
			'Tipalti 400: PYEE-100021: Status BLOCKED requires a status reason for US payee [REDACTED] (parameter statusReason) (trace ab12c3456d7890123efg4h56ijk789lm)',
		);
	});
});

describe('payment method details follow the type (Y102)', () => {
	it('refuses ACH with no details, naming the ACH fields, before sending', async () => {
		respond([]);
		const error = await failure(
			createTipaltiOperation('payees.updatePaymentMethod')(context(), {
				id: PAYEE_ID,
				paymentMethodType: 'ACH',
				paymentMethodInformation: {},
			}),
		);
		for (const field of [
			'nameOnAccount',
			'accountNumber',
			'routingCode',
			'bankName',
			'accountType',
		]) {
			expect(error.message).toContain(`paymentMethodInformation.${field}`);
		}
		expect(error.message).toContain('paymentMethodType ACH needs');
		expect(sent).toHaveLength(0);
	});

	it("refuses ACH carrying PayPal's email", async () => {
		respond([]);
		const error = await failure(
			createTipaltiOperation('payees.updatePaymentMethod')(context(), {
				id: PAYEE_ID,
				paymentMethodType: 'ACH',
				paymentMethodInformation: { email: 'james.smith@example.com' },
			}),
		);
		expect(error.message).toContain('paymentMethodType ACH needs');
		expect(error.message).not.toContain('james.smith@example.com');
		expect(sent).toHaveLength(0);
	});

	it('sends PayPal with its email', async () => {
		respond([[200, { id: PAYEE_ID }]]);
		await createTipaltiOperation('payees.updatePaymentMethod')(context(), {
			id: PAYEE_ID,
			paymentMethodType: 'PAYPAL',
			paymentMethodInformation: { email: 'james.smith@example.com' },
		});
		expect(sent).toHaveLength(1);
	});
});

describe('values masked on read never go back (review 6)', () => {
	it('refuses a masked account number in a payment method change', async () => {
		respond([]);
		const error = await failure(
			createTipaltiOperation('payees.updatePaymentMethod')(context(), {
				id: PAYEE_ID,
				paymentMethodType: 'ACH',
				paymentMethodInformation: {
					nameOnAccount: 'James William Smith',
					accountNumber: '****6789',
					routingCode: '123456789',
					bankName: 'Bank of America',
					accountType: 'SAVINGS',
				},
			}),
		);
		expect(error.message).toContain(
			'paymentMethodInformation.accountNumber holds a value Corsair masked on read',
		);
		expect(sent).toHaveLength(0);
	});

	it('refuses a masked date of birth in a payee update', async () => {
		respond([]);
		const error = await failure(
			createTipaltiOperation('payees.update')(context(), {
				id: PAYEE_ID,
				contactInformation: { dateOfBirth: '****' },
			}),
		);
		expect(error.message).toContain(
			'contactInformation.dateOfBirth holds a value Corsair masked on read',
		);
		expect(sent).toHaveLength(0);
	});
});
