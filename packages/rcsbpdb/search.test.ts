import { createCorsair } from 'corsair/core';
import { rcsbpdb } from './index';

const { api } = createCorsair({
	plugins: [rcsbpdb({ permissions: { mode: 'open' } })],
}).rcsbpdb;
function reply(body: string | null, init?: ResponseInit) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(body, init));
}
afterEach(() => jest.restoreAllMocks());

it('says in an empty reply that the request itself may be wrong', async () => {
	reply(null, { status: 204 });
	const none = { total_count: 0, result_set: [] };
	await expect(api.structures.search({ text: 'x' })).resolves.toEqual({
		...none,
		note: expect.stringMatching(/OR is read as a word.*holdings\.getStatus/),
	});
	const { note } = await api.ligands.searchByStructure({ descriptor: 'C' });
	expect(note).not.toContain('include_computed_models');
	await expect(api.search.unreleased({ title: 'x' })).resolves.toEqual({
		...none,
		note: expect.stringContaining('unreleased'),
	});
	await expect(api.search.suggest({ text: 'x' })).resolves.toEqual({
		suggestions: {},
		note: expect.stringContaining('spelling'),
	});
});
it('says that an entry without a record may have been replaced', async () => {
	// RCSB's own answer for 1HHB, seen on 2026-12-25.
	reply('{"status":404,"message":"No data found for entryId: 1HHB"}', {
		status: 404,
	});
	await expect(api.entries.get({ entry_id: '1HHB' })).rejects.toThrow(
		'holdings.getRemoved names the entries that replaced it',
	);
});
it('looks for the same molecule unless asked for relatives', async () => {
	const sent = reply('{"total_count":0}');
	await api.ligands.searchByStructure({ descriptor: 'C[C@H](N)C(=O)O' });
	expect(String(sent.mock.calls[0]?.[1]?.body)).toContain(
		'"match_type":"graph-exact"',
	);
});
it('searches everything without words, and adds computed models when asked', async () => {
	const sent = reply('{"total_count":0}');
	await api.structures.search({ include_computed_models: true, rows: 1 });
	expect(JSON.parse(String(sent.mock.calls[0]?.[1]?.body))).toEqual({
		return_type: 'entry',
		request_options: {
			paginate: { start: 0, rows: 1 },
			results_content_type: ['experimental', 'computational'],
		},
	});
});
it('wants one part of the structure to compare a shape with', async () => {
	const sent = reply('{"total_count":0}');
	for (const parts of [{}, { assembly_id: '1', asym_id: 'A' }])
		await expect(
			api.structures.searchByShape({ entry_id: '4HHB', ...parts }),
		).rejects.toThrow('give assembly_id or asym_id');
	expect(sent).not.toHaveBeenCalled();
});
it('cleans a pasted sequence and refuses a FASTA header', async () => {
	const sent = reply('{"total_count":0}');
	await api.structures.searchBySequence({ sequence: 'vhltp eeksa\nvtalw' });
	expect(String(sent.mock.calls[0]?.[1]?.body)).toContain('VHLTPEEKSAVTALW');
	await expect(
		api.structures.searchBySequence({ sequence: '>4HHB_1\nVHLTPEEKSAVTALW' }),
	).rejects.toThrow('without a FASTA header');
});
it.each([
	[{ entry_id: '4hhb' }, '4HHB.cif'],
	[{ entry_id: '4hhb', format: 'pdb' as const }, '4HHB.pdb'],
	[{ entry_id: '4hhb', assembly: 1 }, '4HHB-assembly1.cif'],
	[{ entry_id: '4hhb', format: 'pdb' as const, assembly: 1 }, '4HHB.pdb1'],
])('downloads %j as %s', async (args, filename) => {
	const sent = reply('data');
	await expect(api.files.getStructure(args)).resolves.toMatchObject({
		filename,
		text: 'data',
	});
	expect(String(sent.mock.calls[0]?.[0])).toBe(
		`https://files.rcsb.org/download/${filename}`,
	);
});
it.each([
	[
		'Invalid request to the [ text ] service: search is not enabled on [ struct.nope ] attribute',
		'struct.nope cannot be searched',
	],
	[
		'JSON schema validation failed for query: {"secret"}',
		'follow the search API',
	],
])('turns "%s" into advice', async (message, advice) => {
	reply(JSON.stringify({ status: 400, message }), { status: 400 });
	const error = await api.structures
		.search({ text: 'secret' })
		.catch((e: Error) => e);
	expect(String(error)).toContain(advice);
	expect(String(error)).not.toContain('secret');
});
it('returns the reason when a GraphQL query has a mistake', async () => {
	const errors = [{ message: "Field 'nope' in type 'Query' is undefined" }];
	reply(JSON.stringify({ errors }));
	await expect(api.data.query({ query: '{ nope }' })).resolves.toEqual({
		errors,
	});
	reply('{}');
	await expect(api.data.query({ query: '{ nope }' })).rejects.toThrow(
		'unexpected reply',
	);
});
