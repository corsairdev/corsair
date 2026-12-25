import { createCorsair } from 'corsair/core';
import { uniprot } from './index';

const { api } = createCorsair({
	plugins: [uniprot({ permissions: { mode: 'open' } })],
}).uniprot;
const moved = (location: string) =>
	new Response('{"entryType":"Inactive"}', {
		status: 303,
		headers: { location },
	});
afterEach(() => jest.restoreAllMocks());

it('returns the total and the cursor of the next page', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{ results: [] },
			{
				headers: {
					'x-total-results': '3',
					link: '<https://rest.uniprot.org/keywords/search?query=a&cursor=abc&size=1>; rel="next"',
				},
			},
		),
	);
	await expect(api.keywords.search({ query: 'a' })).resolves.toEqual({
		results: [],
		total: 3,
		next_cursor: 'abc',
	});
});
// UniProt's own answer for P09000, which was merged into P05067, seen on 2026-12-25.
it('reads the entry that a merged one became, with the same fields', async () => {
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(moved('/uniprotkb/P05067?from=P09000'))
		.mockResolvedValueOnce(Response.json({ primaryAccession: 'P05067' }));
	await expect(
		api.proteins.get({ accession: 'p09000', fields: ['length'] }),
	).resolves.toEqual({ primaryAccession: 'P05067' });
	expect(sent.mock.calls.map(([url]) => String(url))).toEqual([
		'https://rest.uniprot.org/uniprotkb/P09000?fields=length',
		'https://rest.uniprot.org/uniprotkb/P05067?fields=length',
	]);
});
it('downloads the file of the entry that a merged one became', async () => {
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(moved('/uniprotkb/P05067.fasta?from=P09000'))
		.mockResolvedValueOnce(new Response('>sp|P05067|A4_HUMAN'));
	await expect(
		api.proteins.getFile({ accession: 'P09000' }),
	).resolves.toMatchObject({
		text: '>sp|P05067|A4_HUMAN',
	});
	expect(String(sent.mock.calls[1]?.[0])).toBe(
		'https://rest.uniprot.org/uniprotkb/P05067.fasta?format=fasta',
	);
});
it('takes the accession of an isoform', async () => {
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ results: [] }));
	await api.proteins.getMany({ accessions: ['P05067-2'] });
	await api.proteins.get({ accession: 'p05067-2' }).catch(() => {});
	expect(sent.mock.calls.map(([url]) => new URL(String(url)).pathname)).toEqual(
		['/uniprotkb/accessions', '/uniprotkb/P05067-2'],
	);
});
it.each([
	'https://example.com/uniprotkb/P05067',
	'/uniprotkb/P05067.exe',
	'/taxonomy/9606',
	'/uniprotkb/../idmapping',
])('does not follow a redirect to %s', async (location) => {
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => moved(location));
	await expect(api.proteins.get({ accession: 'P09000' })).rejects.toThrow(
		'answered 303',
	);
	expect(sent).toHaveBeenCalledTimes(1);
});
it('reads the full records of a mapping when asked', async () => {
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ results: [] }));
	await api.idMapping.results({
		job_id: 'abc',
		details: 'uniprotkb',
		fields: ['accession', 'length'],
	});
	expect(String(sent.mock.calls[0]?.[0])).toBe(
		'https://rest.uniprot.org/idmapping/uniprotkb/results/abc?fields=accession%2Clength',
	);
});
it('refuses an ID that would become two', async () => {
	const sent = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.idMapping.run({ from: 'Gene_Name', to: 'UniProtKB', ids: ['A,B'] }),
	).rejects.toThrow('one ID per item');
	expect(sent).not.toHaveBeenCalled();
});
it.each([
	["'foo' is not a valid search field", 'fields.listSearch'],
	['query parameter has an invalid syntax', 'Close every bracket'],
	["Invalid fields parameter value 'nope'", 'fields.listReturn'],
	["The parameter 'from' has an invalid value 'x'.", 'idMapping.listDatabases'],
])('turns "%s" into advice', async (message, advice) => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ messages: [message] }, { status: 400 }));
	await expect(api.proteins.search({ query: 'x' })).rejects.toThrow(advice);
});
