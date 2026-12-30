import { createBraintreeOperation } from './endpoints';
import type { BraintreeContext } from './index';

const publicKey = process.env.BRAINTREE_SANDBOX_PUBLIC_KEY;
const privateKey = process.env.BRAINTREE_SANDBOX_PRIVATE_KEY;
if (!publicKey || !privateKey) {
	process.stderr.write(
		'Skipping Braintree live suite. Set BRAINTREE_SANDBOX_PUBLIC_KEY and BRAINTREE_SANDBOX_PRIVATE_KEY.\n',
	);
}
const live = publicKey && privateKey ? describe : describe.skip;
live('Braintree Sandbox read-only smoke', () => {
	it('responds to a GraphQL ping', async () => {
		const ctx = {
			key: `${publicKey}:${privateKey}`,
			options: { environment: 'sandbox' },
			$getAccountId: async () => 'test-account',
		} as BraintreeContext;
		expect(
			await createBraintreeOperation('gateway.ping')(ctx, {}),
		).toBeDefined();
	});
});
