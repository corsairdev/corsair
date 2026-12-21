import { createCorsair } from 'corsair/core';
import { eurostat } from './index';

const enabled = process.env.EUROSTAT_LIVE === '1';
if (!enabled)
	process.stderr.write(
		'Skipping live Eurostat reads. Set EUROSTAT_LIVE=1 to run them.\n',
	);
(enabled ? describe : describe.skip)(
	'Eurostat live reads through Corsair',
	() => {
		const {
			eurostat: { api },
		} = createCorsair({
			plugins: [eurostat({ permissions: { mode: 'readonly' } })],
		});
		it('data.get', async () => {
			const data = await api.data.get({
				dataset: 'DEMO_R_D3DENS',
				filters: { geo: 'EU27_2020', time: '2022' },
			});
			expect(data.dimension.geo?.category.label?.EU27_2020).toBeTruthy();
			expect(data.size).toEqual([1, 1, 1, 1]);
		});
		it('observations.list', async () => {
			const data = await api.observations.list({
				dataset: 'DEMO_R_D3DENS',
				filters: { geo: 'EU27_2020', time: '2022' },
				limit: 5,
			});
			expect(data.items[0]?.coordinates.time).toBe('2022');
			expect(data.items[0]?.value).toBeGreaterThan(0);
		});
		it('datasets.search', async () => {
			const data = await api.datasets.search({
				query: 'demo_r_d3dens',
				limit: 10,
			});
			expect(data.items.some((i) => i.code === 'demo_r_d3dens')).toBe(true);
		});
		it('datasets.get', async () => {
			const data = await api.datasets.get({ id: 'DEMO_R_D3DENS' });
			expect(data.structure).toContain('DEMO_R_D3DENS');
		});
		it('structures.get', async () => {
			const data = await api.structures.get({ id: 'DEMO_R_D3DENS' });
			expect(data.dimensions.some((d) => d.codelist === 'FREQ')).toBe(true);
		});
		it('codelists.get', async () => {
			const data = await api.codelists.get({ id: 'FREQ', query: 'Annual' });
			expect(data.items.some((c) => c.id === 'A')).toBe(true);
		});
	},
);
