import { succeeded } from './charge';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return { ...actual, logEventFromContext: jest.fn() };
});

type ChargeContext = Parameters<typeof succeeded.handler>[0];
type ChargeRequest = Parameters<typeof succeeded.handler>[1];

const upsertByEntityId = jest.fn();

// Core withholds the key for a Hub-verified delivery (core/webhooks/bind.ts),
// so the handler runs with ctx.key undefined.
function createContext(): ChargeContext {
	return {
		options: { authType: 'managed' },
		key: undefined,
		db: { charges: { upsertByEntityId } },
	} as unknown as ChargeContext;
}

function createRequest(hubVerified: boolean): ChargeRequest {
	const event = {
		id: 'evt_1',
		object: 'event',
		type: 'charge.succeeded',
		created: 1_700_000_000,
		account: 'acct_connected',
		data: { object: { id: 'ch_1', object: 'charge', created: 1_700_000_000 } },
	};
	return {
		hubVerified,
		payload: event,
		headers: { 'stripe-signature': 't=1700000000,v1=forwarded' },
		rawBody: JSON.stringify(event),
	} as unknown as ChargeRequest;
}

beforeEach(() => {
	upsertByEntityId.mockReset();
});

describe('stripe charge.succeeded webhook', () => {
	it('processes a Hub-verified delivery that comes without a signing secret', async () => {
		const result = await succeeded.handler(
			createContext(),
			createRequest(true),
		);

		expect(result).toMatchObject({ success: true, corsairEntityId: 'ch_1' });
		expect(upsertByEntityId).toHaveBeenCalledWith(
			'ch_1',
			expect.objectContaining({ id: 'ch_1' }),
		);
	});

	it('refuses a delivery without a secret that did not come through Hub', async () => {
		const result = await succeeded.handler(
			createContext(),
			createRequest(false),
		);

		expect(result).toMatchObject({
			success: false,
			statusCode: 401,
			error: 'Missing webhook secret',
		});
		expect(upsertByEntityId).not.toHaveBeenCalled();
	});
});
