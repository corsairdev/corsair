import { createCorsair } from 'corsair/core';
import { clinicaltrials } from './index';

const { api } = createCorsair({
	plugins: [clinicaltrials({ permissions: { mode: 'open' } })],
}).clinicaltrials;
const moved = (location: string) =>
	new Response(null, { status: 301, headers: { location } });
const study = {
	protocolSection: { identificationModule: { nctId: 'NCT00585533' } },
};
afterEach(() => jest.restoreAllMocks());

// The API's own answer for an old number of a merged study, seen on 2026-12-25.
it('follows an old study number to the study it became', async () => {
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(moved('/api/v2/studies/NCT00585533'))
		.mockResolvedValueOnce(Response.json(study));
	await expect(
		api.studies.get({ nct_id: 'nct00204724', fields: ['NCTId'] }),
	).resolves.toEqual(study);
	expect(sent.mock.calls.map(([url]) => String(url))).toEqual([
		'https://clinicaltrials.gov/api/v2/studies/NCT00204724?fields=NCTId',
		'https://clinicaltrials.gov/api/v2/studies/NCT00585533?fields=NCTId',
	]);
});
it.each(['https://example.com/api/v2/studies/NCT00585533', '/login'])(
	'does not follow a redirect to %s',
	async (location) => {
		const sent = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(moved(location));
		await expect(api.studies.get({ nct_id: 'NCT00204724' })).rejects.toThrow(
			'answered 301',
		);
		expect(sent).toHaveBeenCalledTimes(1);
	},
);
it.each([
	[
		"Error parsing query in Conditions or disease: missing ')' at '<EOF>'",
		'Close every bracket',
	],
	["Parameter 'fields' contains invalid field name: 'Nope'", 'model.fields'],
	['Incorrect pageToken format', 'nextPageToken'],
	['Unknown aggregation-filter name: nope', 'agg_filters'],
])('turns "%s" into advice', async (line, advice) => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(line, { status: 400 }));
	await expect(api.studies.search({ condition: 'x' })).rejects.toThrow(advice);
});
