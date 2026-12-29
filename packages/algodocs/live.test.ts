import { algodocs } from '.';

const ready = Boolean(process.env.ALGODDOCS_API_KEY?.trim());

if (!ready) {
	console.warn('ALGODDOCS_API_KEY is unset; skipping the live call');
}

(ready ? describe : describe.skip)('algodocs live', () => {
	it('calls the documented account read', async () => {
		const liveKey = process.env.ALGODDOCS_API_KEY?.trim();
		if (!liveKey) throw new Error('ALGODDOCS_API_KEY is unset');
		const plugin = algodocs({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const ctx = { key: liveKey, options: {} } as never;
		const result = await plugin.endpoints.account.get(ctx, {});
		expect(
			result.full_name === undefined || typeof result.full_name === 'string',
		).toBe(true);
	});
});
