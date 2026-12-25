import { createCorsair } from 'corsair/core';
import { eia } from './index';

const { datasets, electricity, naturalGas, series } = createCorsair({
	plugins: [eia({ key: 'fixture-key', permissions: { mode: 'open' } })],
}).eia.api;
const rows = (total: string | number, ...data: object[]) => ({
	response: { total, data },
	apiVersion: '2.1.14',
});
function answer(body: object) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(body));
}
const query = () =>
	new URL(String(jest.mocked(fetch).mock.lastCall?.[0])).searchParams;
afterEach(() => jest.restoreAllMocks());

it('passes on the warning that EIA puts beside the rows', async () => {
	// The form of API version 2.1.14.
	const warnings = [
		{
			warning: 'incomplete return',
			description: 'The API can only return 5000 rows in JSON format.',
		},
	];
	answer({ ...rows('9632', { period: '2024' }), warnings });
	await expect(series.get({ series_id: 'PET.RWTC.D' })).resolves.toMatchObject({
		warnings,
	});
	answer({ response: { ...rows('9632').response, warnings } });
	await expect(series.get({ series_id: 'PET.RWTC.D' })).resolves.toMatchObject({
		warnings,
	});
});

describe('datasets.browse', () => {
	it('reads columns without details, which EIA sends as an empty list', async () => {
		const response = {
			id: 'steo',
			facets: [],
			data: { value: [] },
			startPeriod: '1990-01',
			endPeriod: '2026-12',
		};
		answer({ response });
		await expect(datasets.browse({ route: 'steo' })).resolves.toMatchObject(
			response,
		);
	});
	it('still refuses a column of another shape', async () => {
		answer({ response: { id: 'steo', data: { value: ['x'] } } });
		await expect(datasets.browse({ route: 'steo' })).rejects.toThrow(
			'unexpected reply',
		);
	});
});

describe('periods', () => {
	it.each([
		['annual', '2024-01'],
		['quarterly', '2024-01'],
		['monthly', '2024'],
		['monthly', '2024-01-01'],
		['daily', '2024-01'],
		['weekly', '2024'],
		['hourly', '2024-01-01'],
		['local-hourly', '2024-01-01T00'],
	])(
		'refuses for %s data the form of %s, which leaves rows out',
		async (frequency, start) => {
			const sent = answer(rows(0));
			await expect(
				datasets.getData({ route: 'x', columns: ['value'], frequency, start }),
			).rejects.toThrow(`when the frequency is ${frequency}`);
			await expect(
				datasets.getData({
					route: 'x',
					columns: ['value'],
					frequency,
					end: start,
				}),
			).rejects.toThrow('end: write it as');
			expect(sent).not.toHaveBeenCalled();
		},
	);
	it.each(['2024-01-01T99', '2024-01-01T00+99:99', '2024-01-01T00-05:60'])(
		'refuses the hour or time zone in %s, which does not exist',
		async (start) => {
			const sent = answer(rows(0));
			await expect(
				datasets.getData({
					route: 'x',
					columns: ['value'],
					frequency: 'local-hourly',
					start,
				}),
			).rejects.toThrow('start: use 2024');
			expect(sent).not.toHaveBeenCalled();
		},
	);
	it('knows the frequency of the named lists', async () => {
		const sent = answer(rows(0));
		await expect(
			electricity.listRetailSales({ start: '2024-01-01' }),
		).rejects.toThrow('2024-01 when');
		await expect(
			electricity.listRetailSales({ frequency: 'annual', start: '2024-Q3' }),
		).rejects.toThrow('2024 when');
		await expect(
			electricity.listGenerationByFuel({ start: '2024-01-01' }),
		).rejects.toThrow('2024-01-15T00 when');
		expect(sent).not.toHaveBeenCalled();
		await electricity.listRetailSales({
			frequency: 'quarterly',
			start: '2024-Q1',
			end: '2024-Q1',
		});
		expect(sent).toHaveBeenCalledTimes(1);
	});
	it('refuses an end before the start, or in another form', async () => {
		const sent = answer(rows(0));
		await expect(
			electricity.listRetailSales({ start: '2024-05', end: '2024-04' }),
		).rejects.toThrow('start or later');
		await expect(
			datasets.getData({
				route: 'x',
				columns: ['value'],
				frequency: 'other',
				start: '2024-05',
				end: '2024',
			}),
		).rejects.toThrow('the same form');
		await expect(
			datasets.getData({ route: 'steo', columns: ['value'], start: '2024' }),
		).rejects.toThrow('frequency: name it');
		expect(sent).not.toHaveBeenCalled();
	});
});

describe('codes', () => {
	it('puts states, sectors and fuels in capitals', async () => {
		answer(rows(0));
		await electricity.listRetailSales({ states: ['co'], sectors: ['res'] });
		expect(query().get('facets[stateid][]')).toBe('CO');
		expect(query().get('facets[sectorid][]')).toBe('RES');
		await electricity.listGenerationByFuel({ fuels: ['sun', 'BAT'] });
		expect(query().getAll('facets[fueltype][]')).toEqual(['SUN', 'BAT']);
	});
	it('refuses the name of a state or a sector', async () => {
		const sent = answer(rows(0));
		await expect(
			electricity.listRetailSales({ states: ['Colorado'] }),
		).rejects.toThrow('use a code such as CO');
		await expect(
			electricity.listRetailSales({ sectors: ['residential'] }),
		).rejects.toThrow('use RES');
		expect(sent).not.toHaveBeenCalled();
	});
	it('asks for the gas price that EIA still updates', async () => {
		answer(rows(0));
		await naturalGas.listPrices({});
		expect(query().getAll('facets[series][]')).toEqual(['RNGWHHD']);
	});
});

it('says why there are no rows, and when there are more', async () => {
	answer(rows('0'));
	await expect(electricity.listRetailSales({})).resolves.toMatchObject({
		note: expect.stringContaining('Capitals count'),
	});
	answer(rows('5'));
	await expect(
		electricity.listRetailSales({ offset: 5 }),
	).resolves.toMatchObject({
		note: expect.stringContaining('past the last row'),
	});
	const row = { period: '2024' };
	answer(rows('5', row, row));
	await expect(
		electricity.listRetailSales({ offset: 1, limit: 2 }),
	).resolves.toMatchObject({
		note: expect.stringContaining('Rows 2 to 3 of 5'),
	});
	answer(rows(2, row, row));
	await expect(electricity.listRetailSales({})).resolves.not.toHaveProperty(
		'note',
	);
});
