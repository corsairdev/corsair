import { headout } from '.';

const ready = Boolean(process.env.HEADOUT_API_KEY?.trim());

if (!ready) {
	console.warn('HEADOUT_API_KEY is unset; skipping the live call');
}

(ready ? describe : describe.skip)('headout live', () => {
	it('calls the documented city list', async () => {
		const liveKey = process.env.HEADOUT_API_KEY?.trim();
		if (!liveKey) throw new Error('HEADOUT_API_KEY is unset');
		const plugin = headout({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const ctx = { key: liveKey, options: {} } as never;
		const result = await plugin.endpoints.cities.list(ctx, {});
		expect(Array.isArray(result.cities)).toBe(true);
	});
});
