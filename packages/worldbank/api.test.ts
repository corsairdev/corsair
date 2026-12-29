import { createCorsair } from 'corsair/core';
import { worldbank } from './index';

const enabled = process.env.WORLDBANK_LIVE === '1';
if (!enabled)
	process.stderr.write(
		'Skipping live World Bank reads. Set WORLDBANK_LIVE=1 to run them.\n',
	);
(enabled ? describe : describe.skip)(
	'World Bank live reads through Corsair',
	() => {
		const {
			worldbank: { api },
		} = createCorsair({
			plugins: [worldbank({ permissions: { mode: 'readonly' } })],
		});
		it('observations.list', async () => {
			const data = await api.observations.list({
				countries: ['USA'],
				indicators: ['SP.POP.TOTL'],
				date: '2020',
			});
			expect(data.items[0]?.countryiso3code).toBe('USA');
			expect(data.items[0]?.date).toBe('2020');
		});
		it('countries.list', async () => {
			const data = await api.countries.list({});
			expect(data.items.length).toBeGreaterThan(0);
		});
		it('countries.get', async () => {
			const data = await api.countries.get({ code: 'USA' });
			expect(data.items[0]?.iso2Code).toBe('US');
		});
		it('regions.list', async () => {
			const data = await api.regions.list({});
			expect(data.items.length).toBeGreaterThan(0);
		});
		it('incomeLevels.list', async () => {
			const data = await api.incomeLevels.list({});
			expect(data.items.length).toBeGreaterThan(0);
		});
		it('lendingTypes.list', async () => {
			const data = await api.lendingTypes.list({});
			expect(data.items.length).toBeGreaterThan(0);
		});
		it('topics.list', async () => {
			const data = await api.topics.list({});
			expect(data.items.length).toBeGreaterThan(0);
		});
		it('indicators.list', async () => {
			const data = await api.indicators.list({ per_page: 2 });
			expect(data.items).toHaveLength(2);
		});
		it('indicators.get', async () => {
			const data = await api.indicators.get({ indicator: 'SP.POP.TOTL' });
			expect(data.items[0]?.id).toBe('SP.POP.TOTL');
		});
		it('sources.list', async () => {
			const data = await api.sources.list({});
			expect(data.items.length).toBeGreaterThan(0);
		});
		it('sources.get', async () => {
			const data = await api.sources.get({ source: 2 });
			expect(data.items[0]?.code).toBe('WDI');
		});
		it('sources.concepts', async () => {
			const data = await api.sources.concepts({ source: 2 });
			expect(data.source[0]?.id).toBe('2');
			expect(data.source[0]?.concept.length).toBeGreaterThan(0);
		});
		it('metadata.types', async () => {
			const data = await api.metadata.types({ source: 2 });
			expect(data.source[0]?.id).toBe('2');
			expect(data.source[0]?.concept.length).toBeGreaterThan(0);
		});
		it('metadata.get', async () => {
			const data = await api.metadata.get({
				source: 2,
				concept: 'series',
				variables: ['SP.POP.TOTL'],
			});
			expect(data.source[0]?.id).toBe('2');
			expect(data.source[0]?.concept.length).toBeGreaterThan(0);
		});
		it('metadata.search', async () => {
			const data = await api.metadata.search({
				source: 2,
				query: 'solid fuel',
			});
			expect(data.source[0]?.id).toBe('2');
			expect(data.source[0]?.concept.length).toBeGreaterThan(0);
		});
	},
);
