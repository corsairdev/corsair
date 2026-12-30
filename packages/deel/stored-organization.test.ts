// BATCH-Y Y96: a tenant's stored organization decides whether a signed Deel event is its own. When it
// can't be read (a database or decryption failure), the delivery is answered 503 so Deel sends it again
// (Deel retries any non-2xx, 1 minute then doubling, about a day in all); it is never taken as "no
// organization stored", which would accept any organization's event. A tenant that has stored nothing
// yet (core: no account row, or an account without its key) still takes it.
import { createHmac } from 'node:crypto';
import type { DeelContext } from './index';
import { deelWebhooksNested } from './webhooks';

const KEY = 'whsec_harbor_7c1e93';
const ORGANIZATION = '2b9e6c1a-4d3f-4a8b-9c7e-1f0a2b3c4d5e';
const BODY = JSON.stringify({
	data: {
		meta: {
			event_type: 'contract.created',
			event_type_id: '1d3c5b7a-0f2e-4d6c-8b9a-7e5f3d1c0b2a',
			organization_id: ORGANIZATION,
			organization_name: 'Acme Inc.',
			tracking_id: 'a3264b27f13f4ec2a35d22d1a158db34',
		},
		resource: {
			id: '3kx9m2p',
			title: 'Product Designer',
			type: 'pay_as_you_go_time_based',
			status: 'waiting_for_client_sign',
			created_at: '2025-02-05T15:39:37.912Z',
		},
	},
	timestamp: '2025-02-05T15:39:38.070Z',
});

function deliver(read: () => Promise<string | null>) {
	const ctx = {
		key: KEY,
		options: {},
		keys: { get_organization_id: read },
		// `unknown` because a test context fills only the fields the handler reads.
	} as unknown as DeelContext;
	const request = {
		headers: {
			'content-type': 'application/json',
			'x-deel-signature': createHmac('sha256', KEY)
				.update(`POST${BODY}`)
				.digest('hex'),
		},
		rawBody: BODY,
		payload: JSON.parse(BODY),
	};
	return deelWebhooksNested.events.event.handler(
		ctx,
		// `unknown` because a test request fills only the fields the handler reads.
		request as unknown as Parameters<
			typeof deelWebhooksNested.events.event.handler
		>[1],
	);
}

describe("a tenant's stored organization (Y96)", () => {
	it('answers 503 when the stored organization cannot be read, so Deel retries', async () => {
		const result = await deliver(async () => {
			throw new Error('Connection terminated unexpectedly');
		});
		expect(result).toEqual({
			success: false,
			statusCode: 503,
			error:
				"The tenant's stored Deel organization could not be read; the event was not taken, so Deel can send it again",
		});
	});

	it.each([
		'No DEK found for account (tenant: "default", integration: "deel"). Initialize the account first.',
		'Account not found for tenant "default" and integration "deel". Make sure to create the account first.',
	])(
		'takes the event when core says nothing is stored: %s',
		async (message) => {
			const result = await deliver(async () => {
				throw new Error(message);
			});
			expect(result).toMatchObject({ success: true });
		},
	);

	it("takes its own organization's event and refuses another organization's", async () => {
		expect(await deliver(async () => ORGANIZATION)).toMatchObject({
			success: true,
		});
		expect(
			await deliver(async () => '9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f'),
		).toMatchObject({ success: false, statusCode: 403 });
	});
});
