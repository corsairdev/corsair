// Live tests against the real API. They run only with a key:
//
//   SCRAPINGRABBIT_API_KEY=sr_live_... pnpm test api.test.ts
//
// One run costs 85 credits (account.credits is free).
import { createCorsair } from 'corsair/core';
import { scrapingrabbit } from './index';

const key = process.env.SCRAPINGRABBIT_API_KEY?.trim();
if (!key) {
	console.warn(
		'[scrapingrabbit] live API tests skipped: set SCRAPINGRABBIT_API_KEY to run them.',
	);
}
const live = key ? describe : describe.skip;

const EIFFEL_TOWER = '0x47e66e2964e34e2d:0x8ddca9ee380ef7e0';

live('ScrapingRabbit live API', () => {
	// A slow Google call can take 70 seconds, and a failed source is tried twice.
	jest.setTimeout(180_000);
	const { api } = createCorsair({
		plugins: [scrapingrabbit({ key })],
	}).scrapingrabbit;

	it('account.credits', async () => {
		const { credits } = await api.account.credits({});
		expect(credits).toBeGreaterThan(0);
	});

	it('youtube.transcript', async () => {
		const result = await api.youtube.transcript({
			url: 'https://www.youtube.com/watch?v=iG9CE55wbtY',
		});
		expect(result.videoId).toBe('iG9CE55wbtY');
		expect(result.transcript?.length).toBeGreaterThan(50);
	});

	it('tiktok.profile', async () => {
		const profile = await api.tiktok.profile({ username: 'natgeo' });
		expect(profile.username).toBe('natgeo');
		expect(profile.stats.followers).toBeGreaterThan(1_000_000);
	});

	it('instagram.profile', async () => {
		const profile = await api.instagram.profile({ username: 'nasa' });
		expect(profile.username).toBe('nasa');
		expect(profile.followers).toBeGreaterThan(1_000_000);
	});

	it('google.searchLight', async () => {
		const { organic_results } = await api.google.searchLight({
			query: 'nasa artemis program',
		});
		expect(organic_results.length).toBeGreaterThan(3);
		expect(organic_results.map((result) => result.domain)).toContain(
			'www.nasa.gov',
		);
	});

	it('google.mapsSearch', async () => {
		const { local_results } = await api.google.mapsSearch({
			query: 'museums in washington dc',
		});
		expect(local_results.length).toBeGreaterThan(3);
		expect(local_results[0]?.data_id).toMatch(/^0x[0-9a-f]+:0x[0-9a-f]+$/);
	});

	it('google.mapsPlace', async () => {
		const place = await api.google.mapsPlace({ query: 'Eiffel Tower Paris' });
		expect(place.data_id).toBe(EIFFEL_TOWER);
		expect(place.reviews).toBeGreaterThan(100_000);
	});

	it('google.mapsReviews', async () => {
		const { reviews, next_page_token } = await api.google.mapsReviews({
			data_id: EIFFEL_TOWER,
			sort: 'newest',
		});
		expect(reviews.length).toBeGreaterThan(0);
		expect(next_page_token).toEqual(expect.any(String));
	});
});
