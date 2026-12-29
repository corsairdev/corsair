import { curated } from '.';

const key = process.env.CURATED_API_KEY?.trim();

if (!key) {
	console.warn('CURATED_API_KEY is unset; skipping the live publications call');
}

(key ? describe : describe.skip)('curated live', () => {
	it('lists publications', async () => {
		const liveKey = process.env.CURATED_API_KEY?.trim();
		if (!liveKey) throw new Error('CURATED_API_KEY is unset');
		const plugin = curated({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const result = await plugin.endpoints.publications.list(
			{ key: liveKey, options: {} } as never,
			{},
		);
		expect(Array.isArray(result.publications)).toBe(true);
	});
});
