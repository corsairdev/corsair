import { leadfeeder } from '.';

const ready = Boolean(process.env.LEADFEEDER_API_KEY?.trim());

if (!ready) {
	console.warn('LEADFEEDER_API_KEY is unset; skipping the live call');
}

(ready ? describe : describe.skip)('leadfeeder live', () => {
	it('calls the documented account list', async () => {
		const liveKey = process.env.LEADFEEDER_API_KEY?.trim();
		if (!liveKey) throw new Error('LEADFEEDER_API_KEY is unset');
		const plugin = leadfeeder({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const ctx = { key: liveKey, options: {} } as never;
		const result = await plugin.endpoints.accounts.list(ctx, {});
		expect(Array.isArray(result.accounts)).toBe(true);
	});
});
