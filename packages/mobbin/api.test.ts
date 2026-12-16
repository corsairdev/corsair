import { mobbinEndpointsNested as mobbin } from './endpoints';

// Live calls against api.mobbin.com. The API needs a Team or Enterprise
// workspace key, so the suite skips without MOBBIN_API_KEY.
const key = process.env.MOBBIN_API_KEY;
if (!key) console.warn('MOBBIN_API_KEY is unset. Live calls are skipped.');

(key ? describe : describe.skip)('mobbin live', () => {
	// Endpoints read only `ctx.key`, so the live calls pass just the key.
	const ctx = { key } as never;

	it('finds iOS screens in standard mode', async () => {
		const result = await mobbin.screens.search(ctx, {
			query: 'login screen with biometric authentication',
			platform: 'ios',
			mode: 'standard',
			limit: 5,
		});
		expect(result.screens.length).toBeGreaterThan(0);
		expect(result.screens.length).toBeLessThanOrEqual(5);
		for (const screen of result.screens) {
			expect(screen.platform).toBe('ios');
			expect(screen.mobbin_url).toMatch(/^https:\/\/mobbin\.com\//);
		}
	});

	it('leaves out excluded screens', async () => {
		const first = await mobbin.screens.search(ctx, {
			query: 'checkout page with promo code field',
			platform: 'web',
			mode: 'standard',
			limit: 3,
		});
		const seen = first.screens.map((s) => s.id);
		const next = await mobbin.screens.search(ctx, {
			query: 'checkout page with promo code field',
			platform: 'web',
			mode: 'standard',
			limit: 3,
			exclude_screen_ids: seen,
		});
		for (const screen of next.screens) expect(seen).not.toContain(screen.id);
	});

	it('returns 401 for a bad key', async () => {
		await expect(
			mobbin.screens.search({ key: 'not-a-real-key' } as never, {
				query: 'login screen',
				platform: 'ios',
				mode: 'standard',
			}),
		).rejects.toMatchObject({ status: 401 });
	});
});
