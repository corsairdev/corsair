import { createCorsair } from 'corsair/core';
import { usgsearthquakes } from './index';

const enabled = process.env.USGSEARTHQUAKES_LIVE === '1';
if (!enabled)
	process.stderr.write(
		'Skipping live USGS Earthquakes reads. Set USGSEARTHQUAKES_LIVE=1 to run them.\n',
	);
(enabled ? describe : describe.skip)(
	'USGS Earthquakes live reads through Corsair',
	() => {
		const {
			usgsearthquakes: { api },
		} = createCorsair({
			plugins: [usgsearthquakes({ permissions: { mode: 'readonly' } })],
		});
		it('events.search', async () => {
			const data = await api.events.search({
				starttime: '2014-01-01',
				endtime: '2014-01-02',
				limit: 1,
				offset: 1,
			});
			expect(data.features).toHaveLength(1);
			expect(data.features[0]?.properties.time).toBeGreaterThanOrEqual(
				Date.parse('2014-01-01'),
			);
		});
		it('events.count', async () => {
			const data = await api.events.count({
				starttime: '2014-01-01',
				endtime: '2014-01-02',
			});
			expect(data.count).toBeGreaterThan(0);
		});
		it('events.get', async () => {
			const data = await api.events.get({ eventid: 'ci11408890' });
			expect(data.id).toBe('ci11408890');
			expect(data.properties.products.origin?.length).toBeGreaterThan(0);
		});
		it('feeds.summary', async () => {
			const data = await api.feeds.summary({ period: 'day', threshold: '4.5' });
			expect(data.metadata.status).toBe(200);
		});
		it('catalogs.list', async () => {
			const data = await api.catalogs.list({});
			expect(data.catalogs).toContain('us');
		});
		it('contributors.list', async () => {
			const data = await api.contributors.list({});
			expect(data.contributors).toContain('us');
		});
		it('service.version', async () => {
			const data = await api.service.version({});
			expect(data.version).toMatch(/^\d+\./);
		});
	},
);
