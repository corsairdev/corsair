// Literal wire tests for Checkout.com (rule 1, Y13): method, URL, headers and
// body written out by hand from api-reference.checkout.com, answers and error
// bodies from the spec's examples and error schemas.
import type { ApiError } from 'corsair/http';
import { createCheckoutComOperation } from './endpoints';
import { checkoutComEndpointMeta } from './endpoints/catalog';
import type { CheckoutComLandedWrite } from './endpoints/operation-types';
import type { CheckoutComContext } from './index';
import { checkoutcom } from './index';

const LIVE_KEY = 'sk_mock000000000000000000000000';
const SANDBOX_KEY = 'sk_sbox_mock0000000000000000000';

function context(
	options: {
		key?: string;
		tenantId?: string;
		prefix?: string;
		stored?: string | null;
	} = {},
): CheckoutComContext {
	return {
		key: options.key ?? SANDBOX_KEY,
		tenantId: options.tenantId,
		options: options.prefix ? { prefix: options.prefix } : {},
		keys: { get_prefix: async () => options.stored ?? null },
		db: {},
		$getAccountId: async () => '',
	} as unknown as CheckoutComContext;
}

type Sent = { url: string; init: RequestInit };

/** Queues answers on top of jest-setup.ts's reject-by-default fetch; returns what was sent. */
function reply(
	...answers: {
		status?: number;
		body?: unknown;
		headers?: Record<string, string>;
	}[]
): Sent[] {
	const sent: Sent[] = [];
	const spy = jest.mocked(globalThis.fetch);
	for (const answer of answers) {
		spy.mockImplementationOnce(async (input, init) => {
			sent.push({ url: String(input), init: init ?? {} });
			return new Response(
				answer.body === undefined ? null : JSON.stringify(answer.body),
				{
					status: answer.status ?? 200,
					headers: { 'content-type': 'application/json', ...answer.headers },
				},
			);
		});
	}
	return sent;
}

const header = (sent: Sent | undefined, name: string) =>
	(sent?.init.headers as Record<string, string> | undefined)?.[name];

/** A write's documented answer; fails when it came back as the landed-write fallback (Y90). */
function documented<T>(result: T | CheckoutComLandedWrite): T {
	if (
		typeof result === 'object' &&
		result !== null &&
		('schemaMismatch' in result || ('success' in result && 'status' in result))
	) {
		throw new Error(
			`expected the documented answer, got ${JSON.stringify(result)}`,
		);
	}
	return result as T;
}

const PAYMENT = {
	id: 'pay_mbabizu24mvu3mela5njyhpit4',
	action_id: 'act_mbabizu24mvu3mela5njyhpit4',
	amount: 6540,
	currency: 'USD',
	approved: true,
	status: 'Authorized',
	reference: 'ORD-5023-4E89',
};

