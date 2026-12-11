// Live Mollie reads in test mode. Needs MOLLIE_API_KEY (a `test_...` key from Developers > API
// keys in the Mollie dashboard). Skips with a warning without it. Reads only.
import { createMollieOperation } from './endpoints';
import type { MollieContext } from './index';

const key = process.env.MOLLIE_API_KEY;

if (!key) {
	process.stderr.write(
		'Skipping live Mollie integration test. Set MOLLIE_API_KEY (a test_ key).\n',
	);
}

function context(): MollieContext {
	return {
		key,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as MollieContext;
}

const live = key ? it : it.skip;
/** The client allows 60 seconds per HTTP attempt and retries a 429. */
const READ_TIMEOUT_MS = 150_000;

live(
	'lists payment methods',
	async () => {
		const methods = await createMollieOperation('methods.list')(context(), {});
		expect(Array.isArray(methods._embedded?.methods)).toBe(true);
	},
	READ_TIMEOUT_MS,
);

live(
	'pages payments with the id Mollie returns in _links.next',
	async () => {
		const first = await createMollieOperation('payments.list')(context(), {
			limit: 1,
		});
		expect(Array.isArray(first._embedded?.payments)).toBe(true);
		const next = first._links?.next?.href;
		if (next) {
			const from = new URL(next).searchParams.get('from') ?? undefined;
			const second = await createMollieOperation('payments.list')(context(), {
				limit: 1,
				from,
			});
			expect(second._embedded?.payments?.[0]?.id).not.toBe(
				first._embedded?.payments?.[0]?.id,
			);
		}
	},
	READ_TIMEOUT_MS,
);

live(
	'lists customers',
	async () => {
		const customers = await createMollieOperation('customers.list')(context(), {
			limit: 2,
		});
		expect(Array.isArray(customers._embedded?.customers)).toBe(true);
	},
	READ_TIMEOUT_MS,
);
