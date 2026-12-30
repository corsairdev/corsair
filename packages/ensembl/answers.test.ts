import { createCorsair } from 'corsair/core';
import { ensembl } from './index';

const {
	genes,
	variants,
	regions,
	sequences,
	coordinates,
	phenotypes,
	ontologies,
	linkage,
} = createCorsair({ plugins: [ensembl()] }).ensembl.api;

/** Answers the calls one after the other. The last reply stays. Replies are unknown, because each operation has a shape of its own. */
function replies(...values: unknown[]) {
	let next = 0;
	return jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		const value = values[Math.min(next++, values.length - 1)];
		return new Response(JSON.stringify(value));
	});
}
const sent = () =>
	jest
		.mocked(fetch)
		.mock.calls.map(([url, init]) => [
			new URL(String(url)).pathname,
			init?.body && JSON.parse(String(init.body)),
		]);
afterEach(() => jest.restoreAllMocks());

const good = '21 25587758 rs116645811 G A';
const wrong = '21 26960070 rs116645811 G A';
const effect = (input: string) => ({
	input,
	most_severe_consequence: 'missense_variant',
});
const bases = (place: string, seq: string) => ({ query: place, seq });

describe('variants.predictByPosition', () => {
	const species = 'homo_sapiens';
	it('gives no effect where the reference allele is not in the genome', async () => {
		replies(
			[bases('21:25587758-25587758', 'G'), bases('21:26960070-26960070', 'T')],
			[effect(good)],
		);
		await expect(
			variants.predictByPosition({ species, variants: [good, wrong] }),
		).resolves.toEqual({
			results: [effect(good)],
			missing: [],
			wrong_reference: [wrong],
		});
		expect(sent()).toEqual([
			[
				'/sequence/region/homo_sapiens',
				{ regions: ['21:25587758-25587758', '21:26960070-26960070'] },
			],
			['/vep/homo_sapiens/region', { variants: [good] }],
		]);
	});
	it('asks for no effect when every reference allele is wrong', async () => {
		const fetched = replies([bases('21:26960070-26960070', 'T')]);
		await expect(
			variants.predictByPosition({ species, variants: [wrong] }),
		).resolves.toEqual({ results: [], missing: [], wrong_reference: [wrong] });
		expect(fetched).toHaveBeenCalledTimes(1);
	});
	it('compares long and small alleles, and asks the older genome for its own', async () => {
		const deletion = '7 100 . acg a';
		replies([bases('7:100-102', 'ACG')], [effect(deletion)]);
		await expect(
			variants.predictByPosition({
				species,
				assembly: 'GRCh37',
				variants: [deletion],
			}),
		).resolves.toMatchObject({ wrong_reference: [], missing: [] });
		const hosts = jest
			.mocked(fetch)
			.mock.calls.map(([url]) => new URL(String(url)).host);
		expect(hosts).toEqual(Array(2).fill('grch37.rest.ensembl.org'));
	});
	it('looks places up 50 at a time', async () => {
		const many = Array.from({ length: 60 }, (_, i) => `1 ${i + 1} . A C`);
		replies([]);
		const { missing } = await variants.predictByPosition({
			species,
			variants: many,
		});
		expect(missing).toHaveLength(60);
		// No effect is asked for places that do not exist.
		expect(sent().map(([path]) => path)).toEqual([
			'/sequence/region/homo_sapiens',
			'/sequence/region/homo_sapiens',
		]);
	});
	it('goes on when none of 50 places exist, and stops on other refusals', async () => {
		const answers = [
			new Response('{"error":"No results found"}', { status: 404 }),
			new Response(JSON.stringify([bases('21:25587758-25587758', 'G')])),
			new Response(JSON.stringify([effect(good)])),
		];
		const fetched = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(
				async () => answers.shift() ?? new Response('{}', { status: 400 }),
			);
		const gone = Array.from({ length: 50 }, (_, i) => `99 ${i + 1} . A C`);
		await expect(
			variants.predictByPosition({ species, variants: [...gone, good] }),
		).resolves.toEqual({
			results: [effect(good)],
			missing: gone,
			wrong_reference: [],
		});
		// Tried on 2026-12-25: for a place past the end of a chromosome, Ensembl still gives an effect.
		expect(sent().at(-1)?.[1]).toEqual({ variants: [good] });
		fetched.mockClear();
		await expect(
			variants.predictByPosition({ species, variants: [good] }),
		).rejects.toMatchObject({ status: 400 });
		expect(fetched).toHaveBeenCalledTimes(1);
	});
	it('refuses a form whose reference allele cannot be compared', async () => {
		const fetched = replies([]);
		await expect(
			variants.predictByPosition({ species, variants: ['21:25587758:A'] }),
		).rejects.toThrow('reference allele');
		expect(fetched).not.toHaveBeenCalled();
	});
});

