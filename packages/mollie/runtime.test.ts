import { createMollieOperation } from './endpoints';
import type { MollieContext } from './index';
import { lastFour, maskMollie } from './mask';

// Mollie-specific runtime (late.py): masks on every answer, the webhook signing secret stored on
// the account by webhooks.create, and the Idempotency-Key every write sends and hands back. Only
// fetch is fake; bodies are Mollie's documented examples (create-webhook, get pairing code) or
// built from the documented fields where the reference shows none.

const KEY = 'test_dHar4XY7LxsDOtmnkVtjNVWXLSlXsM';

type Sent = {
	url: string;
	method: string;
	headers: Record<string, string>;
	body: unknown;
};
let sent: Sent[] = [];

function answer(status: number, body: unknown) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		sent.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers,
			body: init?.body,
		});
		return new Response(body === undefined ? null : JSON.stringify(body), {
			status,
			headers:
				body === undefined ? {} : { 'content-type': 'application/hal+json' },
		});
	});
}

function context(stored: { value?: string } = {}) {
	const keys = {
		get_api_key: async () => KEY,
		get_webhook_signature: async () => stored.value ?? null,
		set_webhook_signature: jest.fn(async (value: string) => {
			stored.value = value;
		}),
	};
	const ctx = {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options: {},
		keys,
		db: {},
	} as unknown as MollieContext;
	return { ctx, keys, stored };
}

beforeEach(() => {
	sent = [];
});

// Mollie's create-webhook example answer (docs.mollie.com/reference/create-webhook).
const CREATED_WEBHOOK = {
	resource: 'webhook',
	id: 'hook_B2EyhTH5N4KWUnoYPcgiH',
	url: 'https://hooks.harborcoffee.co/mollie',
	profileId: 'pfl_8XcSdLtrNK',
	createdAt: '2024-12-06T10:09:56+00:00',
	name: 'Webhook #1',
	status: 'enabled',
	mode: 'live',
	webhookSecret: 'VpQ3WukU6uSCGQ8TPTD3WPDpac3GyNEj',
	eventTypes: ['payment-link.paid'],
	_links: {
		self: {
			href: 'https://api.mollie.com/v2/webhooks/hook_B2EyhTH5N4KWUnoYPcgiH',
			type: 'application/hal+json',
		},
		documentation: {
			href: 'https://docs.mollie.com/reference/create-webhook',
			type: 'text/html',
		},
	},
};

describe('webhooks.create', () => {
	it('stores the signing secret on the account and never returns it', async () => {
		const { ctx, keys, stored } = context();
		answer(201, CREATED_WEBHOOK);
		const result = (await createMollieOperation('webhooks.create')(ctx, {
			name: 'Webhook #1',
			url: 'https://hooks.harborcoffee.co/mollie',
			eventTypes: ['payment-link.paid'],
		})) as Record<string, unknown>;
		expect(JSON.stringify(result)).not.toContain(
			'VpQ3WukU6uSCGQ8TPTD3WPDpac3GyNEj',
		);
		expect(result).toMatchObject({
			id: 'hook_B2EyhTH5N4KWUnoYPcgiH',
			webhookSecretStored: true,
		});
		expect(keys.set_webhook_signature).toHaveBeenCalledTimes(1);
		expect(JSON.parse(stored.value ?? '{}')).toEqual({
			hook_B2EyhTH5N4KWUnoYPcgiH: 'VpQ3WukU6uSCGQ8TPTD3WPDpac3GyNEj',
		});
	});

	it('keeps a secret stored by hand next to the new one', async () => {
		const { ctx, stored } = context({ value: 'dashboard secret with spaces' });
		answer(201, CREATED_WEBHOOK);
		await createMollieOperation('webhooks.create')(ctx, {
			name: 'Webhook #1',
			url: 'https://hooks.harborcoffee.co/mollie',
			eventTypes: ['payment-link.paid'],
		});
		expect(JSON.parse(stored.value ?? '{}')).toEqual({
			dashboard: 'dashboard secret with spaces',
			hook_B2EyhTH5N4KWUnoYPcgiH: 'VpQ3WukU6uSCGQ8TPTD3WPDpac3GyNEj',
		});
	});

	it('still leaves the secret out when it cannot be stored', async () => {
		const { ctx, keys } = context();
		keys.set_webhook_signature.mockRejectedValueOnce(new Error('store down'));
		answer(201, CREATED_WEBHOOK);
		const result = (await createMollieOperation('webhooks.create')(ctx, {
			name: 'Webhook #1',
			url: 'https://hooks.harborcoffee.co/mollie',
			eventTypes: ['payment-link.paid'],
		})) as Record<string, unknown>;
		expect(JSON.stringify(result)).not.toContain(
			'VpQ3WukU6uSCGQ8TPTD3WPDpac3GyNEj',
		);
		expect(result.webhookSecretStored).toBe(false);
		expect(String(result.note)).toContain('Rotate the secret');
	});
});

