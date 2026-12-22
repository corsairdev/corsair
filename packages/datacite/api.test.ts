import { createCorsair } from 'corsair/core';
import { datacite } from './index';

const enabled = process.env.DATACITE_LIVE === '1';
if (!enabled)
	process.stderr.write(
		'Skipping live public DataCite reads. Set DATACITE_LIVE=1 to run them.\n',
	);
(enabled ? describe : describe.skip)(
	'DataCite live public reads through Corsair',
	() => {
		const {
			datacite: { api },
		} = createCorsair({
			plugins: [datacite({ permissions: { mode: 'readonly' } })],
		});
		it('dois.get reads public metadata', async () => {
			const result = await api.dois.get({
				doi: '10.5438/0012',
				affiliation: true,
				publisher: true,
			});
			expect(result.data.attributes.doi).toBe('10.5438/0012');
		});
		it('dois.activities reads public metadata history', async () => {
			const result = await api.dois.activities({
				doi: '10.5438/jwvf-8a66',
				size: 1,
			});
			expect(result.data[0]?.type).toBe('activities');
		});
		it('dois.search reads public metadata', async () => {
			const result = await api.dois.search({
				size: 1,
				query: 'climate',
				resourceTypeId: 'dataset',
				cursor: '1',
			});
			expect(result.data.length).toBeGreaterThan(0);
		});
		it('clients.get reads public metadata', async () => {
			const result = await api.clients.get({ clientId: 'datacite.datacite' });
			expect(result.data.id.toLowerCase()).toBe('datacite.datacite');
		});
		it('clients.search reads public metadata', async () => {
			const result = await api.clients.search({
				size: 1,
				page: 1,
				query: 'DataCite',
			});
			expect(result.data.length).toBeGreaterThan(0);
		});
		it('prefixes.clients reads public metadata', async () => {
			const result = await api.prefixes.clients({ size: 1, prefix: '10.5438' });
			expect(result.data.length).toBeGreaterThan(0);
		});
		it('providers.get reads public metadata', async () => {
			const result = await api.providers.get({ providerId: 'datacite' });
			expect(result.data.id.toLowerCase()).toBe('datacite');
		});
		it('providers.search reads public metadata', async () => {
			const result = await api.providers.search({
				size: 1,
				page: 1,
				query: 'DataCite',
			});
			expect(result.data.length).toBeGreaterThan(0);
		});
		it('prefixes.providers reads public metadata', async () => {
			const result = await api.prefixes.providers({
				size: 1,
				prefix: '10.5438',
			});
			expect(result.data.length).toBeGreaterThan(0);
		});
		it('prefixes.get reads public metadata', async () => {
			const result = await api.prefixes.get({ prefix: '10.5438' });
			expect(result.data.id.toLowerCase()).toBe('10.5438');
		});
		it('prefixes.list reads public metadata', async () => {
			const result = await api.prefixes.list({ size: 1, year: 2024 });
			expect(result.data.length).toBeGreaterThan(0);
		});
	},
);
