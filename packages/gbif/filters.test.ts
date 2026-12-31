import { createCorsair } from 'corsair/core';
import { gbif, gbifEndpointInputSchemas } from './index';

const { api } = createCorsair({
	plugins: [gbif({ permissions: { mode: 'open' } })],
}).gbif;
function reply(body: string, status = 200) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(body, { status }));
}
afterEach(() => jest.restoreAllMocks());

it('sends every filter under the name GBIF gives it', async () => {
	const sent = reply('{"results":[]}');
	await api.occurrences.search({
		text: 'zoo',
		country: ['dk', 'SE'],
		near: { latitude: 55.7, longitude: 12.6, km: 10 },
		date: '2024-05-01,2024-05-31',
		has_geospatial_issue: false,
		media: ['StillImage'],
		more: { lifeStage: ['Juvenile', 'Adult'] },
		limit: 5,
	});
	const url = new URL(String(sent.mock.calls[0]?.[0]));
	expect(url.pathname).toBe('/v1/occurrence/search');
	expect([...url.searchParams]).toEqual([
		['lifeStage', 'Juvenile'],
		['lifeStage', 'Adult'],
		['q', 'zoo'],
		['checklistKey', '7ddf754f-d193-4cc9-b351-99906754a03b'],
		['country', 'DK'],
		['country', 'SE'],
		['geoDistance', '55.7,12.6,10km'],
		['eventDate', '2024-05-01,2024-05-31'],
		['mediaType', 'StillImage'],
		['hasGeospatialIssue', 'false'],
		['occurrenceStatus', 'PRESENT'],
		['limit', '5'],
	]);
});
it.each(['country', 'COUNTRY', 'checklistKey', 'Limit'])(
	'refuses %s in "more", as it has its own input',
	async (name) => {
		const sent = reply('{"results":[]}');
		await expect(
			api.occurrences.search({ country: ['DK'], more: { [name]: ['US'] } }),
		).rejects.toThrow('has an input of its own');
		expect(sent).not.toHaveBeenCalled();
	},
);
it.each(['lifeStag', 'lifestage', 'matchCase', 'a&b'])(
	'refuses %s in "more", which GBIF would ignore or read differently',
	async (name) => {
		const sent = reply('{"results":[]}');
		await expect(
			api.occurrences.search({ more: { [name]: ['Juvenile'] } }),
		).rejects.toThrow('not a filter of the GBIF occurrence search');
		expect(sent).not.toHaveBeenCalled();
	},
);
it.each([
	[undefined, 'PRESENT'],
	['ABSENT', 'ABSENT'],
	['ANY', null],
] as const)('asks for %s records as %s', async (status, sentStatus) => {
	const sent = reply('{"count":1,"results":[],"facets":[]}');
	await api.occurrences.search({ status });
	await api.occurrences.countBy({ by: 'year', status });
	for (const [url] of sent.mock.calls)
		expect(new URL(String(url)).searchParams.get('occurrenceStatus')).toBe(
			sentStatus,
		);
	expect(sent).toHaveBeenCalledTimes(2);
});
it('says in an empty reply what to check, and only there', async () => {
	reply('{"count":0,"results":[],"facets":[]}');
	const taxon_key = ['3DXV5'];
	for (const found of [
		await api.occurrences.search({ taxon_key }),
		await api.occurrences.countBy({ by: 'year', taxon_key }),
	])
		expect(found.note).toMatch(/acceptedUsage\.key.*status ABSENT or ANY/);
	const datasets = await api.datasets.search({ text: 'brids' });
	expect(datasets.note).toContain('misspelled word');
	// A page past the end is empty too, but there are records.
	reply('{"count":3,"results":[]}');
	expect(await api.datasets.search({ offset: 9 })).not.toHaveProperty('note');
});
it.each([
	['Cannot parse XX into a known Country', 'two letters such as DK'],
	['Cannot parse simple WKT: POLYGON((0 secret', 'counter-clockwise'],
	['Max offset of 100001 exceeded: 100001 + 20', 'Narrow it'],
	['Invalid UUID string: secret', 'UUIDs'],
])('turns "%s" into advice', async (line, advice) => {
	reply(line, 400);
	const error = await api.occurrences
		.search({ text: 'secret' })
		.catch((e: Error) => e);
	expect(String(error)).toContain(advice);
	expect(String(error)).not.toContain('secret');
});
it('refuses an area or key that cannot be right', async () => {
	const sent = reply('{}');
	await expect(
		api.occurrences.search({ near: { latitude: 91, longitude: 0, km: 1 } }),
	).rejects.toThrow('near.latitude');
	await expect(api.datasets.get({ dataset_key: '../x' })).rejects.toThrow(
		'use a key such as',
	);
	expect(sent).not.toHaveBeenCalled();
});
it('searches the same when an adapter has read the inputs before', async () => {
	const sent = reply('{"count":1,"results":[]}');
	const near = { latitude: 55.7, longitude: 12.6, km: 10 };
	const input = gbifEndpointInputSchemas['occurrences.search'];
	await api.occurrences.search(input.parse({ near, status: 'ANY' }));
	const { searchParams } = new URL(String(sent.mock.calls[0]?.[0]));
	expect(searchParams.get('geoDistance')).toBe('55.7,12.6,10km');
	expect(searchParams.has('occurrenceStatus')).toBe(false);
});
it('types and checks the rows of a count of species', async () => {
	const read = (row: object) => {
		reply(JSON.stringify({ taxonID: 'JKL', species: 82, breakdown: [row] }));
		return api.taxa.countSpecies({ taxon_key: 'JKL' });
	};
	const { breakdown } = await read({
		taxonID: '75F9',
		scientificName: 'Puma',
		species: 1,
	});
	expect(breakdown?.[0]?.scientificName).toBe('Puma');
	expect(breakdown?.[0]?.species).toBe(1);
	await expect(read({ taxonID: '75F9', species: 'one' })).rejects.toThrow(
		'unexpected reply',
	);
});