it('webhooks.delete removes that subscription secret only', async () => {
	const { ctx, stored } = context({
		value: JSON.stringify({
			hook_B2EyhTH5N4KWUnoYPcgiH: 'one',
			hook_other: 'two',
		}),
	});
	answer(204, undefined);
	await createMollieOperation('webhooks.delete')(ctx, {
		webhookId: 'hook_B2EyhTH5N4KWUnoYPcgiH',
	});
	expect(JSON.parse(stored.value ?? '{}')).toEqual({ hook_other: 'two' });
});

describe('Idempotency-Key (Y70)', () => {
	it('sends the caller key and hands it back', async () => {
		const { ctx } = context();
		answer(201, {
			resource: 'customer',
			id: 'cst_8wmqcHMN4U',
			mode: 'test',
			name: 'John Doe',
			createdAt: '2023-04-06T13:10:19+00:00',
			_links: {},
		});
		const result = (await createMollieOperation('customers.create')(ctx, {
			name: 'John Doe',
			idempotencyKey: '5f2b9d1c-8a4e-4f7b-9c3d-2e1a0b6c7d8e',
		})) as Record<string, unknown>;
		expect(sent[0]?.headers['idempotency-key']).toBe(
			'5f2b9d1c-8a4e-4f7b-9c3d-2e1a0b6c7d8e',
		);
		expect(result.idempotencyKey).toBe('5f2b9d1c-8a4e-4f7b-9c3d-2e1a0b6c7d8e');
	});

	it('puts a made key in the error after the send, so a retry reuses it', async () => {
		const { ctx } = context();
		answer(422, {
			status: 422,
			title: 'Unprocessable Entity',
			detail: 'The amount is higher than the maximum',
			field: 'amount',
			_links: {
				documentation: {
					href: 'https://docs.mollie.com/overview/handling-errors',
					type: 'text/html',
				},
			},
		});
		const error = (await createMollieOperation('refunds.create')(ctx, {
			paymentId: 'tr_5B8cwPMGnU6qLbRvo7qEZo',
			amount: { currency: 'EUR', value: '5000.00' },
		}).catch((e: unknown) => e)) as Error;
		const made = sent[0]?.headers['idempotency-key'];
		expect(made).toMatch(/^[0-9a-f-]{36}$/);
		expect(error.message).toContain('The amount is higher than the maximum');
		expect(error.message).toContain(`Idempotency-Key ${made}`);
	});

	it('sends no key on reads', async () => {
		const { ctx } = context();
		answer(200, {
			count: 0,
			_embedded: { customers: [] },
			_links: {
				self: {
					href: 'https://api.mollie.com/v2/customers',
					type: 'application/hal+json',
				},
				previous: null,
				next: null,
				documentation: {
					href: 'https://docs.mollie.com/reference/list-customers',
					type: 'text/html',
				},
			},
		});
		await createMollieOperation('customers.list')(ctx, {});
		expect(sent[0]?.headers['idempotency-key']).toBeUndefined();
	});
});

