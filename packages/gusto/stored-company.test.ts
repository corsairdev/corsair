// BATCH-Y Y96: a tenant's stored company decides whether a signed Gusto event is its own. When the stored
// company can't be read (a database or decryption failure), the delivery is answered 503 so Gusto sends
// it again; it is never taken as "no company stored", which would accept any company's event. A tenant
// that has stored nothing yet (core: no account row, or an account without its key) still takes it.
import { createHmac } from 'node:crypto';
import type { GustoContext } from './index';
import { gustoWebhooksNested } from './webhooks';

const TOKEN = 'asefasedfe23e234easd';
const COMPANY = '5df911a0-e8e9-412d-8aaf-a46ad193dd96';
const BODY = JSON.stringify({
	uuid: 'e5540567-a6ee-4ce8-bf3e-a12c563db54c',
	event_type: 'payroll.updated',
	resource_type: 'Company',
	resource_uuid: COMPANY,
	entity_type: 'Payroll',
	entity_uuid: 'c02f2c32-34f7-4128-9145-7d49f0c3f355',
	timestamp: 1671058841,
});

function deliver(read: () => Promise<string | null>) {
	const ctx = {
		key: TOKEN,
		options: {},
		keys: { get_company_uuid: read },
		// `unknown` because a test context fills only the fields the handler reads.
	} as unknown as GustoContext;
	const request = {
		headers: {
			'content-type': 'application/json',
			'x-gusto-signature': createHmac('sha256', TOKEN)
				.update(BODY)
				.digest('hex'),
		},
		rawBody: BODY,
		payload: JSON.parse(BODY),
	};
	return gustoWebhooksNested.payrolls.event.handler(
		ctx,
		// `unknown` because a test request fills only the fields the handler reads.
		request as unknown as Parameters<
			typeof gustoWebhooksNested.payrolls.event.handler
		>[1],
	);
}

describe("a tenant's stored company (Y96)", () => {
	it('answers 503 when the stored company cannot be read, so Gusto retries', async () => {
		const result = await deliver(async () => {
			throw new Error('Connection terminated unexpectedly');
		});
		expect(result).toMatchObject({ success: false, statusCode: 503 });
	});

	it.each([
		'No DEK found for account (tenant: "default", integration: "gusto"). Initialize the account first.',
		'Account not found for tenant "default" and integration "gusto". Make sure to create the account first.',
	])(
		'takes the event when core says nothing is stored: %s',
		async (message) => {
			const result = await deliver(async () => {
				throw new Error(message);
			});
			expect(result).toMatchObject({ success: true });
		},
	);

	it("takes its own company's event and refuses another company's", async () => {
		expect(await deliver(async () => COMPANY)).toMatchObject({ success: true });
		expect(
			await deliver(async () => '7b1d0df1-6403-4a06-8768-c1dd7d24d27a'),
		).toMatchObject({ success: false, statusCode: 403 });
	});
});