describe('wire', () => {
	it('requests a payment on the prefixed sandbox host with the key, the idempotency key and the body as sent', async () => {
		const sent = reply({ status: 201, body: PAYMENT });
		const result = await createCheckoutComOperation('payments.request')(
			context({ prefix: 'a1b2c3d4' }),
			{
				idempotency_key: 'order-5023-4e89-attempt-1',
				request: {
					source: { type: 'id', id: 'src_nwd3m4in3hkuddfpjsaevunhdy' },
					amount: 6540,
					currency: 'USD',
					reference: 'ORD-5023-4E89',
					processing_channel_id: 'pc_ovo75iz4hdyudnx6tu74mum3fq',
				},
			} as never,
		);
		expect(sent[0]?.url).toBe(
			'https://a1b2c3d4.api.sandbox.checkout.com/payments',
		);
		expect(sent[0]?.init.method).toBe('POST');
		expect(header(sent[0], 'Authorization')).toBe(`Bearer ${SANDBOX_KEY}`);
		expect(header(sent[0], 'Cko-Idempotency-Key')).toBe(
			'order-5023-4e89-attempt-1',
		);
		expect(JSON.parse(String(sent[0]?.init.body))).toEqual({
			source: { type: 'id', id: 'src_nwd3m4in3hkuddfpjsaevunhdy' },
			amount: 6540,
			currency: 'USD',
			reference: 'ORD-5023-4E89',
			processing_channel_id: 'pc_ovo75iz4hdyudnx6tu74mum3fq',
		});
		expect((documented(result) as { id?: string }).id).toBe(PAYMENT.id);
	});

	it('uses the live host for a live key and the stored prefix for a named tenant', async () => {
		const sent = reply({ body: PAYMENT }, { body: PAYMENT });
		await createCheckoutComOperation('payments.get')(
			context({
				key: LIVE_KEY,
				tenantId: 'acme',
				stored: 'zz99yy88',
				prefix: 'ignored1',
			}),
			{
				id: PAYMENT.id,
			},
		);
		await createCheckoutComOperation('payments.get')(
			context({ key: LIVE_KEY }),
			{ id: PAYMENT.id },
		);
		expect(sent.map((entry) => entry.url)).toEqual([
			`https://zz99yy88.api.checkout.com/payments/${PAYMENT.id}`,
			`https://api.checkout.com/payments/${PAYMENT.id}`,
		]);
	});

	it('refunds with the amount in minor units and never replays the write on a 503', async () => {
		const sent = reply({
			status: 503,
			body: { error_type: 'service_unavailable' },
			headers: { 'retry-after': '0' },
		});
		await expect(
			createCheckoutComOperation('payments.refund')(context(), {
				id: PAYMENT.id,
				amount: 1000,
				reference: 'RFD-1',
			} as never),
		).rejects.toMatchObject({ status: 503 });
		expect(sent).toHaveLength(1);
		expect(sent[0]?.url).toBe(
			`https://api.sandbox.checkout.com/payments/${PAYMENT.id}/refunds`,
		);
	});

	it('sends a union body (sole trader business details) as the one input that holds it', async () => {
		const sent = reply({ body: { id: 'ent_w4jelhppmfiufdnatam37wrfc4' } });
		await createCheckoutComOperation('subEntities.updateBusinessDetails')(
			context(),
			{
				id: 'ent_w4jelhppmfiufdnatam37wrfc4',
				details: {
					trading_name: 'Jia Tsang Trading',
					principal_address: {
						address_line1: '123 High Street',
						city: 'London',
						zip: 'W1T 4TJ',
						country: 'GB',
					},
				},
			} as never,
		);
		expect(sent[0]?.init.method).toBe('PUT');
		expect(JSON.parse(String(sent[0]?.init.body))).toEqual({
			trading_name: 'Jia Tsang Trading',
			principal_address: {
				address_line1: '123 High Street',
				city: 'London',
				zip: 'W1T 4TJ',
				country: 'GB',
			},
		});
	});
});

describe('answers (Y42, Y84, Y100)', () => {
	it('keeps the last 4 of identifiers, masks birth dates and drops card secrets and signing keys', async () => {
		reply({
			body: {
				id: 'src_wmlfc3zyhqzehihu7giusaaawu',
				type: 'ach',
				account_number: '000123456789',
				iban: 'GB33BUKB20201555555555',
				encrypted_card_number: 'eyJhbGciOiJSU0EtT0FFUC0yNTYi',
				account_holder: {
					first_name: 'Jia',
					date_of_birth: '1985-05-15',
					tax_id: '123-45-6789',
					identification: { type: 'passport', number: 'K12345678' },
				},
			},
		});
		const result = await createCheckoutComOperation('instruments.get')(
			context(),
			{
				id: 'src_wmlfc3zyhqzehihu7giusaaawu',
			},
		);
		const text = JSON.stringify(result);
		expect(text).toContain('"account_number":"****6789"');
		expect(text).toContain('"iban":"****5555"');
		expect(text).toContain('"tax_id":"****6789"');
		expect(text).toContain('"number":"****5678"');
		expect(text).toContain('"date_of_birth":"****-**-**"');
		expect(text).not.toContain('encrypted_card_number');
		expect(text).toContain('"first_name":"Jia"');

		reply({
			body: {
				id: 'wf_c7svxlvo2bbuva4f6s3xu4f7wm',
				name: 'Payment notifications',
				actions: [
					{
						type: 'webhook',
						url: 'https://example.com/hook',
						signature: { method: 'HMACSHA256', key: 'public-signing-key' },
					},
				],
			},
		});
		const workflow = await createCheckoutComOperation('workflows.get')(
			context(),
			{
				workflowId: 'wf_c7svxlvo2bbuva4f6s3xu4f7wm',
			},
		);
		expect(JSON.stringify(workflow)).not.toContain('public-signing-key');
		expect(JSON.stringify(workflow)).toContain('HMACSHA256');
	});

	it('answers an empty 2xx read as no data (Y105)', async () => {
		reply({ status: 204 });
		await expect(
			createCheckoutComOperation('payments.get')(context(), { id: PAYMENT.id }),
		).resolves.toEqual({ noData: true, status: 204 });
	});
});

