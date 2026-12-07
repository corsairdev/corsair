import { serperEndpointsNested as serper } from './endpoints';

const key = process.env.SERPER_API_KEY;
if (!key) console.warn('SERPER_API_KEY is unset. Live calls are skipped.');

(key ? describe : describe.skip)('serper live', () => {
	// Endpoints read only `ctx.key`, so the live calls pass just the key.
	const ctx = { key } as never;

	it('searches the web', async () => {
		const result = await serper.web.search(ctx, { q: 'corsair mcp gateway' });
		expect(result.results.length).toBeGreaterThan(0);
		expect(result.results.some((hit) => hit.link?.startsWith('http'))).toBe(
			true,
		);
		expect(result.credits).toBeGreaterThan(0);
	});

	it('keeps prices on shopping rows', async () => {
		const result = await serper.shopping.search(ctx, {
			q: 'mechanical keyboard',
		});
		expect(result.results.some((hit) => hit.price)).toBe(true);
	});

	it('keeps addresses and ratings on places rows', async () => {
		const result = await serper.places.search(ctx, { q: 'coffee new york' });
		expect(result.results.some((hit) => hit.address && hit.rating)).toBe(true);
	});

	it('keeps the image URL on image rows', async () => {
		const result = await serper.images.search(ctx, { q: 'golden gate bridge' });
		expect(result.results[0]?.imageUrl).toMatch(/^http/);
	});
});
