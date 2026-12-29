import { softr } from '.';

const ready = Boolean(process.env.SOFTR_API_KEY?.trim());

if (!ready) {
	console.warn('SOFTR_API_KEY is unset; skipping the live call');
}

(ready ? describe : describe.skip)('softr live', () => {
	it('lists databases', async () => {
		const liveKey = process.env.SOFTR_API_KEY?.trim();
		if (!liveKey) throw new Error('SOFTR_API_KEY is unset');
		const plugin = softr({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const result = await plugin.endpoints.databases.list({
			key: liveKey,
			options: {},
		} as never);
		expect(Array.isArray(result.databases)).toBe(true);
	});
});
