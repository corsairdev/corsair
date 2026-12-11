// Live Checkout.com sandbox reads. Needs CHECKOUT_COM_SECRET_KEY (a sandbox
// `sk_sbox_` key) and CHECKOUT_COM_PREFIX; skips with a warning without them.
// Reads only: no payment is made.
import { createCheckoutComOperation } from './endpoints';
import type { CheckoutComContext } from './index';

const key = process.env.CHECKOUT_COM_SECRET_KEY;
const prefix = process.env.CHECKOUT_COM_PREFIX;

if (!key || !key.startsWith('sk_sbox_')) {
	process.stderr.write(
		'Skipping live Checkout.com integration test. Set CHECKOUT_COM_SECRET_KEY (sandbox sk_sbox_ key) and CHECKOUT_COM_PREFIX.\n',
	);
}

function context(): CheckoutComContext {
	return {
		key: key as string,
		options: prefix ? { prefix } : {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as CheckoutComContext;
}

(key?.startsWith('sk_sbox_') ? it : it.skip)(
	'reads the workflow event types and the disputes list',
	async () => {
		await createCheckoutComOperation('workflows.listEventTypes')(context(), {});
		await createCheckoutComOperation('disputes.list')(context(), { limit: 5 });
	},
	60_000,
);
