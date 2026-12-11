import { hystruct } from '.';

const ready = Boolean(process.env.HYSTRUCT_API_KEY?.trim());

if (!ready) {
	console.warn('HYSTRUCT_API_KEY is unset; skipping the live call');
}

(ready ? describe : describe.skip)('hystruct live', () => {
	it('calls the documented read', async () => {
		const liveKey = process.env.HYSTRUCT_API_KEY?.trim();
		if (!liveKey) throw new Error('HYSTRUCT_API_KEY is unset');
		const plugin = hystruct({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const ctx = { key: liveKey, options: {} } as never;
		const result = await plugin.endpoints.webhooks.list(ctx, {});
		expect(Array.isArray(result.webhooks)).toBe(true);
	});
});