// Tried on 2026-12-25: without the extra flag, Ensembl leaves the VCF text out.
it('asks for the VCF text when fields name it', async () => {
	replies([]);
	const query = () =>
		new URL(String(jest.mocked(fetch).mock.lastCall?.[0])).search;
	const names = { species: 'human', ids: ['rs56116432'] };
	await variants.convertNames({ ...names, fields: 'id,vcf_string' });
	expect(query()).toBe('?fields=id%2Cvcf_string&vcf_string=1');
	await variants.convertNames({ ...names, fields: 'id,spdi' });
	expect(query()).toBe('?fields=id%2Cspdi');
	await variants.convertNames(names);
	expect(query()).toBe('');
});

it('compares with the primates, a group that Ensembl lists', async () => {
	replies([]);
	await regions.getAlignment({
		species: 'human',
		region: '2:106040000-106040050',
		species_set_group: 'primates',
	});
	expect(String(jest.mocked(fetch).mock.lastCall?.[0])).toContain(
		'species_set_group=primates',
	);
});

describe('batches name what is missing', () => {
	const species = 'human';
	const ID = 'ENSG00000157764';
	const GONE = 'ENSG00000999999';
	it('genes by ID', async () => {
		replies({ [ID]: { id: ID }, [GONE]: null });
		await expect(genes.lookupMany({ ids: [ID, GONE] })).resolves.toMatchObject({
			missing: [GONE],
		});
	});
	it('genes by symbol', async () => {
		replies({ BRCA2: { id: ID } });
		await expect(
			genes.findManyBySymbol({ species, symbols: ['BRCA2', 'p53'] }),
		).resolves.toMatchObject({ missing: ['p53'] });
	});
	it('latest versions, also when a version was asked', async () => {
		replies([{ id: ID, version: 14 }]);
		await expect(
			genes.getLatestVersions({ ids: [`${ID}.5`, GONE] }),
		).resolves.toMatchObject({ missing: [GONE] });
	});
	it('sequences', async () => {
		replies([{ id: ID, query: ID, seq: 'AC' }]);
		await expect(sequences.getMany({ ids: [ID, GONE] })).resolves.toMatchObject(
			{ missing: [GONE] },
		);
	});
	it('places, and the ones cut at the end of a chromosome', async () => {
		replies([bases('X:1-4', 'ACGT'), bases('X:9-20', 'ACG')]);
		await expect(
			sequences.getRegions({ species, regions: ['X:1-4', 'X:9-20', 'Q:1-2'] }),
		).resolves.toMatchObject({ missing: ['Q:1-2'], cut: ['X:9-20'] });
	});
	it('variant names', async () => {
		replies([{ A: { input: 'rs1042779' } }]);
		await expect(
			variants.convertNames({ species, ids: ['rs1042779', 'rs0'] }),
		).resolves.toMatchObject({ missing: ['rs0'] });
	});
	it('predictions by ID and by name', async () => {
		replies([effect('rs7412')]);
		await expect(
			variants.predictById({ species, ids: ['rs7412', 'rs0'] }),
		).resolves.toMatchObject({ missing: ['rs0'] });
		await expect(
			variants.predictByHgvs({ species, notations: ['rs7412', '9:g.1A>C'] }),
		).resolves.toMatchObject({ missing: ['9:g.1A>C'] });
	});
	it('variants, and leads a merged rs ID to the new one', async () => {
		replies({ rs2228570: { name: 'rs2228570', synonyms: ['rs10735810'] } });
		await expect(
			variants.getMany({ species, ids: ['rs10735810', 'rs2228570', 'rs0'] }),
		).resolves.toMatchObject({
			renamed: { rs10735810: 'rs2228570' },
			missing: ['rs0'],
		});
	});
});