describe('errors (Y10, Y49, Y51, Y91)', () => {
	it("keeps Checkout.com's error type and codes, scrubbing the reference it sent", async () => {
		reply({
			status: 422,
			body: {
				request_id: '0HL80RJLS76I7',
				error_type: 'request_invalid',
				error_codes: ['amount_invalid', 'reference ORD-5023-4E89 already used'],
			},
		});
		const error = (await createCheckoutComOperation('paymentLinks.create')(
			context(),
			{
				amount: 1000,
				currency: 'GBP',
				reference: 'ORD-5023-4E89',
				billing: { address: { country: 'GB' } },
				description: '',
			} as never,
		).catch((caught) => caught)) as ApiError;
		expect(error.status).toBe(422);
		expect(error.message).toBe(
			'Checkout.com 422: request_invalid: amount_invalid, reference [REDACTED] already used',
		);
		expect(JSON.stringify(error)).not.toContain(SANDBOX_KEY);
	});

	it('refuses an unknown key and a missing idempotency key on a transfer (Y36, Y47)', async () => {
		await expect(
			createCheckoutComOperation('transfers.create')(context(), {
				transfer_type: 'commission',
				source: { id: 'ent_w4jelhppmfiufdnatam37wrfc4', amount: 100 },
				destination: { id: 'ent_6akzqy4nonquqiqc5kbbdkrmqq' },
			} as never),
		).rejects.toThrow(/idempotency_key: /);
		await expect(
			createCheckoutComOperation('customers.update')(context(), {
				identifier: 'cus_y3oqhf46pyzuxjbcn2giaqnb44',
				nmae: 'Jia',
			} as never),
		).rejects.toThrow(/unknown field nmae; this operation takes /);
	});

	it('refuses a prefix that is not the Dashboard value', async () => {
		await expect(
			createCheckoutComOperation('payments.get')(
				context({ prefix: 'evil.example.com/x' }),
				{ id: PAYMENT.id },
			),
		).rejects.toThrow('The Checkout.com account prefix must be');
	});
});

describe('plugin', () => {
	it('rates money, stored credentials, destinations and payout settings destructive', () => {
		const destructive = Object.entries(checkoutComEndpointMeta)
			.filter(([, meta]) => meta.riskLevel === 'destructive')
			.map(([id]) => id);
		for (const id of [
			'payments.request',
			'payments.refund',
			'transfers.create',
			'forward.send',
			'secrets.create',
			'workflows.create',
			'subEntities.updatePayoutSchedule',
			'disputes.accept',
			'paymentLinks.create',
			'hostedPayments.create',
		]) {
			expect(destructive).toContain(id);
		}
		expect(checkoutComEndpointMeta['payments.search'].riskLevel).toBe('read');
		expect(checkoutComEndpointMeta['payments.refund']).toMatchObject({
			irreversible: true,
		});
	});

	it('uses the key option for the default tenant only (X54)', async () => {
		const keyBuilder = checkoutcom({ key: 'sk_sbox_default' }).keyBuilder as (
			ctx: unknown,
			source: string,
		) => Promise<string>;
		await expect(keyBuilder({ tenantId: 'default' }, 'endpoint')).resolves.toBe(
			'sk_sbox_default',
		);
		await expect(
			keyBuilder(
				{ tenantId: 'acme', keys: { get_api_key: async () => 'sk_sbox_acme' } },
				'endpoint',
			),
		).resolves.toBe('sk_sbox_acme');
		await expect(
			keyBuilder(
				{ tenantId: 'acme', keys: { get_api_key: async () => null } },
				'endpoint',
			),
		).rejects.toThrow();
	});
});

