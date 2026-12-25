import { createCorsair } from 'corsair/core';
import { clinicaltrials, clinicaltrialsEndpointInputSchemas } from './index';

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
it('keeps the format, and takes a full address on the same host', async () => {
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			moved(
				'https://clinicaltrials.gov/api/v2/studies/NCT00585533?format=json',
			),
		)
		.mockResolvedValueOnce(new Response('NCT Number\nNCT00585533'));
	await api.studies.exportCsv({ nct_id: 'NCT00204724' });
	expect(String(sent.mock.calls[1]?.[0])).toBe(
		'https://clinicaltrials.gov/api/v2/studies/NCT00585533?format=csv',
	);
});
it.each([
	'https://example.com/api/v2/studies/NCT00585533',
	'/login',
	'/api/v2/studies/NCT00585533/../../version',
])('does not follow a redirect to %s', async (location) => {
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(moved(location));
	await expect(api.studies.get({ nct_id: 'NCT00204724' })).rejects.toThrow(
		'answered 301',
	);
	expect(sent).toHaveBeenCalledTimes(1);
});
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
it('closes the first reply before it follows', async () => {
	const cancel = jest.fn();
	const first = new Response(new ReadableStream({ cancel }), {
		status: 301,
		headers: { location: '/api/v2/studies/NCT00585533' },
	});
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(first)
		.mockImplementationOnce(async () => {
			expect(cancel).toHaveBeenCalledTimes(1);
			return Response.json(study);
		});
	await expect(api.studies.get({ nct_id: 'NCT00204724' })).resolves.toEqual(
		study,
	);
});
it('searches near a point when an adapter has read the inputs before', async () => {
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ studies: [study] }));
	const near = { latitude: 42.36, longitude: -71.06, miles: 10 };
	const input = clinicaltrialsEndpointInputSchemas['studies.search'];
	await api.studies.search(input.parse({ near }));
	expect(
		new URL(String(sent.mock.calls[0]?.[0])).searchParams.get('filter.geo'),
	).toBe('distance(42.36,-71.06,10mi)');
});
it('writes very small numbers in full', async () => {
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ studies: [] }));
	await api.studies.search({
		near: { latitude: 0.0000001, longitude: -77.5, miles: 1000 },
	});
	expect(
		new URL(String(sent.mock.calls[0]?.[0])).searchParams.get('filter.geo'),
	).toBe('distance(0.0000001,-77.5,1000mi)');
});
it('checks statistics by their type', async () => {
	const count = { field: 'enrollmentInfo.count', piece: 'EnrollmentCount' };
	const reply = (extra: object) =>
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json([{ ...count, ...extra }]));
	const read = () => api.stats.fieldValues({ fields: ['EnrollmentCount'] });
	reply({ type: 'NUMBER', min: 0.5 });
	await expect(read()).resolves.toHaveLength(1);
	reply({ type: 'INTEGER', min: 'invalid' });
	await expect(read()).rejects.toThrow('unexpected reply');
});
it('says in an empty reply what to check, and only there', async () => {
	const read = (body: object) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json(body));
		return api.studies.search({ condition: 'diabetes or asthma' });
	};
	const { note } = await read({ totalCount: 0, studies: [] });
	expect(note).toMatch(/in capitals.*NCT number.*agg_filters/);
	expect(note).not.toContain('asthma');
	expect((await read({ studies: [] })).note).toBe(note);
	expect(await read({ studies: [study] })).not.toHaveProperty('note');
	// The registry's own answer after a last page that was full, seen on 2026-12-25.
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ studies: [] }));
	await expect(
		api.studies.search({ condition: 'diabetes', page_token: 'last' }),
	).resolves.toEqual({ studies: [] });
});
