import type { QuickNodeContext } from './index';
import { createQuickNodeOperation } from './index';

const apiKey = process.env.QUICKNODE_API_KEY;

if (!apiKey) {
	process.stderr.write(
		'Skipping QuickNode live test. Set QUICKNODE_API_KEY.\n',
	);
}

(apiKey ? describe : describe.skip)('QuickNode live API', () => {
	it('counts active Streams and Webhooks and lists Key-Value Store values', async () => {
		const ctx = {
			key: apiKey,
			options: {},
			$getAccountId: async () => 'test-account',
		} as unknown as QuickNodeContext;
		const streams = await createQuickNodeOperation('streams.getEnabledCount')(
			ctx,
			{},
		);
		expect(typeof streams.total).toBe('number');
		const webhooks = await createQuickNodeOperation('webhooks.getEnabledCount')(
			ctx,
			{},
		);
		expect(webhooks).toBeDefined();
		const values = await createQuickNodeOperation('kv.values.list')(ctx, {
			limit: 5,
		});
		expect(Array.isArray(values.data)).toBe(true);
	});
});
