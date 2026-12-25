import { createCorsair } from 'corsair/core';
import { gbif } from './index';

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
it('refuses a name in "more" that is not a parameter', async () => {
	const sent = reply('{"results":[]}');
	await expect(
		api.occurrences.search({ more: { 'a&b': ['1'] } }),
	).rejects.toThrow('use parameter names such as lifeStage');
	expect(sent).not.toHaveBeenCalled();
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
