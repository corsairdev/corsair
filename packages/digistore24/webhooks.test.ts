import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { digistore24 } from './index';
import { webhookContract } from './webhooks';

// Digistore24 signs "name=value" plus the password for each field that isn't
// empty, sorted by name, with SHA-512 in upper case. This value was made with
// `shasum -a 512` over that string written out by hand, not with our code.
const secret = 'xxxxx';
const order = {
	event: 'on_payment',
	order_id: '34DEFS45DE2',
	transaction_id: '3999938',
	buyer_id: '333222',
	email: 'claus@domain-xyz.com',
	product_id: '3323323',
	address_state: '',
	api_mode: 'live',
};
const SHA_SIGN =
	'62C3D1577232E0303300E223756AB5DDE233031A8E552CB2B836B6CA8934E5C7A744D61486EF0EA8615F004C55DAA7C3564F7CA960B127A5DBC8922DD2D55067';
const request = (form: Record<string, string>) => ({
	headers: { 'content-type': 'application/x-www-form-urlencoded' },
	rawBody: new URLSearchParams(form).toString(),
	url: 'https://example.org/ipn',
	query: {},
});
const signed = { ...order, sha_sign: SHA_SIGN };

it('accepts a signed notification and refuses a changed one', async () => {
	expect(await webhookContract.verify(request(signed), secret)).toBe(true);
	expect(await webhookContract.verify(request(signed), 'other')).toBe(false);
	expect(await webhookContract.verify(request(signed), '')).toBe(false);
	expect(await webhookContract.verify(request(order), secret)).toBe(false);
	expect(
		await webhookContract.verify(
			request({ ...signed, order_id: 'ANOTHER' }),
			secret,
		),
	).toBe(false);
	expect(webhookContract.eventName(request(signed))).toBe('order.paid');
	expect(webhookContract.eventName(request({ event: 'custom form' }))).toBe(
		'customForm.submitted',
	);
	expect(
		webhookContract.eventName(request({ event: 'unheard_of' })),
	).toBeNull();
});

it('answers the connection test with OK', () => {
	const test = {
		event: 'connection_test',
		sha_sign:
			'F54F19637AE341B67D28073E6BF171E28E179EBA1630A78CF1EFFE6A3BA940E247F8FDF77394B57D5C4FA6C933E53D5014CAEEE76C4658EC8A3E6B0A99023303',
	};
	expect(webhookContract.handshake?.(request(test), secret)).toMatchObject({
		status: 200,
		body: 'OK',
	});
	expect(webhookContract.handshake?.(request(test), 'other')).toMatchObject({
		status: 401,
	});
	expect(webhookContract.handshake?.(request(signed), secret)).toBeNull();
});

it('gives hooks IDs and no buyer details', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			digistore24({
				webhookSecret: secret,
				webhookHooks: { order: { paid: { after } } },
			}),
		],
	});
	// processWebhook reads text as JSON, so a server passes the parsed form.
	const { response } = await processWebhook(
		app,
		request(signed).headers,
		signed,
	);
	expect(response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		data: {
			event: 'on_payment',
			orderId: '34DEFS45DE2',
			transactionId: '3999938',
			buyerId: '333222',
			productId: '3323323',
		},
	});
	expect(JSON.stringify(after.mock.calls)).not.toContain(
		'claus@domain-xyz.com',
	);
	await processWebhook(app, request(order).headers, { ...signed, email: 'x' });
	expect(after).toHaveBeenCalledTimes(1);
});

describe('setting itself up', () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	const done = () =>
		Response.json({ result: 'success', data: { modified: 'Y' } });
	const sent = (call: number) => {
		const [url, init] = mock.mock.calls[call]!;
		return {
			url: new URL(String(url)),
			method: init?.method,
			body: init?.body,
		};
	};
	beforeEach(() => {
		mock.mockReset().mockImplementation(async () => done());
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const target = 'https://example.org/ipn';
	const ctx = { key: 'fixture' };

	it('creates one connection per address and replaces its own old one', async () => {
		const first = await webhookContract.subscribe!(ctx, {
			target,
			secret: 'short-secret',
			resource: '',
		});
		expect(first.secret).toBeUndefined();
		expect(JSON.parse(String(sent(0).body))).toMatchObject({
			ipn_url: target,
			domain_id: first.vendorId,
			product_ids: 'all',
			sha_passphrase: 'short-secret',
			// Off by default at the vendor, so it has to be asked for.
			transactions: expect.stringContaining('payment_denial'),
		});
		const again = await webhookContract.subscribe!(ctx, {
			target,
			secret: 'short-secret',
			resource: '',
			current: first,
		});
		expect(again).toEqual(first);
		expect(mock).toHaveBeenCalledTimes(2);

		const moved = await webhookContract.subscribe!(ctx, {
			target: target + '/new',
			secret: 's'.repeat(80),
			resource: '',
			current: first,
		});
		expect(moved.vendorId).not.toBe(first.vendorId);
		expect(moved.secret!.length).toBeLessThanOrEqual(63);
		expect(sent(3)).toMatchObject({ method: 'DELETE' });
		expect(sent(3).url.searchParams.get('domain_id')).toBe(first.vendorId);
	});

	it('sets up without the denied payments when the API refuses that value', async () => {
		mock.mockResolvedValueOnce(
			Response.json({ result: 'error', code: 3, message: 'transactions' }),
		);
		await webhookContract.subscribe!(ctx, {
			target,
			secret: 'short-secret',
			resource: '',
		});
		expect(mock).toHaveBeenCalledTimes(2);
		const retried = JSON.parse(String(sent(1).body)).transactions;
		expect(retried).toContain('payment_missed');
		expect(retried).not.toContain('payment_denial');
	});

	it('removes only its own connection and names a missing right', async () => {
		await webhookContract.unsubscribe!(ctx, {
			vendorId: 'my-platform',
			resource: '',
		});
		expect(mock).not.toHaveBeenCalled();
		mock.mockResolvedValueOnce(Response.json({ result: 'error', code: 4 }));
		await webhookContract.unsubscribe!(ctx, {
			vendorId: 'corsair-1',
			resource: '',
		});
		mock.mockResolvedValueOnce(Response.json({ result: 'error', code: 5 }));
		await expect(
			webhookContract.subscribe!(ctx, { target, secret: 's', resource: '' }),
		).rejects.toMatchObject({ code: 'missing_scope' });
	});
});