describe('masks (mask.ts)', () => {
	it('cuts IBANs to the last 4 in a mandate answer', async () => {
		const { ctx } = context();
		answer(200, {
			resource: 'mandate',
			id: 'mdt_pWUnw6pkBN',
			mode: 'live',
			status: 'valid',
			method: 'directdebit',
			details: {
				consumerName: 'John Doe',
				consumerAccount: 'NL55INGB0000000000',
				consumerBic: 'INGBNL2A',
			},
			mandateReference: 'EXAMPLE-CORP-MD13804',
			signatureDate: '2018-05-07',
			createdAt: '2018-05-07T10:49:08+00:00',
			_links: {
				self: {
					href: 'https://api.mollie.com/v2/customers/cst_4qqhO89gsT/mandates/mdt_pWUnw6pkBN',
					type: 'application/hal+json',
				},
			},
		});
		const result = await createMollieOperation('mandates.get')(ctx, {
			customerId: 'cst_4qqhO89gsT',
			mandateId: 'mdt_pWUnw6pkBN',
		});
		expect(JSON.stringify(result)).not.toContain('NL55INGB0000000000');
		expect(
			(result as { details: { consumerAccount: string } }).details
				.consumerAccount,
		).toBe('**************0000');
	});

	it('drops pairing codes on reads (documented get-pairing-code answer)', async () => {
		const { ctx } = context();
		answer(200, {
			resource: 'terminal-pairing-code',
			id: 'termpc_R7gX5Ea9bC4DkFj3G',
			mode: 'live',
			code: '20eb5ca1f78b48ae9e2b',
			profileId: 'pfl_jA9bC4DkFj3G',
			status: 'active',
			details: {
				qrCode: {
					height: 256,
					width: 256,
					src: 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4w',
				},
			},
			expiresAt: '2026-03-10T10:00:00+00:00',
			revokedAt: null,
			createdAt: '2025-12-10T10:00:00+00:00',
			_links: {
				self: {
					href: 'https://api.mollie.com/v2/terminals/pairing-codes/termpc_R7gX5Ea9bC4DkFj3G',
					type: 'application/hal+json',
				},
			},
		});
		const result = await createMollieOperation('terminals.getPairingCode')(
			ctx,
			{
				pairingCodeId: 'termpc_R7gX5Ea9bC4DkFj3G',
			},
		);
		expect(JSON.stringify(result)).not.toContain('20eb5ca1f78b48ae9e2b');
		expect(JSON.stringify(result)).not.toContain('PD94bWwg');
		expect(result).toMatchObject({
			id: 'termpc_R7gX5Ea9bC4DkFj3G',
			status: 'active',
		});
	});

	it('keeps the pairing code on terminals.requestPairingCode, which hands one out', () => {
		const masked = maskMollie(
			{
				resource: 'terminal-pairing-code',
				id: 'termpc_1',
				code: '20eb5ca1f78b48ae9e2b',
			},
			{ operationId: 'terminals.requestPairingCode' },
		);
		expect(masked).toMatchObject({ code: '20eb5ca1f78b48ae9e2b' });
	});

	it('drops clientAccessToken except on checkoutSessions.create', () => {
		const body = {
			resource: 'session',
			id: 'cs_1',
			clientAccessToken: 'cat_live_secret_value',
		};
		expect(
			maskMollie(body, { operationId: 'checkoutSessions.get' }),
		).not.toHaveProperty('clientAccessToken');
		expect(
			maskMollie(body, { operationId: 'checkoutSessions.create' }),
		).toHaveProperty('clientAccessToken');
	});

	it('drops the single-use evidence download link and keeps the evidence item', () => {
		const masked = maskMollie({
			resource: 'dispute',
			_embedded: {
				evidence: [
					{
						resource: 'evidence',
						type: 'file',
						id: 'dspe_abc123',
						fileId: 'file_1',
						_links: {
							download: {
								href: 'https://api.mollie.com/v2/disputes/dsp_5B8cwPMGnU6qLbRvo7qEZo/evidence-downloads/abcde12345',
								type: 'application/pdf',
								expiresAt: '2026-01-15T10:40:00Z',
							},
						},
					},
				],
			},
		});
		expect(JSON.stringify(masked)).not.toContain('evidence-downloads');
		expect(masked).toMatchObject({
			_embedded: { evidence: [{ id: 'dspe_abc123', fileId: 'file_1' }] },
		});
	});

	it('drops webhookSecret anywhere and masks VAT numbers and bank accounts', () => {
		const masked = maskMollie({
			list: [
				{
					webhookSecret: 'VpQ3WukU6uSCGQ8TPTD3WPDpac3GyNEj',
					vatNumber: 'NL123456789B01',
				},
			],
			transferDestination: {
				type: 'bank-account',
				bankAccount: 'NL55INGB0000000000',
			},
		});
		expect(JSON.stringify(masked)).not.toMatch(
			/VpQ3Wuk|NL123456789B01|NL55INGB/,
		);
		expect(lastFour('NL55 INGB 0000 0000 00')).toBe('**************0000');
	});
});