describe('review 7', () => {
	it('sends balances, transfers, Forward and sub-entity file routes to their own hosts', async () => {
		const sent = reply(
			{ status: 204 },
			{ status: 204 },
			{ status: 204 },
			{ status: 204 },
			{ status: 204 },
		);
		const ctx = context({ prefix: 'a1b2c3d4' });
		await createCheckoutComOperation('balances.get')(ctx, {
			id: 'ent_w4jelhppmfiufdnatam37wrfc4',
		} as never);
		await createCheckoutComOperation('transfers.get')(ctx, {
			id: 'tra_y3oqhf46pyzuxjbcn2giaqnb4a',
		} as never);
		await createCheckoutComOperation('forward.get')(ctx, {
			id: 'fwd_01HK153X00VZ1K15Z3HYC0QGPN',
		} as never);
		await createCheckoutComOperation('secrets.list')(ctx, {} as never);
		await createCheckoutComOperation('subEntities.getFile')(
			context({ key: LIVE_KEY, prefix: 'a1b2c3d4' }),
			{
				entityId: 'ent_w4jelhppmfiufdnatam37wrfc4',
				fileId: 'file_6lbss42ezvoufcb2beo76rvwly',
			} as never,
		);
		expect(sent.map((call) => call.url)).toEqual([
			'https://balances.sandbox.checkout.com/balances/ent_w4jelhppmfiufdnatam37wrfc4',
			'https://transfers.sandbox.checkout.com/transfers/tra_y3oqhf46pyzuxjbcn2giaqnb4a',
			'https://forward.sandbox.checkout.com/forward/fwd_01HK153X00VZ1K15Z3HYC0QGPN',
			'https://forward.sandbox.checkout.com/secrets',
			'https://files.checkout.com/entities/ent_w4jelhppmfiufdnatam37wrfc4/files/file_6lbss42ezvoufcb2beo76rvwly',
		]);
	});

	it('refuses raw card numbers and CVVs without echoing them (PCI)', async () => {
		const PAN = '4242424242424242';
		const attempts: [string, unknown][] = [
			[
				'payments.request',
				{
					idempotency_key: 'order-1',
					request: {
						source: {
							type: 'card',
							number: PAN,
							expiry_month: 6,
							expiry_year: 2030,
							cvv: '100',
						},
						amount: 6540,
						currency: 'USD',
					},
				},
			],
			[
				'payments.request',
				{
					idempotency_key: 'order-2',
					request: {
						source: {
							type: 'id',
							id: 'src_nwd3m4in3hkuddfpjsaevunhdy',
							cvv: '100',
						},
						amount: 6540,
						currency: 'USD',
					},
				},
			],
			[
				'payments.request',
				{
					idempotency_key: 'order-3',
					request: {
						source: { type: 'id', id: 'src_nwd3m4in3hkuddfpjsaevunhdy' },
						fallback_source: {
							type: 'card',
							number: PAN,
							expiry_month: 6,
							expiry_year: 2030,
						},
						amount: 6540,
						currency: 'USD',
					},
				},
			],
			[
				'instruments.create',
				{
					instrument: {
						type: 'card',
						number: PAN,
						expiry_month: 6,
						expiry_year: 2030,
					},
				},
			],
			['cardMetadata.get', { source: { type: 'card', number: PAN } }],
		];
		const calls = jest.mocked(globalThis.fetch).mock.calls.length;
		for (const [id, input] of attempts) {
			const error = await createCheckoutComOperation(id as never)(
				context(),
				input as never,
			).then(
				() => undefined,
				(failure: Error) => failure,
			);
			expect(error).toBeInstanceOf(Error);
			expect(error?.message).toMatch(/Invalid input for checkoutcom/);
			expect(error?.message).not.toContain(PAN);
		}
		expect(jest.mocked(globalThis.fetch).mock.calls.length).toBe(calls);
	});

	it("masks a workflow webhook action's header values", async () => {
		reply({
			body: {
				id: 'wf_c7svxlvo2bbuva4f6s3xu4f7wm',
				name: 'Payment notifications',
				actions: [
					{
						type: 'webhook',
						url: 'https://example.com/hook',
						headers: { Authorization: 'Bearer hook-secret-123' },
					},
				],
			},
		});
		const workflow = await createCheckoutComOperation('workflows.get')(
			context(),
			{ workflowId: 'wf_c7svxlvo2bbuva4f6s3xu4f7wm' },
		);
		const text = JSON.stringify(workflow);
		expect(text).not.toContain('hook-secret-123');
		expect(text).toContain('"Authorization":"****"');
	});

	it('sends If-Match as a header and returns the ETag the update needs', async () => {
		const sent = reply(
			{ body: {} },
			{
				headers: { ETag: 'Y3Y9MCZydj0w' },
				body: {
					id: 'rsv_qn4nis4k3ykpzzu7cvtuvhqqga',
					type: 'rolling',
					valid_from: '2001-01-01T13:33:00.0000000+00:00',
					rolling: { percentage: 10, holding_duration: { weeks: 2 } },
				},
			},
		);
		await createCheckoutComOperation('subEntities.updatePaymentInstrument')(
			context(),
			{
				entityId: 'ent_w4jelhppmfiufdnatam37wrfc4',
				id: 'ppi_qn4nis4k3ykpzzu7cvtuvhqqga',
				if_match: 'Y3Y9MCZydj0w',
				label: 'Main account',
			} as never,
		);
		expect(sent[0]?.init.method).toBe('PATCH');
		expect(header(sent[0], 'If-Match')).toBe('Y3Y9MCZydj0w');
		expect(JSON.parse(String(sent[0]?.init.body))).toEqual({
			label: 'Main account',
		});
		const rule = await createCheckoutComOperation('subEntities.getReserveRule')(
			context(),
			{
				entityId: 'ent_w4jelhppmfiufdnatam37wrfc4',
				id: 'rsv_qn4nis4k3ykpzzu7cvtuvhqqga',
			} as never,
		);
		expect((rule as { etag?: string }).etag).toBe('Y3Y9MCZydj0w');
	});
});
