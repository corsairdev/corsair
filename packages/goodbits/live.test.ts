import { goodbits } from '.';

const key = process.env.GOODBITS_API_KEY?.trim();

if (!key) {
	console.warn('GOODBITS_API_KEY is unset; skipping the live newsletter call');
}

(key ? describe : describe.skip)('goodbits live', () => {
	it('reads the newsletter', async () => {
		const liveKey = process.env.GOODBITS_API_KEY?.trim();
		if (!liveKey) throw new Error('GOODBITS_API_KEY is unset');
		const plugin = goodbits({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const result = await plugin.endpoints.newsletter.get(
			{ key: liveKey, options: {} } as never,
			{},
		);
		expect(result.name === undefined || typeof result.name === 'string').toBe(
			true,
		);
	});
});