describe('notes', () => {
	const species = 'human';
	it('says why a list may be empty', async () => {
		replies([]);
		const lists = await Promise.all([
			phenotypes.listByTerm({ species, term: 'coffee' }),
			phenotypes.listByAccession({ species, accession: 'EFO:9999999' }),
			genes.listPhenotypes({ species, gene: 'BRCA2' }),
			ontologies.findTerms({ name: 'coffee' }),
			regions.listFeatures({
				species,
				region: '7:1-100',
				features: ['gene'],
				biotype: 'Protein_Coding',
			}),
			linkage.getPair({
				species,
				id1: 'rs6792369',
				id2: 'rs1042779',
				population: '1000GENOMES:phase_3:KHV',
			}),
		]);
		for (const { results, note } of lists) {
			expect(results).toEqual([]);
			expect(note).toMatch(/^[A-Z].+\.$/);
		}
	});
	it('adds none to a list with entries', async () => {
		replies([{ id: 'ENSG00000157764' }]);
		await expect(
			genes.findByReference({ species, symbol: 'BRAF' }),
		).resolves.toEqual({ results: [{ id: 'ENSG00000157764' }] });
	});
	it('says when positions lie outside a transcript', async () => {
		// The number also comes as text.
		replies({ mappings: [{ gap: '1', start: 9000, end: 9100 }] });
		await expect(
			coordinates.fromCdna({ id: 'ENST00000288602', range: '9000-9100' }),
		).resolves.toMatchObject({ note: expect.stringContaining('gap 1') });
	});
	it('says when a place has no match in the other genome', async () => {
		replies({ mappings: [] });
		await expect(
			coordinates.convertAssembly({
				species,
				from: 'GRCh37',
				region: 'X:1-10',
				to: 'GRCh38',
			}),
		).resolves.toMatchObject({ note: expect.stringContaining('no match') });
	});
	it('says when the end of a chromosome cut a sequence', async () => {
		replies({ id: 'x', seq: 'ACG' });
		await expect(
			sequences.getRegion({ species, region: 'X:9-20' }),
		).resolves.toMatchObject({ note: expect.stringContaining('3 bases') });
	});
});

describe('inputs that Ensembl misreads or refuses', () => {
	it.each(['hg19', 'hg38', 'HG19'])('refuses the version %s', async (from) => {
		const fetched = replies({ mappings: [] });
		await expect(
			coordinates.convertAssembly({
				species: 'human',
				from,
				region: 'X:1-10',
				to: 'GRCh38',
			}),
		).rejects.toThrow('GRCh37 for hg19');
		expect(fetched).not.toHaveBeenCalled();
	});
	it('refuses one position without a dash', async () => {
		const fetched = replies({ mappings: [] });
		await expect(
			coordinates.fromProtein({ id: 'ENSP00000288602', range: '600' }),
		).rejects.toThrow('5-5');
		expect(fetched).not.toHaveBeenCalled();
	});
	it.each(['cadd', 'revel', 'splice_ai'])(
		'does not offer the scores of %s, which have terms of their own',
		async (score) => {
			const fetched = replies([]);
			const args = { species: 'human', ids: ['rs7412'], [score]: true };
			await expect(variants.predictById(args)).rejects.toThrow(
				'does not exist',
			);
			expect(fetched).not.toHaveBeenCalled();
		},
	);
});
