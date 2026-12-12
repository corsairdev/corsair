import { instacart } from '.';

const ready = Boolean(process.env.INSTACART_API_KEY?.trim());

if (!ready) {
	console.warn('INSTACART_API_KEY is unset; skipping the live call');
}

(ready ? describe : describe.skip)('instacart live', () => {
	it('lists nearby retailers', async () => {
		const liveKey = process.env.INSTACART_API_KEY?.trim();
		if (!liveKey) throw new Error('INSTACART_API_KEY is unset');
		const plugin = instacart({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const result = await plugin.endpoints.retailers.list(
			{ key: liveKey, options: {} } as never,
			{ postal_code: '94105', country_code: 'US' },
		);
		expect(Array.isArray(result.retailers)).toBe(true);
	});
});
