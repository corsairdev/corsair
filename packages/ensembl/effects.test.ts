import { createCorsair } from 'corsair/core';
import { ensembl } from './index';

const { genes, variants, regions, sequences, ontologies } = createCorsair({
	plugins: [ensembl()],
}).ensembl.api;

function reply(body: string, status = 200) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(body, { status }));
}
const url = () => new URL(String(jest.mocked(fetch).mock.lastCall?.[0]));
afterEach(() => jest.restoreAllMocks());

type Term = { accession: string };
const wire: {
	'ontologies.getTerm': { reply: { parents: Term[]; children: Term[] } };
	'ontologies.listAncestors': { reply: Term[] };
	'ontologies.listDescendants': { reply: Term[] };
} = require('./wire.json');

it('lists broader terms as ancestors and narrower ones as descendants', async () => {
	const { parents, children } = wire['ontologies.getTerm'].reply;
	const codes = (terms: Term[]) => terms.map((term) => term.accession);
	const above = codes(wire['ontologies.listAncestors'].reply);
	const below = codes(wire['ontologies.listDescendants'].reply);
	expect(above).toEqual(expect.arrayContaining(codes(parents)));
	expect(above).toContain('GO:0005575');
	expect(below.some((code) => codes(children).includes(code))).toBe(true);
	reply('[]');
	await ontologies.listAncestors({ id: 'GO:0005667' });
	expect(url().pathname).toBe('/ontology/descendants/GO%3A0005667');
});

it('waits as long as Ensembl asks, also when it sends a fraction', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(
			async () =>
				new Response('{}', { status: 429, headers: { 'retry-after': '90.5' } }),
		);
	await expect(
		ontologies.listAncestors({ id: 'GO:0005667' }),
	).rejects.toMatchObject({ status: 429, retryAfter: 90_500 });
});

it('asks the older genome on its own server', async () => {
	reply('{"id":"ENSG00000157764"}');
	await genes.lookup({ id: 'ENSG00000157764', assembly: 'GRCh37' });
	expect(url().host).toBe('grch37.rest.ensembl.org');
	expect(url().search).toBe('');
	await genes.lookup({ id: 'ENSG00000157764', assembly: 'GRCh38' });
	expect(url().host).toBe('rest.ensembl.org');
});

it('sends switches as 1 or 0, and AlphaMissense under its own name', async () => {
	reply('[]');
	await variants.predictById({
		species: 'human',
		ids: ['rs7412'],
		alpha_missense: true,
		variant_class: true,
		pick: false,
	});
	expect(url().search).toBe('?variant_class=1&AlphaMissense=1');
	reply('{"id":"ENSG00000157764"}');
	await genes.lookup({ id: 'ENSG00000157764', expand: false });
	expect(url().search).toBe('?expand=0');
});

it('repeats a list in the address', async () => {
	reply('[]');
	await regions.listFeatures({
		species: 'human',
		region: '7:1-100',
		features: ['gene', 'exon'],
	});
	expect(url().searchParams.getAll('feature')).toEqual(['gene', 'exon']);
});

it('takes one sequence or several', async () => {
	reply('[{"id":"ENSP1","seq":"MA"},{"id":"ENSP2","seq":"MC"}]');
	await expect(
		sequences.get({ id: 'ENSG00000157764', multiple_sequences: true }),
	).resolves.toHaveLength(2);
});

it('explains a refusal without repeating what was asked', async () => {
	reply('{"error":"No valid lookup found for symbol SECRET1"}', 400);
	const error = genes.findBySymbol({ species: 'human', symbol: 'SECRET1' });
	await expect(error).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('Check the spelling'),
	});
	await expect(error).rejects.not.toThrow('SECRET1');
});
