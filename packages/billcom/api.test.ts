// Live BILL reads in the sandbox. Needs BILLCOM_CLIENT_ID and BILLCOM_CLIENT_SECRET (a
// developer app made in a BILL sandbox organization: profile icon > Connected apps >
// Create app; OAuth client credentials must be on for the organization).
// BILLCOM_ENVIRONMENT=production points it at production instead. Skips with a warning
// without them.
import { createBillcomOperation } from './endpoints';
import type { BillcomContext } from './index';
import { billcom } from './index';

const clientId = process.env.BILLCOM_CLIENT_ID;
const clientSecret = process.env.BILLCOM_CLIENT_SECRET;
const environment =
	process.env.BILLCOM_ENVIRONMENT === 'production' ? 'production' : 'sandbox';

if (!clientId || !clientSecret) {
	process.stderr.write(
		'Skipping live BILL integration test. Set BILLCOM_CLIENT_ID and BILLCOM_CLIENT_SECRET.\n',
	);
}

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

async function context(operation: string): Promise<BillcomContext> {
	const plugin = billcom({ clientId, key: clientSecret, environment });
	const key = await (plugin.keyBuilder as unknown as KeyBuilder)(
		{ keys: {}, meteredOperationId: operation },
		'endpoint',
	);
	return {
		key,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as BillcomContext;
}

const live = clientId && clientSecret ? it : it.skip;
/**
 * Each read gets its own test and time: the client allows 60 seconds per HTTP
 * attempt and retries a 429 up to three times.
 */
const READ_TIMEOUT_MS = 150_000;

live(
	'lists one page of vendors',
	async () => {
		const vendors = await createBillcomOperation('vendors.list')(
			await context('vendors.list'),
			{ max: 2 },
		);
		expect(Array.isArray(vendors.results)).toBe(true);
	},
	READ_TIMEOUT_MS,
);

live(
	'lists one page of bills',
	async () => {
		const bills = await createBillcomOperation('bills.list')(
			await context('bills.list'),
			{ max: 2 },
		);
		expect(Array.isArray(bills.results)).toBe(true);
	},
	READ_TIMEOUT_MS,
);

live(
	'lists one page of customers',
	async () => {
		const customers = await createBillcomOperation('customers.list')(
			await context('customers.list'),
			{ max: 2 },
		);
		expect(Array.isArray(customers.results)).toBe(true);
	},
	READ_TIMEOUT_MS,
);
